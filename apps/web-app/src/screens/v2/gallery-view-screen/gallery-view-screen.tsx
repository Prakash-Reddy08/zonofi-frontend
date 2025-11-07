import React, { useMemo, useState } from 'react';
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
    } else {
      setActiveIndex(0);
    }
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

  // If there is no folder selected, show the folder list view
  if (!folderId) {
    return (
      <div className="catalog-tool">
        <FolderList />
      </div>
    );
  }

  // Render a simple masonry column layout with our custom selection button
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
                {isSelected ? (
                  <img
                    src={SVGS.CheckBoxTick}
                    alt="check"
                    className={styles.customSelectIcon}
                  />
                ) : (
                  <img
                    src={SVGS.CheckBoxUnTick}
                    alt="check"
                    className={styles.customSelectIcon}
                  />
                )}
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
    return (
      <div className={styles.previewOverlay} role="dialog" aria-modal="true">
        <button
          onClick={closePreview}
          className={styles.closeBtn}
          aria-label="Back"
        >
          <img src={SVGS.CloseIcon} aria-label="Close preview" />
        </button>
        {/* Top-right select/unselect control for the active image */}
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
                {isSelected ? (
                  <img
                    src={SVGS.CheckBoxTick}
                    alt="check"
                    className={styles.customSelectIcon}
                  />
                ) : (
                  <img
                    src={SVGS.CheckBoxUnTick}
                    alt="check"
                    className={styles.customSelectIcon}
                  />
                )}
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
              <div className={styles.headerSub}>Folder:{folderMeta?.name}</div>
            </>
          )}
        </div>
        {active && (
          <img className={styles.previewImage} src={active.src} alt="preview" />
        )}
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
                  {isSelected ? (
                    <img
                      src={SVGS.CheckBoxTick}
                      alt="check"
                      className={styles.customSelectIcon}
                    />
                  ) : (
                    <img
                      src={SVGS.CheckBoxUnTick}
                      alt="check"
                      className={styles.customSelectIcon}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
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
