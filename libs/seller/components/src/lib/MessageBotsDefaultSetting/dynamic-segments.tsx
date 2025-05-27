import React from 'react';
import './dynamic-segments.scss';
import { SegmentActionsFooter } from '@zonofi/seller-design-system';
import { SHARED_SVGS } from '@zonofi/shared';
export const DynamicSegments = () => {
  return (
    <div className="dynamic-segments-container">
      <div className="dynamic-segments-container-header primary-font-semibold">
        Add Dynamic Segments
        <img src={SHARED_SVGS.CloseIconNew} alt="" />
      </div>
      <div className="dynamic-segments-container-content"></div>
      <div className="dynamic-segments-container-footer">
        <SegmentActionsFooter
          onClearSelection={() => {}}
          onClose={() => {}}
          primaryBtnAction={() => {}}
          primaryBtnText="Add"
          selectedCountText=""
          selectedSegments={0}
        />
      </div>
    </div>
  );
};
