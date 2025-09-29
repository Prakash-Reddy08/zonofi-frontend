import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  ColumnMappingLayout,
  ColumnMappingWarningModal,
  ERPCfasPreview,
  ERPDivisionPreview,
} from '@zonofi/seller-erp-stack';
import { UploadFile } from '@zonofi/seller-design-system';
import { useDivisionUpload } from './use-divisions-upload';
import './divisions-upload.scss';

export const DivisionsUpload: React.FC = () => {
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
  } = useDivisionUpload();

  return (
    <div className="upload-division-flow">
      <div className="upload-division-flow-navigator">
        <div
          className="upload-division-flow-navigator-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" /> Back
        </div>
        <div className="upload-division-flow-navigator-right">
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
      </div>
      <div className="upload-division-flow-content">
        {activeStep === 'Upload File' ? (
          <div className="upload-division-file">
            <UploadFile
              heading="Upload Division Bulk file"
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
            activeMaster={'Divisions'}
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
        ) : activeStep === 'Division' ? (
          <ERPDivisionPreview erpBatchId={uploadFileResponse?.data?.id} />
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
