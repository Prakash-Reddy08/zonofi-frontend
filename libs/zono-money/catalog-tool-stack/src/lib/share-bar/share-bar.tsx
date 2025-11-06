import React from 'react';
import styles from './share-bar.module.scss';

interface ShareBarProps {
  selectedImages: string[];
}

export const ShareBar: React.FC<ShareBarProps> = ({ selectedImages }) => {
  const share = async () => {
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
    } else {
      alert('Sharing not supported on this device');
    }
  };

  return (
    <div className={styles.shareBar}>
      <p>{selectedImages.length} Selected</p>
      <button onClick={share}>Share</button>
    </div>
  );
};
