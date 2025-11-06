import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './folder-list.module.scss';
import { folders, images } from './gallery-data';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { SVGS } from '@zonofi/zono-money-design-system';

export const FolderList: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredFolders = useMemo(
    () =>
      folders.filter((f) =>
        f.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query]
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
            key={f.id}
            className={styles.folderCard}
            onClick={() => navigate(`/catalog-tool/${f.id}`)}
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
                    {f.date} • {(images as any)[f.id]?.length ?? 0} items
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
