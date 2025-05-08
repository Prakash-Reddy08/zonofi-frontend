import React from 'react';
import {
  ScreenStepper,
  SHARED_SVGS,
  TableSkeleton,
  WarningModal,
} from '@zonofi/shared';
import { ColumnMapping, ERPProductsPreview } from '@zonofi/seller-erp-stack';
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
    onSubmit,
    updateColumnMappingAPIResponse,
    mappedValue,
    totalValue,
    percentage,
    onUpdateTempColumnMapping,
    showWarning,
    setShowWarning,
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
          <ColumnMapping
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
          />
        ) : activeStep === 'Products' ? (
          <ERPProductsPreview erpBatchId={uploadFileResponse?.data?.id} />
        ) : isScreenLoading ? (
          <TableSkeleton columnCount={5} />
        ) : null}
      </div>
      {showWarning && (
        <WarningModal
          open={showWarning}
          onClose={() => setShowWarning(false)}
          cancelButton={{
            text: 'Update Column Mapping',
            onPress: () => onSubmit(false),
          }}
          content={'Do you want to use column mapping only for this upload?'}
          heading="Warning"
          primaryButton={{
            text: 'Use only for this upload',
            onPress: onUpdateTempColumnMapping,
          }}
        />
      )}
    </div>
  );
};
