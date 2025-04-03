import React from 'react';
import { useErpOrderUploadBatchDetails } from './hooks/useErpOrderUploadBatchDetails';
import { SHARED_SVGS } from '@zonofi/shared';

export const ErpOrderUploadBatchDetails: React.FC = () => {
  const { onClickBack } = useErpOrderUploadBatchDetails();
  return (
    <div className="erp-order-upload-batch-details">
      <div className="erp-order-upload-navigation-header">
        <div
          className="erp-order-upload-navigation-header-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <div className="order-details">
            <div>Orderdata.csv</div>
          </div>
          <div className="order-status"></div>
        </div>
        <div className="upload-order-flow-navigator-right">
          <img src={SHARED_SVGS.DownloadBlue} alt="" /> Download
        </div>
      </div>
    </div>
  );
};
