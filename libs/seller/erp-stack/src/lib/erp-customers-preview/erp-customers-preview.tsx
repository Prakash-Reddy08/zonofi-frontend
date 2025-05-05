import React from 'react';
import { ERPLoading } from '../erp-loading/erp-loading';
import { useERPCustomersPreview } from './use-erp-customers-preview';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';

interface ERPCustomersPreviewProps {
  erpBatchId: string;
}

export const ERPCustomersPreview: React.FC<ERPCustomersPreviewProps> = ({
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
    getData,
    onClickUpdateUploadBatch,
    updateUploadBatchAPIResponse,
  } = useERPCustomersPreview();

  if (isProcessing) {
    return (
      <ERPLoading
        erpBatchId={erpBatchId}
        uploadBatchId={uploadBatchId || ''}
        onCompleteProcessing={onCompleteProcessing}
        master="Customer"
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
                data={getData() || []}
                wrapperClassName="fixActionColumn"
                tableContainerStyles={{ flex: 1 }}
              />
              <div className="erp-order-list-container-footer">
                <ZoButton
                  label={'Upload Customers'}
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
