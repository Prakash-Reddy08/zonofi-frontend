import React from 'react';
import './products-upload-history-list.scss';
import { BulkImport, ColumnConfig } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, useReactTableCell } from '@zonofi/shared';

export const ProductsUploadHistoryList: React.FC<{ data: BulkImport[] }> = ({
  data,
}) => {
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

  return (
    <div>
      <AllInclusiveTable columns={columns} data={[]} />
    </div>
  );
};
