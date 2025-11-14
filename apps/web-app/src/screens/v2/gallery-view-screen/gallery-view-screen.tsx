import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './gallery-view-screen.module.scss';
import {
  ShareBar,
  FolderList,
  useFolderList,
  shareFileNative,
  ShareResult,
} from '@zonofi/zono-money-catalog-tool-stack';
import { SVGS } from '@zonofi/zono-money-design-system';
import { toBlob } from 'html-to-image';

export const GalleryViewScreen: React.FC = () => {
  const { folderId } = useParams();
  const { folders, images, files, loading, error } = useFolderList();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string[]>([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openShareSheet, setOpenShareSheet] = useState(false);
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);
  const [isGeneratingSharePayload, setIsGeneratingSharePayload] =
    useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [shareInfoMessage, setShareInfoMessage] = useState<string | null>(null);
  const [imageTags, setImageTags] = useState<Record<string, CanvasTag[]>>({});
  const [activeTagId, setActiveTagId] = useState<string | null>(null);
  const [activeControlTab, setActiveControlTab] = useState<'shape' | 'color'>(
    'shape'
  );
  const imageContainerRef = useRef<HTMLDivElement | null>(null);

  interface ActiveDragState {
    tagId: string | null;
    element: HTMLDivElement | null;
    container: HTMLDivElement | null;
    containerRect: DOMRect | null;
    pointerId: number | null;
    raf: number | null;
    latest: { x: number; y: number } | null;
  }
  const activeDragRef = useRef<ActiveDragState>({
    tagId: null,
    element: null,
    container: null,
    containerRect: null,
    pointerId: null,
    raf: null,
    latest: null,
  });

  const imgs = (folderId ? images[folderId as keyof typeof images] : []) || [];

  const folderMeta = useMemo(() => {
    if (!folderId) return undefined;
    return (folders as any[]).find((f) => f.id === folderId);
  }, [folderId]);

  const handleToggleSelect = (src: string) => {
    setSelected((prev) => {
      const alreadySelected = prev.includes(src);
      if (alreadySelected) {
        return prev.filter((s) => s !== src);
      }
      return [...prev, src];
    });
  };

  const openPreview = (startSrc?: string) => {
    if (startSrc) {
      const index = imgs.findIndex((i) => i.src === startSrc);
      setActiveIndex(index >= 0 ? index : 0);
    } else if (selected.length > 0) {
      const idx = imgs.findIndex((i) => i.src === selected[0]);
      setActiveIndex(idx >= 0 ? idx : 0);
    } else setActiveIndex(0);
    setIsPreviewOpen(true);
  };

  const closePreview = () => setIsPreviewOpen(false);

  type CanvasTagType = 'name' | 'sku' | 'price' | 'link';
  type CanvasTagShape = 'rect' | 'pill' | 'burst';

  interface CanvasTag {
    id: string;
    type: CanvasTagType;
    text: string;
    x: number;
    y: number;
    color: string;
    shape: CanvasTagShape;
  }

  type SharePlatform = 'whatsapp' | 'instagram' | 'facebook' | 'twitter';

  interface SharePayload {
    blob: Blob;
    file: File;
    dataUrl: string;
  }

  const colorPalette = [
    '#00000099',
    '#000',
    '#32A7E8',
    '#1E88E5',
    '#0067FF',
    '#1DB58F',
    '#FFB800',
    '#A04BFF',
    '#FF6F61',
    '#FFFFFF',
    '#FF3B30',
    '#34C759',
    '#FF9500',
    '#AF52DE',
    '#5AC8FA',
    '#FFD60A',
  ];

  const shapeOptions: { value: CanvasTagShape; label: string }[] = [
    { value: 'rect', label: 'Rectangle' },
    { value: 'pill', label: 'Pill' },
    { value: 'burst', label: 'Burst' },
  ];

  const renderShapePreview = (shape: CanvasTagShape) => {
    if (shape === 'burst') {
      return (
        <span
          className={styles.shapePreviewBurst}
          style={
            {
              WebkitMaskImage: `url(${SVGS.CanvasShapeActive})`,
              maskImage: `url(${SVGS.CanvasShapeActive})`,
            } as React.CSSProperties
          }
        />
      );
    }
    if (shape === 'pill') {
      return <span className={styles.shapePreviewPill} />;
    }
    return <span className={styles.shapePreviewRect} />;
  };

  const getTagsForImage = (src?: string) => {
    if (!src) return [];
    return imageTags[src] ?? [];
  };

  const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);

  const blobToDataUrl = (blob: Blob) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });

  const isLightColor = (hex: string) => {
    const normalized = hex.replace('#', '');
    const bigint = parseInt(normalized, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance > 180;
  };

  const captureCanvasImage = useCallback(async (): Promise<SharePayload> => {
    const node = imageContainerRef.current;
    if (!node) {
      throw new Error('Preview canvas not available');
    }

    const rect = node.getBoundingClientRect();
    const measuredWidth = Math.round(node.offsetWidth || rect.width);
    const measuredHeight = Math.round(node.offsetHeight || rect.height);

    if (!measuredWidth || !measuredHeight) {
      throw new Error('Preview canvas dimensions unavailable');
    }

    const pixelRatio = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
    const computedStyles = window.getComputedStyle(node);
    const backgroundColor =
      computedStyles.backgroundColor &&
      computedStyles.backgroundColor !== 'rgba(0, 0, 0, 0)'
        ? computedStyles.backgroundColor
        : '#000000';

    const previousInlineStyles: Record<string, string> = {
      width: node.style.width,
      height: node.style.height,
      transform: node.style.transform,
      transformOrigin: node.style.transformOrigin,
    };

    node.style.width = `${measuredWidth}px`;
    node.style.height = `${measuredHeight}px`;
    node.style.transform = 'none';
    node.style.transformOrigin = 'top left';

    try {
      const blob = await toBlob(node, {
        cacheBust: true,
        pixelRatio,
        style: {
          width: `${measuredWidth}px`,
          height: `${measuredHeight}px`,
          transform: 'none',
          transformOrigin: 'top left',
          backgroundColor,
        },
      });

      if (!blob) {
        throw new Error('Failed to generate edited image');
      }

      const dataUrl = await blobToDataUrl(blob);
      const fileName = `zotok-canvas-${Date.now()}.png`;
      const file = new File([blob], fileName, { type: 'image/png' });
      return { blob, file, dataUrl };
    } finally {
      if (previousInlineStyles.width) {
        node.style.width = previousInlineStyles.width;
      } else {
        node.style.removeProperty('width');
      }

      if (previousInlineStyles.height) {
        node.style.height = previousInlineStyles.height;
      } else {
        node.style.removeProperty('height');
      }

      if (previousInlineStyles.transform) {
        node.style.transform = previousInlineStyles.transform;
      } else {
        node.style.removeProperty('transform');
      }

      if (previousInlineStyles.transformOrigin) {
        node.style.transformOrigin = previousInlineStyles.transformOrigin;
      } else {
        node.style.removeProperty('transform-origin');
      }
    }
  }, [blobToDataUrl]);

  const handleAddTag = (type: CanvasTagType) => {
    const activeImage = imgs[activeIndex];
    if (!activeImage) return;
    const { src, name, sku, price, linkUrl } = activeImage;

    let tagText = '';
    switch (type) {
      case 'name':
        tagText = name;
        break;
      case 'sku':
        tagText = sku;
        break;
      case 'price':
        tagText = `₹${price}`;
        break;
      case 'link':
        tagText = 'Link';
        break;
      default:
        break;
    }

    let nextTagId: string | null = null;
    setImageTags((prev) => {
      const currentTags = prev[src] ?? [];
      const existing = currentTags.find((tag) => tag.type === type);
      if (existing) {
        nextTagId = existing.id;
        return prev;
      }
      const id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${type}-${Date.now()}`;
      nextTagId = id;
      const newTag: CanvasTag = {
        id,
        type,
        text: tagText,
        x: 50,
        y: 75,
        color: '#00000099',
        shape: 'rect',
      };
      return {
        ...prev,
        [src]: [...currentTags, newTag],
      };
    });
    setActiveTagId(nextTagId);
    setActiveControlTab('shape');
  };

  const handleTagSelection = (tagId: string | null) => {
    setActiveTagId(tagId);
    if (tagId) {
      setActiveControlTab('shape');
    }
  };

  const handleTagRemoval = (tagId: string) => {
    const activeImage = imgs[activeIndex];
    if (!activeImage) return;
    const { src } = activeImage;
    setImageTags((prev) => {
      const currentTags = prev[src] ?? [];
      const updated = currentTags.filter((tag) => tag.id !== tagId);
      const nextState = { ...prev, [src]: updated };
      if (updated.length === 0) {
        delete nextState[src];
      }
      return nextState;
    });
    if (activeTagId === tagId) {
      setActiveTagId(null);
    }
  };

  const updateTagForImage = useCallback(
    (src: string, tagId: string, updater: (tag: CanvasTag) => CanvasTag) => {
      setImageTags((prev) => {
        const currentTags = prev[src] ?? [];
        const updatedTags = currentTags.map((tag) =>
          tag.id === tagId ? updater(tag) : tag
        );
        return {
          ...prev,
          [src]: updatedTags,
        };
      });
    },
    []
  );

  const applyLatestDragPosition = () => {
    const dragState = activeDragRef.current;
    if (dragState.raf !== null) {
      cancelAnimationFrame(dragState.raf);
      dragState.raf = null;
    }
    if (dragState.element && dragState.latest) {
      dragState.element.style.left = `${dragState.latest.x}%`;
      dragState.element.style.top = `${dragState.latest.y}%`;
    }
  };

  const resetActiveDragState = () => {
    const dragState = activeDragRef.current;
    if (dragState.raf !== null) {
      cancelAnimationFrame(dragState.raf);
    }
    dragState.tagId = null;
    dragState.element = null;
    dragState.container = null;
    dragState.containerRect = null;
    dragState.pointerId = null;
    dragState.raf = null;
    dragState.latest = null;
  };

  const scheduleDragDomUpdate = (xPercent: number, yPercent: number) => {
    const dragState = activeDragRef.current;
    dragState.latest = { x: xPercent, y: yPercent };
    if (dragState.raf !== null) {
      return;
    }
    dragState.raf = requestAnimationFrame(() => {
      dragState.raf = null;
      const currentState = activeDragRef.current;
      if (!currentState.element || !currentState.latest) {
        return;
      }
      currentState.element.style.left = `${currentState.latest.x}%`;
      currentState.element.style.top = `${currentState.latest.y}%`;
    });
  };

  useEffect(
    () => () => {
      const dragState = activeDragRef.current;
      if (dragState.raf !== null) {
        cancelAnimationFrame(dragState.raf);
        dragState.raf = null;
      }
    },
    []
  );

  const handleTagPositionUpdate = useCallback(
    (tagId: string, xPercent: number, yPercent: number) => {
      const activeImage = imgs[activeIndex];
      if (!activeImage) return;
      updateTagForImage(activeImage.src, tagId, (tag) => ({
        ...tag,
        x: clamp(xPercent, 5, 95),
        y: clamp(yPercent, 5, 95),
      }));
    },
    [activeIndex, imgs, updateTagForImage]
  );

  const handleShapeChange = (shape: CanvasTagShape) => {
    if (!activeTagId) return;
    const activeImage = imgs[activeIndex];
    if (!activeImage) return;
    updateTagForImage(activeImage.src, activeTagId, (tag) => ({
      ...tag,
      shape,
    }));
  };

  const handleColorChange = (color: string) => {
    if (!activeTagId) return;
    const activeImage = imgs[activeIndex];
    if (!activeImage) return;
    updateTagForImage(activeImage.src, activeTagId, (tag) => ({
      ...tag,
      color,
    }));
  };

  const resetActiveTag = () => {
    setActiveTagId(null);
    setActiveControlTab('shape');
  };

  const closeShareSheet = useCallback(() => {
    setOpenShareSheet(false);
    setShareError(null);
    setShareInfoMessage(null);
    setSharePayload(null);
  }, []);

  const downloadShareImage = useCallback(() => {
    if (!sharePayload?.dataUrl) return;
    const link = document.createElement('a');
    link.href = sharePayload.dataUrl;
    link.download = `zotok-canvas-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShareInfoMessage(
      'Edited image downloaded. Upload it to your preferred app to share.'
    );
  }, [sharePayload]);

  function fallbackShareLink(s3Url, caption = '') {
    // Best-effort fallback: prefill WhatsApp text with the link (opens WhatsApp Web / app)
    const text = encodeURIComponent((caption ? caption + '\n' : '') + s3Url);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${text}`; // works on mobile
    // open in new tab/window
    window.open(whatsappUrl, '_blank');
    return false;
  }

  async function shareImageToWhatsapp(
    s3Url,
    filename = 'image.jpg',
    caption = ''
  ) {
    // 1) Feature check
    // if (!navigator.share) {
    //   // No Web Share API at all — fallback below
    //   return fallbackShareLink(s3Url, caption);
    // }

    try {
      // 2) Fetch the image as a blob (S3 must have CORS allowing your origin).
      const res = await fetch(s3Url, { mode: 'cors' });
      if (!res.ok) throw new Error('Failed to fetch image: ' + res.status);

      const blob = await res.blob();

      // 3) Make a File (set correct type from blob)
      const file = new File([blob], filename, {
        type: blob.type || 'image/jpeg',
      });

      // 4) Check if we can share files
      // if (navigator.canShare && !navigator.canShare({ files: [file] })) {
      //   // Browser doesn't allow sharing files — fallback
      //   return fallbackShareLink(s3Url, caption);
      // }

      // 5) Share (this opens native share sheet including WhatsApp when available)
      await navigator.share({
        files: [file],
        text: caption,
        title: 'Share image',
      });

      // optionally return success true
      return true;
    } catch (err) {
      console.error('Share failed:', err);
      return fallbackShareLink(s3Url, caption);
    }
  }

  const handleManualShare = useCallback(
    async (platform: SharePlatform) => {
      if (!sharePayload?.file) return;
      const message =
        selected.length > 1
          ? `Check out ${selected.length} products from ZoTok Catalogue!`
          : 'Check out this product from ZoTok Catalogue!';

      const open = (url: string) =>
        window.open(url, '_blank', 'noopener,noreferrer');

      switch (platform) {
        case 'whatsapp': {
          shareImageToWhatsapp(
            sharePayload.dataUrl,
            sharePayload.file.name,
            message
          );
          break;
          // let shareAttempt: ShareResult | null = null;
          // try {
          //   shareAttempt = await shareFileNative({
          //     file: sharePayload.file,
          //     title: 'ZoTok Catalogue',
          //     text: message,
          //   });
          // } catch (error) {
          //   console.warn(
          //     'Native share failed, falling back to manual WhatsApp flow',
          //     error
          //   );
          // }

          // if (shareAttempt?.success) {
          //   return;
          // }

          // if (shareAttempt?.reason === 'aborted') {
          //   return;
          // }

          // if (shareAttempt?.error) {
          //   console.warn(
          //     'Native share failed, falling back to manual WhatsApp flow',
          //     shareAttempt.error
          //   );
          // }

          // // Fallback: For WhatsApp Web, we can't directly share files via URL
          // // So we'll use the data URL approach or provide download option
          // if (navigator.clipboard?.write) {
          //   try {
          //     // Try to copy the image to clipboard
          //     await navigator.clipboard.write([
          //       new ClipboardItem({
          //         [sharePayload.file.type]: sharePayload.file,
          //       }),
          //     ]);
          //     const encodedMessage = encodeURIComponent(message);
          //     open(`https://wa.me/?text=${encodedMessage}`);
          //     setShareInfoMessage(
          //       'Image copied to clipboard. Paste it in WhatsApp after the app opens.'
          //     );
          //   } catch (clipError) {
          //     // Clipboard API not supported, fallback to download instruction
          //     const encodedMessage = encodeURIComponent(
          //       `${message}\n\nPlease download the image and attach it manually.`
          //     );
          //     open(`https://wa.me/?text=${encodedMessage}`);
          //     setShareInfoMessage(
          //       'Please download the edited image and attach it manually in WhatsApp.'
          //     );
          //   }
          // } else {
          //   // Last resort: open WhatsApp with message
          //   const encodedMessage = encodeURIComponent(message);
          //   open(`https://wa.me/?text=${encodedMessage}`);
          //   setShareInfoMessage(
          //     'Please download the edited image and attach it manually in WhatsApp.'
          //   );
          // }
          // break;
        }
        case 'facebook':
          // Facebook doesn't support direct image sharing via URL
          // Use data URL as fallback
          const encodedMessageFb = encodeURIComponent(message);
          const encodedDataUrlFb = encodeURIComponent(sharePayload.dataUrl);
          open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodedDataUrlFb}&quote=${encodedMessageFb}`
          );
          setShareInfoMessage(
            'Please download the edited image and upload it to Facebook.'
          );
          break;
        case 'twitter':
          // Twitter also doesn't support direct image sharing via URL
          const encodedMessageTw = encodeURIComponent(message);
          const encodedDataUrlTw = encodeURIComponent(sharePayload.dataUrl);
          open(
            `https://twitter.com/intent/tweet?text=${encodedMessageTw}&url=${encodedDataUrlTw}`
          );
          setShareInfoMessage(
            'Please download the edited image and attach it to your tweet.'
          );
          break;
        case 'instagram':
          // Instagram requires manual upload
          open('https://www.instagram.com/');
          setShareInfoMessage(
            'Please download the edited image and upload it to Instagram.'
          );
          break;
        default:
          break;
      }
    },
    [selected.length, sharePayload]
  );
  useEffect(() => {
    if (!openShareSheet) {
      setShareInfoMessage(null);
    }
  }, [openShareSheet]);

  const handleShareClick = useCallback(async () => {
    if (isGeneratingSharePayload || imgs.length === 0) return;
    setShareError(null);
    setIsGeneratingSharePayload(true);

    try {
      if (activeTagId) {
        setActiveTagId(null);
        setActiveControlTab('shape');
        await new Promise((resolve) =>
          requestAnimationFrame(() => resolve(null))
        );
      }
      const payload = await captureCanvasImage();
      setSharePayload(payload);

      if (navigator.share) {
        const activeImage = imgs[activeIndex];
        const shareTitle = activeImage
          ? `${activeImage.name} • ZoTok Catalogue`
          : 'ZoTok Catalogue';
        const shareText =
          selected.length > 1
            ? `Check out ${selected.length} products from ZoTok Catalogue!`
            : 'Check out this product from ZoTok Catalogue!';

        const shareData: ShareData = {
          title: shareTitle,
          text: shareText,
        };

        if (
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [payload.file] })
        ) {
          shareData.files = [payload.file];
        } else {
          shareData.url = payload.dataUrl;
        }

        try {
          await navigator.share(shareData);
          setSharePayload(null);
          setIsGeneratingSharePayload(false);
          return;
        } catch (error) {
          const err = error as DOMException;
          if (err?.name === 'AbortError') {
            setIsGeneratingSharePayload(false);
            return;
          }
          console.warn(
            'Native share failed, falling back to manual share',
            error
          );
        }
      }

      setOpenShareSheet(true);
    } catch (error) {
      console.error('Failed to prepare share payload', error);
      setShareError(
        'We could not generate the edited image. Please try again in a moment.'
      );
      setOpenShareSheet(true);
    } finally {
      setIsGeneratingSharePayload(false);
    }
  }, [
    activeIndex,
    activeTagId,
    captureCanvasImage,
    imgs,
    isGeneratingSharePayload,
    selected.length,
  ]);

  if (!folderId) {
    return (
      <div className="catalog-tool">
        <FolderList folders={folders} images={images} />
      </div>
    );
  }

  const Masonry = () => (
    <div className={styles.masonry} role="list">
      {imgs.map((img) => {
        const isSelected = selected.includes(img.src);
        return (
          <div key={img.src} className={styles.masonryItem} role="listitem">
            <div
              className={styles.tile}
              aria-selected={isSelected}
              onClick={() => handleToggleSelect(img.src)}
            >
              <img src={img.src} alt="image" loading="lazy" />
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={isSelected ? 'Deselect' : 'Select'}
                className={`${styles.customSelectBtn} ${
                  isSelected ? styles.customSelectBtnSelected : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSelect(img.src);
                }}
              >
                <img
                  src={isSelected ? SVGS.CheckBoxTick : SVGS.CheckBoxUnTick}
                  alt="check"
                  className={styles.customSelectIcon}
                />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );

  const FullscreenPreview: React.FC = () => {
    if (!isPreviewOpen) return null;
    const active = imgs[activeIndex];
    const imageTagsForActive = getTagsForImage(active?.src);

    const onCanvasPointerDown = (
      event: React.PointerEvent<HTMLDivElement>,
      tagId: string
    ) => {
      event.preventDefault();
      event.stopPropagation();
      handleTagSelection(tagId);
      const container = imageContainerRef.current;
      if (!container) return;

      const pointerId = event.pointerId;
      const tagElement = event.currentTarget as HTMLDivElement;
      container.setPointerCapture(pointerId);

      const dragState = activeDragRef.current;
      if (dragState.raf !== null) {
        cancelAnimationFrame(dragState.raf);
        dragState.raf = null;
      }
      dragState.tagId = tagId;
      dragState.element = tagElement;
      dragState.container = container;
      dragState.containerRect = container.getBoundingClientRect();
      dragState.pointerId = pointerId;
      dragState.latest = null;

      const moveHandler = (moveEvent: PointerEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        const currentState = activeDragRef.current;
        const currentContainer = currentState.container;
        if (!currentContainer) return;

        if (moveEvent.cancelable) {
          moveEvent.preventDefault();
        }

        const rect = currentContainer.getBoundingClientRect();
        currentState.containerRect = rect;

        if (!rect.width || !rect.height) return;

        const rawX = ((moveEvent.clientX - rect.left) / rect.width) * 100;
        const rawY = ((moveEvent.clientY - rect.top) / rect.height) * 100;
        const clampedX = clamp(rawX, 5, 95);
        const clampedY = clamp(rawY, 5, 95);

        scheduleDragDomUpdate(clampedX, clampedY);
      };

      const handlePointerEnd = (endEvent: PointerEvent) => {
        if (endEvent.pointerId !== pointerId) return;

        document.removeEventListener('pointermove', moveHandler);
        document.removeEventListener('pointerup', handlePointerEnd);
        document.removeEventListener('pointercancel', handlePointerEnd);

        const currentState = activeDragRef.current;
        const latest = currentState.latest;
        const draggedTagId = currentState.tagId;

        if (
          currentState.container &&
          currentState.pointerId === pointerId &&
          currentState.container.hasPointerCapture(pointerId)
        ) {
          currentState.container.releasePointerCapture(pointerId);
        }

        applyLatestDragPosition();

        if (draggedTagId && latest) {
          handleTagPositionUpdate(draggedTagId, latest.x, latest.y);
        }

        resetActiveDragState();
      };

      document.addEventListener('pointermove', moveHandler, { passive: false });
      document.addEventListener('pointerup', handlePointerEnd);
      document.addEventListener('pointercancel', handlePointerEnd);
    };

    return (
      <div className={styles.previewOverlay} role="dialog" aria-modal="true">
        <button
          onClick={closePreview}
          className={styles.closeBtn}
          aria-label="Back"
        >
          <img src={SVGS.CloseIcon} aria-label="Close preview" />
        </button>
        {active &&
          (() => {
            const isSelected = selected.includes(active.src);
            return (
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={isSelected ? 'Deselect' : 'Select'}
                className={`${styles.previewSelectBtn} ${
                  isSelected ? styles.customSelectBtnSelected : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleSelect(active.src);
                }}
              >
                <img
                  src={isSelected ? SVGS.CheckBoxTick : SVGS.CheckBoxUnTick}
                  alt="check"
                  className={styles.customSelectIcon}
                />
              </button>
            );
          })()}

        <div className={styles.headerContent}>
          {selected.length > 0 ? (
            <>
              <div className={styles.headerTitle}>
                {selected.length} Selected
              </div>
              <div className={styles.headerSub}>{folderMeta?.name}</div>
            </>
          ) : (
            <>
              <div className={styles.headerTitle}>{active?.name}</div>
              <div className={styles.headerSub}>Folder: {folderMeta?.name}</div>
            </>
          )}
        </div>
        {active && (
          <div
            className={styles.imageCanvas}
            ref={imageContainerRef}
            onClick={() => handleTagSelection(null)}
          >
            <img
              className={styles.previewImage}
              src={active.src}
              alt="preview"
            />
            {imageTagsForActive.map((tag) => {
              const isSelected = activeTagId === tag.id;
              const textColor = isLightColor(tag.color) ? '#111111' : '#ffffff';
              const tagStyle = {
                '--tag-bg-color': tag.color,
                '--tag-text-color': textColor,
              } as React.CSSProperties;

              if (tag.shape === 'burst') {
                tagStyle[
                  '--canvas-shape-mask'
                ] = `url(${SVGS.CanvasShapeActive})`;
              }

              return (
                <div
                  key={tag.id}
                  className={`${styles.canvasTag} ${
                    isSelected ? styles.canvasTagSelected : ''
                  }`}
                  style={{
                    left: `${tag.x}%`,
                    top: `${tag.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTagSelection(tag.id);
                  }}
                  onPointerDown={(e) => onCanvasPointerDown(e, tag.id)}
                  role="button"
                  aria-label={`${tag.type} tag`}
                >
                  <div
                    className={`${styles.canvasTagContent} ${
                      tag.shape === 'pill'
                        ? styles.canvasTagPill
                        : tag.shape === 'burst'
                        ? styles.canvasTagBurst
                        : styles.canvasTagRect
                    }`}
                    style={{
                      ...tagStyle,
                      backgroundColor:
                        tag.shape === 'burst' ? 'transparent' : tag.color,
                      color: textColor,
                    }}
                    aria-pressed={isSelected}
                  >
                    <span>{tag.text}</span>
                    {isSelected && (
                      <button
                        type="button"
                        className={styles.canvasTagRemove}
                        aria-label="Remove tag"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTagRemoval(tag.id);
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Right-side Floating Action Buttons */}
        <div className={styles.actionBarRight}>
          <button
            className={styles.actionBtn}
            onClick={() => handleAddTag('name')}
            aria-label="Show product name"
          >
            <img src={SVGS.ProductIcon} alt="Product" />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => handleAddTag('sku')}
            aria-label="Show SKU"
          >
            <img src={SVGS.SkuTag} alt="Sku" />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => handleAddTag('price')}
            aria-label="Show Price"
          >
            <img src={SVGS.PriceTag} alt="Price" />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => handleAddTag('link')}
            aria-label="Show Link"
          >
            <img src={SVGS.linkIcon} alt="Link" />
          </button>
        </div>

        {!activeTagId && (
          <div className={styles.fabStack}>
            <button
              className={styles.fab}
              onClick={closePreview}
              aria-label="Back to grid"
            >
              <img src={SVGS.MasonryGridIcon} alt="grid" />
            </button>
            <button
              className={styles.fab}
              onClick={handleShareClick}
              aria-label="Share"
              disabled={isGeneratingSharePayload}
              aria-busy={isGeneratingSharePayload}
            >
              {isGeneratingSharePayload ? (
                <span className={styles.loadingSpinner} aria-hidden="true" />
              ) : (
                <img src={SVGS.ForwardIcon} alt="forward" />
              )}
            </button>
          </div>
        )}

        {activeTagId && (
          <div
            className={styles.tagControls}
            role="region"
            aria-label="Canvas tag controls"
          >
            <div className={styles.tagControlsTabs}>
              <button
                type="button"
                className={`${styles.tagControlTab} ${
                  activeControlTab === 'shape' ? styles.tagControlTabActive : ''
                }`}
                onClick={() => setActiveControlTab('shape')}
              >
                Shape
              </button>
              <button
                type="button"
                className={`${styles.tagControlTab} ${
                  activeControlTab === 'color' ? styles.tagControlTabActive : ''
                }`}
                onClick={() => setActiveControlTab('color')}
              >
                Color
              </button>
            </div>
            <div className={styles.hrLine} />
            <div className={styles.tagControlsContent}>
              {activeControlTab === 'shape' && (
                <div className={styles.shapeOptions}>
                  {shapeOptions.map((shape) => (
                    <button
                      type="button"
                      key={shape.value}
                      className={`${styles.shapeOption} ${
                        imageTagsForActive.find((tag) => tag.id === activeTagId)
                          ?.shape === shape.value
                          ? styles.shapeOptionActive
                          : ''
                      }`}
                      onClick={() => handleShapeChange(shape.value)}
                    >
                      {renderShapePreview(shape.value)}
                    </button>
                  ))}
                </div>
              )}
              {activeControlTab === 'color' && (
                <div className={styles.colorPalette}>
                  {colorPalette.map((color) => {
                    const activeTag = imageTagsForActive.find(
                      (tag) => tag.id === activeTagId
                    );
                    const isActive = activeTag?.color === color;
                    return (
                      <div
                        className={`${
                          isActive
                            ? styles.colorSwatchActive
                            : styles.colorSwatchInActive
                        }`}
                      >
                        <button
                          type="button"
                          key={color}
                          className={`${styles.colorSwatch}`}
                          style={{ backgroundColor: color }}
                          onClick={() => handleColorChange(color)}
                          aria-label={`Set color ${color}`}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
        {!activeTagId && (
          <div className={styles.thumbStrip} role="list">
            {imgs.map((im, idx) => {
              const isSelected = selected.includes(im.src);
              return (
                <div
                  key={im.src}
                  role="listitem"
                  className={`${styles.thumbItem} ${
                    idx === activeIndex ? styles.thumbActive : ''
                  }`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Preview ${idx + 1}`}
                >
                  <img src={im.src} alt={`thumb ${idx + 1}`} />
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={isSelected ? 'Deselect' : 'Select'}
                    className={`${styles.customSelectBtn} ${
                      isSelected ? styles.customSelectBtnSelected : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleSelect(im.src);
                    }}
                  >
                    <img
                      src={isSelected ? SVGS.CheckBoxTick : SVGS.CheckBoxUnTick}
                      alt="check"
                      className={styles.customSelectIcon}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {openShareSheet && (
          <div className={styles.shareSheet} role="dialog" aria-modal="true">
            <div className={styles.shareSheetContent}>
              <div className={styles.shareSheetHeader}>Share via</div>
              {shareError && (
                <div className={styles.shareSheetError} role="alert">
                  {shareError}
                </div>
              )}
              {sharePayload?.dataUrl && (
                <div className={styles.shareSheetPreview}>
                  <img
                    src={sharePayload.dataUrl}
                    alt="Edited preview ready to share"
                  />
                  <button
                    type="button"
                    onClick={downloadShareImage}
                    className={styles.shareSheetDownload}
                  >
                    Download edited image
                  </button>
                </div>
              )}
              {shareInfoMessage && (
                <div
                  className={styles.shareSheetInfo}
                  role="status"
                  aria-live="polite"
                >
                  {shareInfoMessage}
                </div>
              )}
              <div className={styles.shareSheetButtons}>
                <button
                  type="button"
                  className={`${styles.shareSheetButton} ${styles.shareSheetButtonWhatsapp}`}
                  onClick={() => handleManualShare('whatsapp')}
                  disabled={!sharePayload}
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  className={`${styles.shareSheetButton} ${styles.shareSheetButtonInstagram}`}
                  onClick={() => handleManualShare('instagram')}
                  disabled={!sharePayload}
                >
                  Instagram
                </button>
                <button
                  type="button"
                  className={`${styles.shareSheetButton} ${styles.shareSheetButtonFacebook}`}
                  onClick={() => handleManualShare('facebook')}
                  disabled={!sharePayload}
                >
                  Facebook
                </button>
                <button
                  type="button"
                  className={`${styles.shareSheetButton} ${styles.shareSheetButtonTwitter}`}
                  onClick={() => handleManualShare('twitter')}
                  disabled={!sharePayload}
                >
                  Twitter / X
                </button>
              </div>
              <button
                type="button"
                onClick={closeShareSheet}
                className={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="catalog-tool">
      <div className={styles.galleryView}>
        <div className={styles.headerBar}>
          <button
            onClick={() => {
              if (selected.length > 0) {
                setSelected([]);
              } else {
                navigate(-1);
              }
            }}
            className={styles.button}
            aria-label="Back"
          >
            <img src={selected.length > 0 ? SVGS.CloseIcon : SVGS.BackIcon} />
          </button>
          <div className={styles.headerContent}>
            {selected.length > 0 ? (
              <>
                <div className={styles.headerTitle}>
                  {selected.length} Selected
                </div>
                <div className={styles.headerSub}>{folderMeta?.name}</div>
              </>
            ) : (
              <>
                <div className={styles.headerTitleRow}>
                  <img src={SVGS.FolderIcon} alt="folder" />
                  <div className={styles.titleTextGroup}>
                    <div className={styles.headerTitle}>{folderMeta?.name}</div>
                    <div className={styles.headerSub}>{imgs.length} items</div>
                  </div>
                </div>
              </>
            )}
          </div>
          <div className={styles.headerRight} />
        </div>

        <Masonry />
        {selected.length > 0 && <ShareBar selectedImages={selected} />}
        {imgs.length > 0 && !isPreviewOpen && (
          <button
            className={styles.previewFab}
            aria-label="Open full screen preview"
            onClick={() => openPreview()}
          >
            <img src={SVGS.CarouselViewIcon} alt="grid" />
          </button>
        )}
        <FullscreenPreview />
      </div>
    </div>
  );
};
