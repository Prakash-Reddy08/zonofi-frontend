import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './folder-list.module.scss';
import { folders } from './gallery-data';

export const FolderList: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.folderList}>
      {folders.map((f) => (
        <div
          key={f.id}
          className={styles.folderCard}
          onClick={() => navigate(`/gallery/${f.id}`)}
        >
          <div className={styles.folderHeader}>
            <span>{f.name}</span>
          </div>
          <div className={styles.folderMeta}>
            <p>{f.date}</p>
            <p>{f.items} Items</p>
          </div>
        </div>
      ))}
    </div>
  );
};
