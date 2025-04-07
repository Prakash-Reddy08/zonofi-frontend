import { AllInclusiveTable, CustomHeader } from '@zonofi/shared';
import React from 'react';

interface ErpOrderUploadBatchTableProps {
  response: any;
  onSetPageNo: (pageSize: number) => void;
  pageNo: number;
  pageSize: number;
  onSetPageSize: (pageSize: number) => void;
  columns: any;
  getColumnData: () => any[];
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
}) => {
  return (
    <>
      <CustomHeader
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
          height: '86vh',
        }}
      />
    </>
  );
};
