import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  ColumnMappingLayout,
  ERPCustomersPreview,
  ColumnMappingWarningModal,
} from '@zonofi/seller-erp-stack';
import { UploadFile, UploadOrder } from '@zonofi/seller-design-system';
import { useCustomersUpload } from './use-customers-upload';
import './customers-upload.scss';

export const CustomersUpload: React.FC = () => {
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
    updateColumnMappingAPIResponse,
    mappedValue,
    totalValue,
    percentage,
    onUpdateColumnMapping,
    showWarning,
    setShowWarning,
    rowNumber,
    onRowNumberChange,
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
            <UploadFile
              heading="Upload Customer Bulk file"
              onUpload={onFileUpload}
              isUploading={uploadFileResponse?.isLoading}
            />
          </div>
        ) : activeStep === 'Column Mapping' ? (
          <ColumnMappingLayout
            onSubmit={() => setShowWarning(true)}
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
            rowNumber={rowNumber}
            onRowNumberChange={onRowNumberChange}
          />
        ) : activeStep === 'Customers' ? (
          <ERPCustomersPreview erpBatchId={uploadFileResponse?.data?.id} />
        ) : isScreenLoading ? (
          <TableSkeleton columnCount={5} />
        ) : null}
      </div>
      {showWarning && (
        <ColumnMappingWarningModal
          open={showWarning}
          onClose={() => setShowWarning(false)}
          onSubmit={(isChecked) => onUpdateColumnMapping(isChecked)}
        />
      )}
    </div>
  );
};
