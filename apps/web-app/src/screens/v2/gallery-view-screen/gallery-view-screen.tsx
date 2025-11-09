import React, { useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './gallery-view-screen.module.scss';
import {
  ShareBar,
  images,
  FolderList,
  folders,
} from '@zonofi/zono-money-catalog-tool-stack';
import { SVGS } from '@zonofi/zono-money-design-system';

export const GalleryViewScreen: React.FC = () => {
  const { folderId } = useParams();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string[]>([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openShareSheet, setOpenShareSheet] = useState(false);
  const [imageTags, setImageTags] = useState<Record<string, CanvasTag[]>>({});
  const [activeTagId, setActiveTagId] = useState<string | null>(null);
  const [activeControlTab, setActiveControlTab] = useState<'shape' | 'color'>(
    'shape'
  );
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

  const tryNativeShare = async (urls: string[]) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Shared from ZoTok Catalogue',
          text: 'Check out these products!',
          files: [],
          url: urls[0],
        });
      } catch (e) {
        console.error('Share failed', e);
      }
    }
  };

  const shareWhatsApp = (urls: string[]) => {
    const text = encodeURIComponent(urls.join(' '));
    const waUrl = `https://wa.me/?text=${text}`;
    window.open(waUrl, '_blank');
  };

  const shareFacebook = (urls: string[]) => {
    const url = encodeURIComponent(urls[0]);
    const quote = encodeURIComponent('Check out these products!');
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`;
    window.open(fbUrl, '_blank', 'noopener');
  };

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

  const isLightColor = (hex: string) => {
    const normalized = hex.replace('#', '');
    const bigint = parseInt(normalized, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance > 180;
  };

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

  const updateTagForImage = (
    src: string,
    tagId: string,
    updater: (tag: CanvasTag) => CanvasTag
  ) => {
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
  };

  const handleTagPositionUpdate = (
    tagId: string,
    xPercent: number,
    yPercent: number
  ) => {
    const activeImage = imgs[activeIndex];
    if (!activeImage) return;
    updateTagForImage(activeImage.src, tagId, (tag) => ({
      ...tag,
      x: clamp(xPercent, 5, 95),
      y: clamp(yPercent, 5, 95),
    }));
  };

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

  if (!folderId) {
    return (
      <div className="catalog-tool">
        <FolderList />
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
    const imageContainerRef = useRef<HTMLDivElement | null>(null);

    const onCanvasPointerDown = (
      event: React.PointerEvent<HTMLDivElement>,
      tagId: string
    ) => {
      event.preventDefault();
      event.stopPropagation();
      handleTagSelection(tagId);
      const container = imageContainerRef.current;
      if (!container) return;

      container.setPointerCapture(event.pointerId);
      const rect = container.getBoundingClientRect();

      const moveHandler = (moveEvent: PointerEvent) => {
        const x = ((moveEvent.clientX - rect.left) / rect.width) * 100;
        const y = ((moveEvent.clientY - rect.top) / rect.height) * 100;
        handleTagPositionUpdate(tagId, x, y);
      };

      const cleanup = () => {
        document.removeEventListener('pointermove', moveHandler);
        document.removeEventListener('pointerup', cleanup);
        document.removeEventListener('pointercancel', cleanup);
        if (container.hasPointerCapture(event.pointerId)) {
          container.releasePointerCapture(event.pointerId);
        }
      };

      document.addEventListener('pointermove', moveHandler);
      document.addEventListener('pointerup', cleanup);
      document.addEventListener('pointercancel', cleanup);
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
                    style={tagStyle}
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
              onClick={() => {
                const urls =
                  selected.length > 0 ? selected : active ? [active.src] : [];
                if (urls.length === 0) return;
                if (typeof (navigator as any).share === 'function') {
                  tryNativeShare(urls);
                } else {
                  setOpenShareSheet(true);
                }
              }}
              aria-label="Share"
            >
              <img src={SVGS.ForwardIcon} alt="forward" />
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
              <div className={styles.shareSheetButtons}>
                <button
                  onClick={() => {
                    const urls =
                      selected.length > 0
                        ? selected
                        : active
                        ? [active.src]
                        : [];
                    shareWhatsApp(urls);
                  }}
                >
                  WhatsApp
                </button>
                <button
                  onClick={() => {
                    const urls =
                      selected.length > 0
                        ? selected
                        : active
                        ? [active.src]
                        : [];
                    shareFacebook(urls);
                  }}
                >
                  Facebook
                </button>
                <button
                  onClick={() => setOpenShareSheet(false)}
                  className={styles.cancelBtn}
                >
                  Cancel
                </button>
              </div>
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
