import React from 'react';
import './customers-upload-history-list.scss';
import {
  BulkImport,
  BulkImportStatus,
  ColumnConfig,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  AllInclusiveTable,
  getHistoryTaskTag,
  TableSkeleton,
  useReactTableCell,
} from '@zonofi/shared';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { isNull } from 'lodash';

export const CustomersUploadHistoryList: React.FC<{
  data: BulkImport[];
  startRecord: number;
  isLoading: boolean;
}> = ({ data, startRecord, isLoading }) => {
  const navigate = useNavigate();
  const customersUploadConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S.no' },
    fileName: { name: 'File Name', field: 'NavigateLink' },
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
      let isActive = true;
      if (
        (!isNull(item?.status) &&
          item?.status === BulkImportStatus.TRANSFORMED) ||
        item?.status === BulkImportStatus.EXTRACTED
      ) {
        isActive = false;
      }
      return {
        sNo: startRecord + index,
        fileName: {
          title: item?.fileName ? item?.fileName : '<Not Available>',
          isHyperLink: isActive,
          navigate: () => {
            if (!isActive) return;
            navigate(
              `${ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.path}?batchId=${item?.id}&fileName=${item?.fileName}&status=${item?.status}`
            );
          },
        },
        uploadedDate: moment(item?.createdAt).format('DD/MM/YYYY'),
        noOfCustomers: item?.totalRecords,
        processed: item?.processedRecords,
        notProcessed: item?.notProcessedRecords,
        failed: item?.failedRecords,
        status: getHistoryTaskTag(item?.status),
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
