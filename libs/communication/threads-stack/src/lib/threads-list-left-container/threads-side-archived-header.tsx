import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useState } from 'react';
import './styles.scss';

interface ThreadSideArchivedHeaderProps {
  archivedCount: number;
  showrArchivedThreads: () => void;
  setIsArchivedShow: React.Dispatch<React.SetStateAction<boolean>>
}

export const ThreadSideArchivedHeader: React.FC<
  ThreadSideArchivedHeaderProps
> = ({ archivedCount, showrArchivedThreads, setIsArchivedShow }) => {
  const { theme } = React.useContext(ThemeContext);
  const [headerShow, setHeaderShow] = useState(false);

  return headerShow ? (
    <div className="pn-header" style={{ borderBottom: 'none',}}>
      <div className="pn-header" style={{boxShadow: 'none'}}>
        <div className="pn-header__left">
          <div
            onClick={() => {
              setHeaderShow(false);
              setIsArchivedShow(false)
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginRight: 10, marginTop: 6 }}
            />
          </div>

          <div className="pn-header__left__text comms-font-size-regular">
            {`${archivedCount} Archived`}
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="thread-left-panel-clear-filter-container">
      <h1
        style={{ ...theme.fontConfig.regular, color: colors.white.color }}
        className="comms-font-size-regular"
      >
        {`${archivedCount} Archived`}
      </h1>
      <div
        onClick={() => {
          setHeaderShow(true);
          setIsArchivedShow(true)
          showrArchivedThreads();
        }}
        style={{ cursor: 'pointer' }}
      >
        <p
          style={{
            ...theme.fontConfig.semiBold,
            color: colors.vividSkyBlue.color,
            ...globalStyles.font12,
          }}
          className="comms-font-size-regular"
        >
          View
        </p>
      </div>
    </div>
  );
};
