import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import './orders-upload.scss';
import {
  ColumnMappingLayout,
  ErpOrderCustomersList,
} from '@zonofi/seller-erp-stack';
import { UploadOrder } from '@zonofi/seller-design-system';
import { useOrdersUpload } from './use-orders-upload';

export const OrdersUpload = () => {
  const {
    activeStep,
    steps,
    onFileUpload,
    onClickBack,
    uploadFileResponse,
    columns,
    listData,
    onSelectValue,
    isScreenLoading,
    options,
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
    ordersColumn,
    getOrderListData,
    createBulkOrder,
    updateRecordAPIResponse,
    erpBatchDetailsAPIResponse,
    rowNumber,
    onRowNumberChange,
  } = useOrdersUpload();
  return (
    <div className="upload-order-flow">
      <div className="upload-order-flow-navigator">
        <div
          className="upload-order-flow-navigator-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" /> Back
        </div>
        <div className="upload-order-flow-navigator-right">
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
      </div>
      <div className="upload-order-flow-content">
        {activeStep === 'Upload File' ? (
          <div className="upload-order-file">
            <UploadOrder
              heading="Upload Order Bulk file"
              onUpload={onFileUpload}
              isUploading={uploadFileResponse?.isLoading}
            />
          </div>
        ) : activeStep === 'Column Mapping' ? (
          isScreenLoading ? (
            <TableSkeleton columnCount={5} />
          ) : (
            <ColumnMappingLayout
              onSubmit={onSubmit}
              columns={columns}
              listData={listData}
              onSelectValue={onSelectValue}
              activeMaster={'Order'}
              options={options}
              headerColumnData={headerColumnData}
              columnData={columnData}
              rowData={rowData}
              updatingMap={updateColumnMappingAPIResponse?.isLoading}
              mappedValue={mappedValue}
              totalValue={totalValue}
              percentage={percentage}
              rowNumber={rowNumber}
              onRowNumberChange={onRowNumberChange}
            />
          )
        ) : activeStep === 'Customer Product Mapping' ? (
          fetchRecordsAPIResponse?.isLoading ||
          erpBatchDetailsAPIResponse?.isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : (
            <ErpOrderCustomersList
              pageNo={pageNo}
              setPageNo={setPageNo}
              pageSize={pageSize}
              onSelectPage={setPageSize}
              columns={ordersColumn}
              fetchRecordsAPIResponse={fetchRecordsAPIResponse}
              getCustomersListData={getOrderListData}
              onClick={createBulkOrder}
              updateRecordAPIResponse={updateRecordAPIResponse}
            />
          )
        ) : null}
      </div>
    </div>
  );
};
