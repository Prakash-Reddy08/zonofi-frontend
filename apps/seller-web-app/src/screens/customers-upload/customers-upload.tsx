import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { ColumnMapping, ErpOrderCustomersList } from '@zonofi/seller-erp-stack';
import { UploadOrder } from '@zonofi/seller-design-system';
import { useCustomersUpload } from './use-customers-upload';
import './customers-upload.scss';

export const CustomersUpload: React.FC = () => {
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
    createBulkProduct,
    updateRecordAPIResponse,
    erpBatchDetailsAPIResponse,
    customersColumn,
    getCustomerListData,
  } = useCustomersUpload();

  return (
    <div className="upload-customers-flow">
      <div className="upload-customers-flow-navigator">
        <div
          className="upload-customers-flow-navigator-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" /> Back
        </div>
        <div className="upload-customers-flow-navigator-right">
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
      </div>
      <div className="upload-customers-flow-content">
        {activeStep === 'Upload File' ? (
          <div className="upload-customers-file">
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
              activeMaster={'Customers'}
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
        ) : activeStep === 'Customers Mapping' ? (
          fetchRecordsAPIResponse?.isLoading ||
          erpBatchDetailsAPIResponse?.isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : (
            <ErpOrderCustomersList
              pageNo={pageNo}
              setPageNo={setPageNo}
              pageSize={pageSize}
              onSelectPage={setPageSize}
              columns={customersColumn}
              fetchRecordsAPIResponse={fetchRecordsAPIResponse}
              getCustomersListData={getCustomerListData}
              onClick={createBulkProduct}
              updateRecordAPIResponse={updateRecordAPIResponse}
            />
          )
        ) : null}
      </div>
    </div>
  );
};
