import { ErpCustomHeader } from '@zonofi/seller-design-system';
import { BulkImportStatus } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface ErpOrderUploadBatchTableProps {
  response: any;
  onSetPageNo: (pageSize: number) => void;
  pageNo: number;
  pageSize: number;
  onSetPageSize: (pageSize: number) => void;
  columns: any;
  getColumnData: () => any[];
  createBulkOrder: () => void;
  updateRecordAPIResponse: any;
  status: BulkImportStatus;
}
export const ErpOrderUploadBatchTable: React.FC<
  ErpOrderUploadBatchTableProps
> = ({
  response,
  onSetPageNo,
  pageNo,
  pageSize,
  onSetPageSize,
  columns,
  getColumnData,
  createBulkOrder,
  updateRecordAPIResponse,
  status,
}) => {
  return (
    <>
      <ErpCustomHeader
        heading={{
          text: 'Orders',
          styles: { marginLeft: '10px', fontSize: '14px' },
        }}
        left={['heading']}
        right={['pagination']}
        filter={{}}
        pagination={{
          startRecord: response?.data?.startRecord ?? 0,
          endRecord: response?.data?.endRecord ?? 0,
          totalRecords: response?.data?.totalRecords ?? 0,
          setPageNo: onSetPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
          pageSize: pageSize,
          setPageSize: onSetPageSize,
        }}
      />
      <AllInclusiveTable
        columns={columns}
        data={getColumnData() || []}
        tableContainerStyles={{
          flex: 1,
        }}
      />
      {status === BulkImportStatus.ANALYSED && (
        <div className="erp-order-list-container-footer">
          <ZoButton
            label={'Create Bulk Order'}
            variant={'primary'}
            onClick={createBulkOrder}
            disabled={updateRecordAPIResponse?.isLoading}
            isLoading={updateRecordAPIResponse?.isLoading}
          />
        </div>
      )}
    </>
  );
};
