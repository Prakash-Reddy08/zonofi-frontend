import React, { useState, useCallback } from 'react';
import styles from './share-bar.module.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import {
  getImageBlobFromLambda,
  ImageItem,
} from '../folder-list/hooks/use-folder-list';
import { useLocation } from 'react-router-dom';

const SHARE_TITLE = 'Shared from ZoTok Catalogue';

interface ShareBarProps {
  selectedImages: ImageItem[];
}

export const ShareBar: React.FC<ShareBarProps> = ({ selectedImages }) => {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const domainName =
    typeof window !== 'undefined'
      ? window.location.hostname
      : (location?.pathname ?? '');

  const isQa = domainName.includes('-qa') || !domainName.includes('mobile');

  const shareImageToWhatsapp = useCallback(
    async (images: ImageItem[]) => {
      try {
        // Extract S3 URLs from image objects
        const s3Urls = images.map((img) => img.src);

        // Fetch all image blobs in parallel
        const blobPromises = s3Urls.map((url) =>
          getImageBlobFromLambda(url, isQa)
        );
        const blobs = await Promise.all(blobPromises);

        // Create File objects from blobs - mapping from blobs with linkUrl
        const files = blobs.map((blob, index) => {
          const extension = blob.type?.split('/')[1] || 'jpg';
          const image = images[index];
          // Use linkUrl in filename if available, otherwise use default name
          const filename = image.linkUrl
            ? `${image.linkUrl.split('/').pop() || `image-${index + 1}`}.${extension}`
            : `image-${index + 1}.${extension}`;
          return new File([blob], filename, {
            type: blob.type || 'image/jpeg',
          });
        });

        await navigator.share({
          files: files,
          title: SHARE_TITLE,
        });

        return true;
      } catch (err) {
        console.error('Share failed:', err);
        return false;
      }
    },
    [isQa]
  );

  const shareOptions = useCallback(async () => {
    if (isLoading || selectedImages.length === 0) {
      return;
    }
    setIsLoading(true);
    try {
      await shareImageToWhatsapp(selectedImages);
    } catch (error) {
      console.error('WhatsApp share failed', error);
      // openWhatsAppFallback();
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, selectedImages, shareImageToWhatsapp]);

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
