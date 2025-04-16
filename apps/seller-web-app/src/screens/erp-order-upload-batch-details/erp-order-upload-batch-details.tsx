import React from 'react';
import { useErpOrderUploadBatchDetails } from './hooks/useErpOrderUploadBatchDetails';
import { SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import './erp-order-upload-batch-details.scss';
import { BulkImportStatus } from '@zonofi/seller-rtk-store';
import { ErpOrderUploadBatchTable } from './erp-order-upload-batch-table';
export const ErpOrderUploadBatchDetails: React.FC = () => {
  const {
    onClickBack,
    getTaskTag,
    onSetPageSize,
    onSetPageNo,
    pageNo,
    pageSize,
    columns,
    getColumnData,
    fetchRecordsAPIResponse,
    status,
    fileName,
    createBulkOrder,
    updateRecordAPIResponse,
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
            <div>{fileName}</div>
          </div>
          {getTaskTag(status as BulkImportStatus)}
        </div>
        <div className="erp-order-upload-navigation-header-right primary-font-semibold">
          <img src={SHARED_SVGS.DownloadBlue} alt="" /> Download
        </div>
      </div>
      <div className="erp-order-upload-details">
        {fetchRecordsAPIResponse.isLoading ? (
          <div style={{ flex: 1, display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <ErpOrderUploadBatchTable
            response={fetchRecordsAPIResponse}
            onSetPageNo={onSetPageNo}
            onSetPageSize={onSetPageSize}
            pageSize={pageSize}
            columns={columns}
            pageNo={pageNo}
            getColumnData={getColumnData}
            createBulkOrder={createBulkOrder}
            updateRecordAPIResponse={updateRecordAPIResponse}
            status={status}
          />
        )}
      </div>
    </div>
  );
};
