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

        // Create File objects from blobs - mapping from blobs
        const files = blobs.map((blob, index) => {
          const extension = blob.type?.split('/')[1] || 'jpg';
          const filename = `image-${index + 1}.${extension}`;
          return new File([blob], filename, {
            type: blob.type || 'image/jpeg',
          });
        });

        // Create text with individual linkUrls for each image
        let shareText = '';
        if (images.length === 1) {
          const image = images[0];
          shareText = image.linkUrl
            ? `Check out this product: ${image.linkUrl}`
            : `Check out this product: ${image.name || 'ZoTok Catalogue'}`;
        } else {
          // Create text with each product's linkUrl listed individually
          const textLines = images.map((image, index) => {
            if (image.linkUrl) {
              return `${index + 1}. ${image.name || 'Product'}: ${image.linkUrl}`;
            }
            return `${index + 1}. ${image.name || 'Product'}`;
          });
          shareText = `Check out these ${images.length} products:\n${textLines.join('\n')}`;
        }

        await navigator.share({
          files: files,
          text: shareText,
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
