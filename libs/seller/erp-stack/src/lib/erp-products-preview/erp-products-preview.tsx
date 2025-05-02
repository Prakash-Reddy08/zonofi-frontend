import React, { useState } from 'react';
import { ERPLoading } from '../erp-loading/erp-loading';
import { useERPProductsPreview } from './use-erp-products-preview';
import { AllInclusiveTable } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';

interface ERPProductsPreviewProps {
  erpBatchId: string;
  isCreatingProducts: boolean;
}

export const ERPProductsPreview: React.FC<ERPProductsPreviewProps> = ({
  erpBatchId,
  isCreatingProducts,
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
  } = useERPProductsPreview();

  if (isProcessing) {
    return (
      <ERPLoading
        erpBatchId={erpBatchId}
        onCompleteProcessing={onCompleteProcessing}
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
      <AllInclusiveTable
        columns={columns}
        data={getData() || []}
        wrapperClassName="fixActionColumn"
        tableContainerStyles={{ flex: 1 }}
      />
      <div className="erp-order-list-container-footer">
        <ZoButton
          label={'Upload Products'}
          variant={'primary'}
          onClick={() => {}}
          disabled={isCreatingProducts}
          isLoading={isCreatingProducts}
        />
      </div>
    </div>
  );
};
