import { SHARED_PNGS } from '@zonofi/shared';
import React from 'react';

export const CustomFieldsDrawerNoSearchResults: React.FC = () => {
  return (
    <div className="custom-fields-drawer-empty-state">
      <img
        src={SHARED_PNGS.NoSearchResultsImage}
        alt=""
        className="empty-state-image"
      />
      <div className="empty-state-text">
        <span className="empty-state-text-heading primary-font-semibold">
          No Search Results Found
        </span>
        <span className="empty-state-text-subheading">
          We couldn’t find any custom fields matching your search. Try a
          different keyword.
        </span>
      </div>
    </div>
  );
};
