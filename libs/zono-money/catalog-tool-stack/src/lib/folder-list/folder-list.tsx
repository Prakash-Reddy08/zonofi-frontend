import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import styles from './folder-list.module.scss';

import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { SVGS } from '@zonofi/zono-money-design-system';
import { ImageItem, S3Folder } from './hooks/use-folder-list';

interface FolderListProps {
  folders: { id: string; name: string; date: string; items: number }[];
  images: Record<string, ImageItem[]>;
}

export const FolderList: React.FC<FolderListProps> = ({ folders, images }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [searchParams] = useSearchParams(); // <-- add support for query string

  // Example: convert query params to an object
  const obj = Object.fromEntries(searchParams.entries());
  const workspaceId = obj.id;
  const filteredFolders = useMemo(
    () =>
      query?.length > 1
        ? folders.filter((f) =>
            f.name.toLowerCase().includes(query.trim().toLowerCase())
          )
        : folders,
    [query, folders]
  );

  const totalItems = useMemo(
    () =>
      filteredFolders.reduce((sum, f) => {
        const list = (images as any)[f.id] as
          | Array<{ src: string }>
          | undefined;
        return sum + (list ? list.length : 0);
      }, 0),
    [filteredFolders]
  );

  return (
    <div className="catalog-tool">
      <div className={styles.folderList}>
        <div className={styles.headerBar}>
          <div className={styles.headerLeft}>
            <div className={styles.appBadge}>
              <img
                src={SVGS.Merchandising}
                alt="merchandising"
                style={{ width: '60%', height: '100%' }}
              />
            </div>

            <div>
              <div className={styles.title}>Merchandising</div>
              <div className={styles.counts}>
                {filteredFolders.length} folders • {totalItems} items
              </div>
            </div>
          </div>
          <div className={styles.searchWrapper}>
            {isSearchOpen ? (
              <>
                <SearchRoundedIcon className={styles.searchIcon} />
                <input
                  className={styles.searchInput}
                  type="text"
                  value={query}
                  placeholder="Search"
                  autoFocus
                  onChange={(e) => setQuery(e.target.value)}
                  onBlur={() => {
                    if (!query) setIsSearchOpen(false);
                  }}
                />
              </>
            ) : (
              <button
                className={styles.searchButton}
                onClick={() => setIsSearchOpen(true)}
                aria-label="Open search"
              >
                <SearchRoundedIcon />
              </button>
            )}
          </div>
        </div>

        {filteredFolders.map((f) => (
          <div
            key={f.name}
            className={styles.folderCard}
            onClick={() => navigate(`/catalog-tool/${f.id}?id=${workspaceId}`)}
          >
            <div className={styles.row}>
              <div className={styles.folderIconWrap}>
                <img
                  src={SVGS.FolderIcon}
                  alt="folder"
                  className={styles.folderIcon}
                />
              </div>
              <div className={styles.folderContent}>
                <div className={styles.folderHeader}>
                  <span>{f.name}</span>
                </div>
                <div className={styles.folderMeta}>
                  <p>
                    {f.date} • {Math.max(0, f.items - 1)} items
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
