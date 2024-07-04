import { ThemeContext, colors } from '@zonofi/shared';
import React from 'react';
import './styles.scss';

interface ThreadSidePanelClearFilterProps {
  numOfFilters: number;
  clearFilters: () => void;
}

export const ThreadSidePanelClearFilter: React.FC<
  ThreadSidePanelClearFilterProps
> = ({ numOfFilters, clearFilters }) => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <div className="thread-left-panel-clear-filter-container">
      <h1
        style={{ ...theme.fontConfig.regular, color: colors.white.color }}
        className="comms-font-size-regular"
      >
        {`${numOfFilters} Filter${numOfFilters > 1 ? 's' : ''} Applied`}
      </h1>
      <div
        className="thread-left-panel-clear-filter-btn-container"
        onClick={clearFilters}
      >
        <p
          style={{
            ...theme.fontConfig.semiBold,
            color: colors.white.color,
            fontSize: 12,
          }}
          className="comms-font-size-semi-bold"
        >
          Clear Filter
        </p>
      </div>
    </div>
  );
};
