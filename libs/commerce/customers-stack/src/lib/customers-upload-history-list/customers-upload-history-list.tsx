import React from 'react';
import './customers-upload-history-list.scss';
import { BulkImport, ColumnConfig } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  TableSkeleton,
  useReactTableCell,
} from '@zonofi/shared';
import moment from 'moment';

export const CustomersUploadHistoryList: React.FC<{
  data: BulkImport[];
  startRecord: number;
  isLoading: boolean;
}> = ({ data, startRecord, isLoading }) => {
  const customersUploadConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S.no' },
    fileName: { name: 'File Name' },
    uploadedDate: { name: 'Uploaded Date' },
    noOfCustomers: { name: 'No of Customers' },
    processed: { name: 'Processed' },
    notProcessed: { name: 'Not Processed' },
    failed: { name: 'Failed' },
    status: { name: 'Status' },
  };

  const columns = useReactTableCell(
    customersUploadConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return data?.map((item, index) => {
      return {
        sNo: startRecord + index,
        fileName: item?.fileName,
        uploadedDate: moment(item?.createdAt).format('DD/MM/YYYY'),
        noOfCustomers: item?.totalRecords,
        processed: item?.processedRecords,
        notProcessed: item?.notProcessedRecords,
        failed: item?.failedRecords,
        status: item?.status,
      };
    });
  };

  return (
    <div className="customers-upload-history-list">
      {isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : data?.length === 0 ? (
        <></>
      ) : (
        <AllInclusiveTable columns={columns} data={getData() || []} />
      )}
    </div>
  );
};
