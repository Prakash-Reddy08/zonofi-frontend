import { DeleteStatusEnum } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface IndividualHeaderProps {
  type: DeleteStatusEnum;
  closeAction: () => void;
  prevScreen: () => void;
}

export const IndividualHeader = ({
  type,
  closeAction,
  prevScreen,
}: IndividualHeaderProps) => {
  return (
    <div className="individual-deletion-header">
      <div className="individual-deletion-header-left">
        {(type === DeleteStatusEnum.PREVIEWCUSTOMER ||
          type === DeleteStatusEnum.PREVIEWPRODUCT) && (
          <img
            src={SHARED_SVGS.LeftArrowIcon}
            width={20}
            height={20}
            alt="left arrows"
            className="individual-deletion-header-left-img"
            onClick={prevScreen}
          />
        )}
        <span className="individual-deletion-header-left-title primary-font-semibold">
          {type === DeleteStatusEnum.INDIVIDUALPRODUCT
            ? 'Select Individual Products'
            : type === DeleteStatusEnum.INDIVIDUALCUSTOMER
              ? 'Select Individual Customer'
              : 'Preview & Delete'}
        </span>
      </div>
      <img
        src={SHARED_SVGS.CloseIconSmall}
        alt="close icon"
        width={20}
        height={20}
        onClick={closeAction}
        className="individual-deletion-header-closeIcon"
      />
    </div>
  );
};
