import React from 'react';
import { ScreenStepper, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  ColumnMappingLayout,
  ColumnMappingWarningModal,
  ERPProductsPreview,
} from '@zonofi/seller-erp-stack';
import { UploadOrder } from '@zonofi/seller-design-system';
import { useProductUpload } from './use-product-upload';
import './products-upload.scss';

export const ProductsUpload: React.FC = () => {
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
              heading="Upload Product Bulk file"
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
            activeMaster={'Products'}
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
        ) : activeStep === 'Products' ? (
          <ERPProductsPreview erpBatchId={uploadFileResponse?.data?.id} />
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
