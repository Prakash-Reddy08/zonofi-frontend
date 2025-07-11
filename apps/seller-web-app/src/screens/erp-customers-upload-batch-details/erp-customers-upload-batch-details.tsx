import React from 'react';
import { useErpCustomersUploadBatchDetails } from './hooks/useErpCustomersUploadBatchDetails';
import { getHistoryTaskTag, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import './erp-customers-upload-batch-details.scss';
import { BulkImportStatus } from '@zonofi/seller-rtk-store';
import { ErpCustomersUploadBatchTable } from './erp-customers-upload-batch-table';
export const ErpCustomersUploadBatchDetails: React.FC = () => {
  const {
    onClickBack,
    onSetPageSize,
    onSetPageNo,
    pageNo,
    pageSize,
    columns,
    getColumnData,
    getCustomersPreviewAPIResponse,
    status,
    fileName,
    uploadProducts,
    updateRecordAPIResponse,
    tabs,
    selectedTab,
    setSelectedTab,
    isBatchEditable,
  } = useErpCustomersUploadBatchDetails();
  return (
    <div className="erp-customer-upload-batch-details">
      <div className="erp-customer-upload-navigation-header">
        <div
          className="erp-customer-upload-navigation-header-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <div className="erp-customer-details">
            <div>{fileName}</div>
          </div>
          {getHistoryTaskTag(status as BulkImportStatus)}
        </div>
        <div className="erp-customer-upload-navigation-header-right primary-font-semibold">
          <img src={SHARED_SVGS.DownloadBlue} alt="" /> Download
        </div>
      </div>
      <div className="erp-customer-upload-details">
        {getCustomersPreviewAPIResponse.isFetching ? (
          <div style={{ flex: 1, display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <ErpCustomersUploadBatchTable
            response={getCustomersPreviewAPIResponse}
            onSetPageNo={onSetPageNo}
            onSetPageSize={onSetPageSize}
            pageSize={pageSize}
            columns={columns}
            pageNo={pageNo}
            getColumnData={getColumnData}
            uploadProducts={uploadProducts}
            updateRecordAPIResponse={updateRecordAPIResponse}
            status={status}
            selectedTab={selectedTab}
            tabs={tabs}
            setSelectedTab={setSelectedTab}
            isBatchEditable={isBatchEditable}
          />
        )}
      </div>
    </div>
  );
};
