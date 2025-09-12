import React from 'react';
import { ERPLoading } from '../erp-loading/erp-loading';
import { useERPBeatPreview } from './use-erp-beat-preview';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import './erp-beat-preview.scss';
interface ERPBeatPreviewProps {
  erpBatchId: string;
}

export const ERPBeatPreview: React.FC<ERPBeatPreviewProps> = ({
  erpBatchId,
}) => {
  const {
    isProcessing,
    onCompleteProcessing,
    uploadBatchDetailsAPIResponse,
    uploadBatchId,
    pagination,
    pageNo,
    setPageNo,
    setPageSize,
    pageSize,
    onSelectPage,
    columns,
    columnData,
    rowIndexToRowSpanCount,
    rowToColIndexToRender,
    onClickUpdateUploadBatch,
    updateUploadBatchAPIResponse,
  } = useERPBeatPreview();

  if (isProcessing) {
    return (
      <ERPLoading
        erpBatchId={erpBatchId}
        uploadBatchId={uploadBatchId || ''}
        onCompleteProcessing={onCompleteProcessing}
        master="Beat Plan"
      />
    );
  }

  return (
    <div className="erp-order-list-container">
      <CustomHeader
        left={[]}
        right={['pagination']}
        pagination={{
          startRecord: uploadBatchDetailsAPIResponse?.data?.startRecord ?? 0,
          endRecord: uploadBatchDetailsAPIResponse?.data?.endRecord ?? 0,
          totalRecords: uploadBatchDetailsAPIResponse?.data?.totalRecords ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            uploadBatchDetailsAPIResponse?.data?.totalRecords ?? 0 / pageSize
          ),
          setPageSize: onSelectPage,
          pageSize: pageSize,
        }}
      />
      {uploadBatchDetailsAPIResponse?.isFetching ||
      uploadBatchDetailsAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : uploadBatchDetailsAPIResponse?.isSuccess ? (
        <>
          {uploadBatchDetailsAPIResponse?.data?.records?.length !== 0 ? (
            <>
              <AllInclusiveTable
                columns={columns}
                data={columnData || []}
                wrapperClassName="fixActionColumn erp-preview-table"
                tableContainerStyles={{ flex: 1 }}
                columnIndicesAllowedToBeSpanned={[1, 2, 3]}
                rowIndexToRowSpanCount={rowIndexToRowSpanCount}
                rowToColIndexToRender={rowToColIndexToRender}
                cellStyles={{
                  verticalAlign: 'top',
                  paddingTop: '12px',
                  borderRight: '1px solid #F0F0F0',
                  borderBottom: '1px solid #F0F0F0',
                }}
              />
              <div className="erp-order-list-container-footer">
                <ZoButton
                  label={'Upload Beat Plan'}
                  variant={'primary'}
                  onClick={onClickUpdateUploadBatch}
                  disabled={updateUploadBatchAPIResponse?.isLoading}
                  isLoading={updateUploadBatchAPIResponse?.isLoading}
                />
              </div>
            </>
          ) : (
            <div className="erp-error-screen">
              <span className="seller-font-size-regular primary-font-regular">
                No records found
              </span>
            </div>
          )}
        </>
      ) : uploadBatchDetailsAPIResponse?.isError ? (
        <div className="erp-error-screen">
          <span className="seller-font-size-regular primary-font-regular">
            Something went wrong!
          </span>
        </div>
      ) : null}
    </div>
  );
};
