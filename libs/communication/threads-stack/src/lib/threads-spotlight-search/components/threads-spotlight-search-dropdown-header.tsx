import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import React from 'react';

interface ThreadsSpotlightSearchDropdownHeaderProps {
  noOfThreads: number;
  query: string;
}

export const ThreadsSpotlightSearchDropdownHeader: React.FC<
  ThreadsSpotlightSearchDropdownHeaderProps
> = ({ noOfThreads, query }) => {
  return (
    <div
      className="threads-spotlight-search-dropdown-header"
      onClick={(e) => e.stopPropagation()}
    >
      <span className="header-text secondary-font-regular">
        {noOfThreads} Results found for{' '}
        <span className="secondary-font-semibold">"{query}"</span>
      </span>
      <div className="threads-spotlight-search-dropdown-header-keyboard">
        <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
          <COMMS_SVGS.EnterKey />
          <span className="keyboard-text secondary-font-regular">
            Enter to select
          </span>
        </div>
        <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
          <COMMS_SVGS.DownKey />
          <COMMS_SVGS.UpKey />
          <span className="keyboard-text secondary-font-regular">
            Arrows to move
          </span>
        </div>
        {/* <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
          <COMMS_SVGS.TabKey />
          <span className="keyboard-text secondary-font-regular">
            Tab to choose
          </span>
        </div> */}
      </div>
    </div>
  );
};
