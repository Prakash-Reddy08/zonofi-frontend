import React from 'react';
import { useErpOrderUploadBatchDetails } from './hooks/useErpOrderUploadBatchDetails';
import { SHARED_SVGS } from '@zonofi/shared';
import './erp-order-upload-batch-details.scss';
import { ListErpUploadsStatus } from '@zonofi/seller-rtk-store';
import { ErpOrderUploadBatchTable } from './erp-order-upload-batch-table';
export const ErpOrderUploadBatchDetails: React.FC = () => {
  const {
    onClickBack,
    getStatusTag,
    onSetPageSize,
    onSetPageNo,
    pageNo,
    pageSize,
    columns,
    getColumnData,
  } = useErpOrderUploadBatchDetails();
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
          {getStatusTag(ListErpUploadsStatus.COMPLETED)}
        </div>
        <div className="erp-order-upload-navigation-header-right primary-font-semibold">
          <img src={SHARED_SVGS.DownloadBlue} alt="" /> Download
        </div>
      </div>
      <div className="erp-order-upload-details">
        <ErpOrderUploadBatchTable
          response={{ data: { startRecord: 0, endRecord: 0, totalRecords: 0 } }}
          onSetPageNo={onSetPageNo}
          onSetPageSize={onSetPageSize}
          pageSize={pageSize}
          columns={columns}
          pageNo={pageNo}
          getColumnData={getColumnData}
        />
      </div>
    </div>
  );
};
