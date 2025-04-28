import React from 'react';
import './products-upload-history-list.scss';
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
import { isNull } from 'lodash';
import { useNavigate } from 'react-router-dom';

export const ProductsUploadHistoryList: React.FC<{
  data: BulkImport[];
  startRecord: number;
  isLoading: boolean;
}> = ({ data, startRecord, isLoading }) => {
  const navigate = useNavigate();
  const productsUploadConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S.no' },
    fileName: { name: 'File Name', field: 'NavigateLink' },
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
              `${ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.path}?batchId=${item?.id}&fileName=${item?.fileName}&status=${item?.status}`
            );
          },
        },
        uploadedDate: moment(item?.createdAt).format('DD/MM/YYYY'),
        noOfProducts: item?.totalRecords,
        processed: item?.processedRecords,
        notProcessed: item?.notProcessedRecords,
        failed: item?.failedRecords,
        status: getHistoryTaskTag(item?.status),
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
