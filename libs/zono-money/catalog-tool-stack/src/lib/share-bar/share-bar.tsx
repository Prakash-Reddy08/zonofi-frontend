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
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);
  const [shareSourceUrl, setShareSourceUrl] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);
  const [shareInfoMessage, setShareInfoMessage] = useState<string | null>(null);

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

  const openWhatsAppFallback = useCallback(() => {
    if (!whatsappFallbackUrl) {
      return;
    }

    window.open(whatsappFallbackUrl, '_blank', 'noopener,noreferrer');
  }, [whatsappFallbackUrl]);

  const attemptNativeShare = useCallback(
    async (payload: SharePayload) => {
      return await shareFileNative({
        file: payload.file,
        title: SHARE_TITLE,
        text: shareText,
      });
    },
    [shareText]
  );

  const canUseClipboardForImages = () => {
    if (typeof navigator === 'undefined' || typeof window === 'undefined') {
      return false;
    }

    return (
      typeof navigator.clipboard !== 'undefined' &&
      typeof navigator.clipboard.write === 'function' &&
      'ClipboardItem' in window
    );
  };

  const tryCopyImageToClipboard = useCallback(async (payload: SharePayload) => {
    if (!canUseClipboardForImages()) {
      return false;
    }

    try {
      const ClipboardItemCtor = (window as Window & typeof globalThis)
        .ClipboardItem;
      const clipboardItem = new ClipboardItemCtor({
        [payload.file.type]: payload.file,
      });
      await navigator.clipboard.write([clipboardItem]);
      setShareInfoMessage(
        'Image copied to clipboard. After WhatsApp opens, paste it into the message box.'
      );
      return true;
    } catch (error) {
      console.warn('Clipboard image copy failed', error);
      return false;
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
    if (!primaryPreview) {
      return;
    }
    const url = encodeURIComponent(primaryPreview);
    const quote = encodeURIComponent('Check out these products!');
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  }, [primaryPreview]);

  const shareInstagram = useCallback(() => {
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  }, []);

  const shareTwitter = useCallback(() => {
    if (!primaryPreview) {
      return;
    }
    const url = encodeURIComponent(primaryPreview);
    const text = encodeURIComponent('Check out these products!');
    const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  }, [primaryPreview]);

  const handleCloseSheet = useCallback(() => {
    setOpenSheet(false);
  }, []);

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
              {shareError && (
                <div className={styles.sheetError} role="alert">
                  {shareError}
                </div>
              )}
              {previewSource && (
                <div className={styles.sheetPreview}>
                  <img src={previewSource} alt="Selected preview" />
                </div>
              )}
              {shareInfoMessage && (
                <div
                  className={styles.sheetInfo}
                  role="status"
                  aria-live="polite"
                >
                  {shareInfoMessage}
                </div>
              )}
              {sharePayload?.dataUrl && (
                <button
                  type="button"
                  onClick={downloadSharedImage}
                  className={styles.sheetDownload}
                >
                  Download image
                </button>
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
                onClick={handleCloseSheet}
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
