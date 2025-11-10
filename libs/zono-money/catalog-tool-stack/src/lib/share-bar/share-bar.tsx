import React, { useMemo, useState } from 'react';
import styles from './share-bar.module.scss';
import { SVGS } from '@zonofi/zono-money-design-system';

interface ShareBarProps {
  selectedImages: string[];
}

export const ShareBar: React.FC<ShareBarProps> = ({ selectedImages }) => {
  const [openSheet, setOpenSheet] = useState(false);

  const tryNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Shared from ZoTok Catalogue',
          text: 'Check out these products!',
          files: [],
          url: selectedImages[0],
        });
      } catch (e) {
        console.error('Share failed', e);
      }
    }
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(selectedImages.join(' '));
    const waUrl = `https://wa.me/?text=${text}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const shareFacebook = () => {
    const url = encodeURIComponent(selectedImages[0]);
    const quote = encodeURIComponent('Check out these products!');
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  };

  const shareInstagram = () => {
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  };

  const shareTwitter = () => {
    const url = encodeURIComponent(selectedImages[0]);
    const text = encodeURIComponent('Check out these products!');
    const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  };

  const primaryPreview = useMemo(() => selectedImages[0], [selectedImages]);

  return (
    <div className="catalog-tool">
      <div className={styles.shareBar}>
        <button
          className={styles.shareCta}
          onClick={() =>
            typeof (navigator as any).share === 'function'
              ? tryNativeShare()
              : setOpenSheet(true)
          }
          aria-label={`Share ${selectedImages.length} ${
            selectedImages.length === 1 ? 'Image' : 'Images'
          }`}
        >
          <img src={SVGS.ShareIcon} className={styles.shareIcon} />
          <span>{`Share ${selectedImages.length} ${
            selectedImages.length === 1 ? 'Image' : 'Images'
          }`}</span>
        </button>
        {openSheet && (
          <div className={styles.sheet} role="dialog" aria-modal="true">
            <div className={styles.sheetContent}>
              <div className={styles.sheetHeader}>Share via</div>
              {primaryPreview && (
                <div className={styles.sheetPreview}>
                  <img src={primaryPreview} alt="Selected preview" />
                </div>
              )}
              <div className={styles.sheetButtons}>
                <button
                  type="button"
                  className={`${styles.sheetButton} ${styles.sheetButtonWhatsapp}`}
                  onClick={shareWhatsApp}
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  className={`${styles.sheetButton} ${styles.sheetButtonInstagram}`}
                  onClick={shareInstagram}
                >
                  Instagram
                </button>
                <button
                  type="button"
                  className={`${styles.sheetButton} ${styles.sheetButtonFacebook}`}
                  onClick={shareFacebook}
                >
                  Facebook
                </button>
                <button
                  type="button"
                  className={`${styles.sheetButton} ${styles.sheetButtonTwitter}`}
                  onClick={shareTwitter}
                >
                  Twitter / X
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOpenSheet(false)}
                className={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
