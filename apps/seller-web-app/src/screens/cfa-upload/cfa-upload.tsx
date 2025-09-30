import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  ColumnMappingLayout,
  ERPCustomersPreview,
  ColumnMappingWarningModal,
  ERPCfasPreview,
} from '@zonofi/seller-erp-stack';
import { UploadFile } from '@zonofi/seller-design-system';
import { useCfaUpload } from './use-cfa-upload';
import './cfa-upload.scss';

export const CFAUpload: React.FC = () => {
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
    setRowNumber,
    onRowNumberChange,
  } = useCfaUpload();

  return (
    <div className="upload-cfa-flow">
      <div className="upload-cfa-flow-navigator">
        <div
          className="upload-cfa-flow-navigator-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" /> Back
        </div>
        <div className="upload-cfa-flow-navigator-right">
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
      </div>
      <div className="upload-cfa-flow-content">
        {activeStep === 'Upload File' ? (
          <div className="upload-cfa-file">
            <UploadFile
              heading="Upload Cfa Bulk file"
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
            activeMaster={'Cfas'}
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
        ) : activeStep === 'Cfas' ? (
          <ERPCfasPreview erpBatchId={uploadFileResponse?.data?.id} />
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
