import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Gallery } from 'react-grid-gallery';
import styles from './Gallery-view-screen.module.scss';
import { ShareBar, images } from '@zonofi/zono-money-catalog-tool-stack';

export const GalleryViewScreen: React.FC = () => {
  const { folderId } = useParams();
  const [selected, setSelected] = useState<any[]>([]);
  const imgs = images[folderId as keyof typeof images] || [];

  const handleSelect = (index: number) => {
    const updated = [...selected];
    const i = updated.indexOf(index);
    i > -1 ? updated.splice(i, 1) : updated.push(index);
    setSelected(updated);
  };

  return (
    <div className={styles.galleryView}>
      <Gallery
        images={imgs.map((img, i) => ({
          ...img,
          customOverlay: (
            <div className={styles.overlay}>
              {selected.includes(i) && <span>✓</span>}
            </div>
          ),
          onClick: () => handleSelect(i),
        }))}
        enableImageSelection={false}
        margin={5}
      />
      {selected.length > 0 && (
        <ShareBar selectedImages={selected.map((i) => imgs[i].src)} />
      )}
    </div>
  );
};
