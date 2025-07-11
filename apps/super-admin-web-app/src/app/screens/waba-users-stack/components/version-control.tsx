import { SUPER_SVGS } from '@zonofi/super-admin-components';
import React from 'react';

interface VersionControl {
  version: string;
  date: string;
  screen: string;
  hoverText?: string;
}
export const VersionControl: React.FC<VersionControl> = ({
  version,
  date,
  screen,
  hoverText,
}) => {
  return (
    <div className="version-control-container">
      <div className="version-title-container">
        <span
          className="version-title-container-text"
          style={{
            fontWeight: screen === 'details' ? 600 : 400,
          }}
        >
          {version}
        </span>
        {hoverText && (
          <div
            className={`version-title-container-hover ${hoverText.toLowerCase()}`}
          >
            <span className="version-title-container-hover-text">
              {hoverText}
            </span>
          </div>
        )}
      </div>

      <div className="version-control-container-time">
        <img src={SUPER_SVGS?.Branch} alt="branch" width={14} height={14} />
        <span className="version-control-container-time-text">{date} ago</span>
      </div>
    </div>
  );
};
