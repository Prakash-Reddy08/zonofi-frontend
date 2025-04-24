import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { ColumnMapping, ErpOrderCustomersList } from '@zonofi/seller-erp-stack';
import { UploadOrder } from '@zonofi/seller-design-system';
import { useProductUpload } from './use-product-upload';
import './products-upload.scss';

export const ProductsUpload: React.FC = () => {
  const {
    activeStep,
    setActiveStep,
    setSteps,
    steps,
    onFileUpload,
    onClickBack,
    uploadFileResponse,
    columns,
    listData,
    setListData,
    onSelectValue,
    isScreenLoading,
    options,
    setOptions,
    headerColumnData,
    columnData,
    rowData,
    onSubmit,
    updateColumnMappingAPIResponse,
    mappedValue,
    totalValue,
    percentage,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    fetchRecordsAPIResponse,
    productsColumn,
    getProductListData,
    createBulkProduct,
    updateRecordAPIResponse,
    erpBatchDetailsAPIResponse,
  } = useProductUpload();

  return (
    <div className="upload-products-flow">
      <div className="upload-products-flow-navigator">
        <div
          className="upload-products-flow-navigator-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" /> Back
        </div>
        <div className="upload-products-flow-navigator-right">
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
      </div>
      <div className="upload-products-flow-content">
        {activeStep === 'Upload File' ? (
          <div className="upload-products-file">
            <UploadOrder
              onUpload={onFileUpload}
              isUploading={uploadFileResponse?.isLoading}
            />
          </div>
        ) : activeStep === 'Column Mapping' ? (
          isScreenLoading ? (
            <TableSkeleton columnCount={5} />
          ) : (
            <ColumnMapping
              onSubmit={onSubmit}
              columns={columns}
              listData={listData}
              onSelectValue={onSelectValue}
              activeMaster={'Products'}
              options={options}
              headerColumnData={headerColumnData}
              columnData={columnData}
              rowData={rowData}
              updatingMap={updateColumnMappingAPIResponse?.isLoading}
              mappedValue={mappedValue}
              totalValue={totalValue}
              percentage={percentage}
            />
          )
        ) : activeStep === 'Products Mapping' ? (
          fetchRecordsAPIResponse?.isLoading ||
          erpBatchDetailsAPIResponse?.isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : (
            <ErpOrderCustomersList
              pageNo={pageNo}
              setPageNo={setPageNo}
              pageSize={pageSize}
              onSelectPage={setPageSize}
              columns={productsColumn}
              fetchRecordsAPIResponse={fetchRecordsAPIResponse}
              getCustomersListData={getProductListData}
              onClick={createBulkProduct}
              updateRecordAPIResponse={updateRecordAPIResponse}
            />
          )
        ) : null}
      </div>
    </div>
  );
};
