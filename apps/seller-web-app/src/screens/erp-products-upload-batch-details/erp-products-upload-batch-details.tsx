import React from 'react';
import { useErpProductsUploadBatchDetails } from './hooks/useErpProductsUploadBatchDetails';
import { getHistoryTaskTag, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import './erp-products-upload-batch-details.scss';
import { BulkImportStatus } from '@zonofi/seller-rtk-store';
import { ErpProductUploadBatchTable } from './erp-products-upload-batch-table';

export const ErpProductsUploadBatchDetails: React.FC = () => {
  const {
    onClickBack,
    onSetPageSize,
    onSetPageNo,
    pageNo,
    pageSize,
    columns,
    getColumnData,
    getProductsPreviewAPIResponse,
    status,
    fileName,
    uploadProducts,
    updateRecordAPIResponse,
    tabs,
    selectedTab,
    setSelectedTab,
    isBatchEditable,
  } = useErpProductsUploadBatchDetails();

  return (
    <div className="erp-product-upload-batch-details">
      <div className="erp-product-upload-navigation-header">
        <div
          className="erp-product-upload-navigation-header-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <div className="erp-product-details">
            <div>{fileName}</div>
          </div>
          {getHistoryTaskTag(status as BulkImportStatus)}
        </div>
        <div className="erp-product-upload-navigation-header-right primary-font-semibold">
          <img src={SHARED_SVGS.DownloadBlue} alt="" /> Download
        </div>
      </div>
      <div className="erp-product-upload-details">
        {getProductsPreviewAPIResponse.isFetching ? (
          <div style={{ flex: 1, display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <ErpProductUploadBatchTable
            response={getProductsPreviewAPIResponse}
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
