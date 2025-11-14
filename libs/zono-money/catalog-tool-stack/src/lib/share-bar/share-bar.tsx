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
  }, []);

  function fallbackShareLink(s3Url: string, caption = '') {
    // Best-effort fallback: prefill WhatsApp text with the link (opens WhatsApp Web / app)
    const text = encodeURIComponent((caption ? caption + '\n' : '') + s3Url);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${text}`; // works on mobile
    // open in new tab/window
    window.open(whatsappUrl, '_blank');
    return false;
  }

  async function shareImageToWhatsapp(
    s3Url: string,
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

  const handleShareClick = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }

    setShareError(null);
    setShareInfoMessage(null);
    setIsLoading(true);

    console.log('primaryPreview', primaryPreview);
    await shareImageToWhatsapp(
      primaryPreview,
      sharePayload?.file?.name,
      shareText
    );
    setIsLoading(false);
    // try {
    //   const payload = await prepareSharePayload();
    //   if (!payload) {
    //     setShareError('We could not find an image to share.');
    //     setOpenSheet(true);
    //     return;
    //   }

    //   const result = await attemptNativeShare(payload);

    //   if (result.success) {
    //     setOpenSheet(false);
    //     return;
    //   }

    //   if (result.reason === 'aborted') {
    //     return;
    //   }

    //   if (result.reason === 'files-not-supported') {
    //     setShareInfoMessage(
    //       'Your browser does not support sharing images directly. Use the options below to share manually.'
    //     );
    //   }

    //   setOpenSheet(true);
    // } catch (error) {
    //   console.error('Share failed', error);
    //   setShareError(
    //     'We were unable to prepare the image for sharing. Please try again.'
    //   );
    //   setOpenSheet(true);
    // } finally {
    //   setIsLoading(false);
    // }
  }, [
    attemptNativeShare,
    isLoading,
    prepareSharePayload,
    selectedImages.length,
  ]);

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
