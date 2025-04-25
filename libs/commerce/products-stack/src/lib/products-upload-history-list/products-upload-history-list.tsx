import React from 'react';
import './products-upload-history-list.scss';
import { BulkImport, ColumnConfig } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  TableSkeleton,
  useReactTableCell,
} from '@zonofi/shared';
import moment from 'moment';

export const ProductsUploadHistoryList: React.FC<{
  data: BulkImport[];
  startRecord: number;
  isLoading: boolean;
}> = ({ data, startRecord, isLoading }) => {
  const productsUploadConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S.no' },
    fileName: { name: 'File Name' },
    uploadedDate: { name: 'Uploaded Date' },
    noOfProducts: { name: 'No of Products' },
    processed: { name: 'Processed' },
    notProcessed: { name: 'Not Processed' },
    failed: { name: 'Failed' },
    status: { name: 'Status' },
  };

  const columns = useReactTableCell(
    productsUploadConfig,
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
        noOfProducts: item?.totalRecords,
        processed: item?.processedRecords,
        notProcessed: item?.notProcessedRecords,
        failed: item?.failedRecords,
        status: item?.status,
      };
    });
  };

  return (
    <div className="products-upload-history-list">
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
