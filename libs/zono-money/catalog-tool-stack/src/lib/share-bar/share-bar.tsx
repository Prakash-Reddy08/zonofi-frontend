import React, { useMemo, useState, useCallback } from 'react';
import styles from './share-bar.module.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { getImageBlobFromLambda } from '../folder-list/hooks/use-folder-list';
import { useLocation } from 'react-router-dom';

const SHARE_TITLE = 'Shared from ZoTok Catalogue';

interface ShareBarProps {
  selectedImages: string[];
}

export const ShareBar: React.FC<ShareBarProps> = ({ selectedImages }) => {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const domainName =
    typeof window !== 'undefined'
      ? window.location.hostname
      : location?.pathname ?? '';

  const isQa = domainName.includes('-qa') || !domainName.includes('mobile');

  const shareText = useMemo(() => {
    if (selectedImages.length > 1) {
      return `Check out ${selectedImages.length} products from ZoTok Catalogue!`;
    }
    if (selectedImages.length === 1) {
      return 'Check out this product from ZoTok Catalogue!';
    }
    return '';
  }, [selectedImages]);

  const shareImageToWhatsapp = useCallback(
    async (s3Urls: string[], caption = '') => {
      try {
        // Fetch all image blobs in parallel
        const blobPromises = s3Urls.map((url) =>
          getImageBlobFromLambda(url, isQa)
        );
        const blobs = await Promise.all(blobPromises);

        // Create File objects for all images
        const files = blobs.map((blob, index) => {
          const extension = blob.type?.split('/')[1] || 'jpg';
          const filename = `image-${index + 1}.${extension}`;
          return new File([blob], filename, {
            type: blob.type || 'image/jpeg',
          });
        });

        await navigator.share({
          files: files,
          text: caption || shareText,
          title: SHARE_TITLE,
        });

        return true;
      } catch (err) {
        console.error('Share failed:', err);
        return false;
      }
    },
    [shareText]
  );

  const shareOptions = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }
    setIsLoading(true);
    try {
      await shareImageToWhatsapp(selectedImages, shareText);
    } catch (error) {
      console.error('WhatsApp share failed', error);
      // openWhatsAppFallback();
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, selectedImages, shareImageToWhatsapp, shareText]);

  const handleShareClick = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }
    shareOptions();
  }, [isLoading, selectedImages.length, shareOptions]);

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
      </div>
    </div>
  );
};
