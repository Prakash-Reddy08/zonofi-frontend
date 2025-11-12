import React, { useMemo, useState, useCallback } from 'react';
import styles from './share-bar.module.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { shareImageUrlsNative, ShareResult } from './share-native';

const SHARE_TITLE = 'Shared from ZoTok Catalogue';

interface ShareBarProps {
  selectedImages: string[];
}

export const ShareBar: React.FC<ShareBarProps> = ({ selectedImages }) => {
  const [openSheet, setOpenSheet] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const shareText = useMemo(() => {
    if (selectedImages.length > 1) {
      return `Check out ${selectedImages.length} products from ZoTok Catalogue!`;
    }
    if (selectedImages.length === 1) {
      return 'Check out this product from ZoTok Catalogue!';
    }
    return '';
  }, [selectedImages]);

  const primaryPreview = useMemo(() => selectedImages[0], [selectedImages]);

  const whatsappMessage = useMemo(() => {
    if (!selectedImages.length) {
      return '';
    }

    if (selectedImages.length > 1) {
      return `Check out ${
        selectedImages.length
      } products from ZoTok Catalogue!\n\n${selectedImages.join('\n')}`;
    }

    return `Check out this product from ZoTok Catalogue!\n\n${selectedImages[0]}`;
  }, [selectedImages]);

  const whatsappFallbackUrl = useMemo(() => {
    if (!whatsappMessage) {
      return '';
    }

    return `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;
  }, [whatsappMessage]);

  const attemptNativeShare = useCallback(async (): Promise<ShareResult> => {
    try {
      const result = await shareImageUrlsNative({
        imageUrls: selectedImages,
        title: SHARE_TITLE,
        text: shareText,
      });

      if (!result.success && result.error) {
        console.error('Share failed', result.error);
      }

      return result;
    } catch (error) {
      console.error('Share failed', error);
      return { success: false, reason: 'unknown', error };
    }
  }, [selectedImages, shareText]);

  const handleShareClick = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }

    if (
      typeof navigator === 'undefined' ||
      typeof navigator.share !== 'function'
    ) {
      setOpenSheet(true);
      return;
    }

    setIsLoading(true);
    try {
      const result = await attemptNativeShare();

      if (result.success) {
        setOpenSheet(false);
        return;
      }

      if (result.reason === 'aborted') {
        return;
      }

      setOpenSheet(true);
    } finally {
      setIsLoading(false);
    }
  }, [attemptNativeShare, isLoading, selectedImages.length]);

  const openWhatsAppFallback = useCallback(() => {
    if (!whatsappFallbackUrl) {
      return;
    }

    window.open(whatsappFallbackUrl, '_blank', 'noopener,noreferrer');
  }, [whatsappFallbackUrl]);

  const shareWhatsApp = useCallback(async () => {
    if (!selectedImages.length) {
      return;
    }

    if (
      typeof navigator === 'undefined' ||
      typeof navigator.share !== 'function'
    ) {
      openWhatsAppFallback();
      return;
    }

    setIsLoading(true);
    try {
      const result = await attemptNativeShare();

      if (result.success) {
        setOpenSheet(false);
        return;
      }

      if (result.reason === 'aborted') {
        return;
      }

      openWhatsAppFallback();
    } finally {
      setIsLoading(false);
    }
  }, [attemptNativeShare, openWhatsAppFallback, selectedImages.length]);

  const shareFacebook = useCallback(() => {
    if (!selectedImages.length) {
      return;
    }
    const url = encodeURIComponent(selectedImages[0]);
    const quote = encodeURIComponent('Check out these products!');
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  }, [selectedImages]);

  const shareInstagram = useCallback(() => {
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  }, []);

  const shareTwitter = useCallback(() => {
    if (!selectedImages.length) {
      return;
    }
    const url = encodeURIComponent(selectedImages[0]);
    const text = encodeURIComponent('Check out these products!');
    const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  }, [selectedImages]);

  return (
    <div className="catalog-tool">
      <div className={styles.shareBar}>
        <button
          className={styles.shareCta}
          onClick={handleShareClick}
          disabled={isLoading}
          aria-label={`Share ${selectedImages.length} ${
            selectedImages.length === 1 ? 'Image' : 'Images'
          }`}
        >
          <img src={SVGS.ShareIcon} className={styles.shareIcon} />
          <span>
            {isLoading
              ? 'Preparing...'
              : `Share ${selectedImages.length} ${
                  selectedImages.length === 1 ? 'Image' : 'Images'
                }`}
          </span>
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
                  disabled={isLoading}
                >
                  {isLoading ? 'Preparing...' : 'WhatsApp'}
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
