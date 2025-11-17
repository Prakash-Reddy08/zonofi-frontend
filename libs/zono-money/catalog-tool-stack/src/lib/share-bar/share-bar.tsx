import React, { useMemo, useState, useCallback, useEffect } from 'react';
import axios from 'axios';
import styles from './share-bar.module.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { shareFileNative, SharePayload } from './share-native';
import { getImageBlobFromLambda } from '../folder-list/hooks/use-folder-list';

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

  const primaryPreview = selectedImages[0];

  console.log('primaryPreview', selectedImages[0]);

  useEffect(() => {
    setSharePayload(null);
    setShareSourceUrl(null);
    setShareError(null);
    setShareInfoMessage(null);
  }, [selectedImages]);

  const previewSource = sharePayload?.dataUrl || selectedImages[0];

  const whatsappFallbackUrl = useMemo(() => {
    if (!shareText) {
      return '';
    }
    return `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  }, [shareText]);

  const downloadSharedImage = useCallback(() => {
    if (!sharePayload?.dataUrl) {
      return;
    }

    const link = document.createElement('a');
    link.href = sharePayload.dataUrl;
    link.download =
      sharePayload.file?.name || `zotok-image-${Date.now().toString(36)}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShareInfoMessage(
      'Image downloaded. Attach it from your gallery when sharing.'
    );
  }, [sharePayload]);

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

  const fallbackShareLink = useCallback((s3Url: string, caption = '') => {
    const text = encodeURIComponent((caption ? caption + '\n' : '') + s3Url);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${text}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    return false;
  }, []);

  const shareImageToWhatsapp = useCallback(
    async (s3Url: string, filename = 'image.jpg', caption = '') => {
      try {
        if (s3Url) {
          const blob = await getImageBlobFromLambda(s3Url);

          const file = new File([blob], filename, {
            type: blob.type || 'image/jpeg',
          });

          if (navigator.canShare && !navigator.canShare({ files: [file] })) {
            throw new Error('files-not-supported');
          }

          await navigator.share({
            files: [file],
            text: caption,
            title: 'Share image',
          });
        }

        return true;
      } catch (err) {
        console.error('Share failed:', err);
        // await prepareFallbackSheet();
        return fallbackShareLink(s3Url, caption);
      }
    },
    [fallbackShareLink]
  );

  const handleShareClick = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }
    setOpenSheet(true);
    setShareError(null);
    setShareInfoMessage(null);
    setIsLoading(false);
  }, [
    isLoading,
    primaryPreview,
    selectedImages.length,
    sharePayload?.file?.name,
    shareText,
  ]);

  const shareWhatsApp = useCallback(async () => {
    if (!selectedImages.length) {
      return;
    }
    setIsLoading(true);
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
    isLoading,
    primaryPreview,
    selectedImages.length,
    sharePayload?.file?.name,
    shareText,
  ]);

  const shareWhatsApp = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }
    setIsLoading(true);
    await shareImageToWhatsapp(
      primaryPreview,
      sharePayload?.file?.name,
      shareText
    );

    setIsLoading(false);

    setShareError(null);
    setShareInfoMessage(null);

    try {
      openWhatsAppFallback();
    } catch (error) {
      console.error('WhatsApp share failed', error);
      setShareError(
        'We were unable to share the image right now. Please try again.'
      );
      openWhatsAppFallback();
    } finally {
      setIsLoading(false);
    }
  }, [
    attemptNativeShare,
    isLoading,
    openWhatsAppFallback,
    selectedImages.length,
    tryCopyImageToClipboard,
  ]);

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
          <img src={SVGS.ShareIcon} className={styles.shareIcon} alt="Share" />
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
