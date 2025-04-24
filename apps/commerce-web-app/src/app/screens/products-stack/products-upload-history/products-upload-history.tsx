import React, { useEffect, useState } from 'react';
import './products-upload-history.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ProductsUploadHistoryList } from '@zonofi/commerce-products-stack';
import {
  BulkImportEntityType,
  ColumnConfig,
  dispatch,
  getPaginationKey,
  getWorkspace,
  getWorkspaceId,
  updatePaginationKey,
  useAppSelector,
  useLazyGetBulkImportsListQuery,
} from '@zonofi/seller-rtk-store';

export const ProductsUploadHistory: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const companyCode = useAppSelector(getWorkspace)?.code;

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [getProductBulkUploadsAPI, getProductBulkUploadsAPIResponse] =
    useLazyGetBulkImportsListQuery();

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  useEffect(() => {
    getProductBulkUploadsAPI({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
      body: {
        entity: BulkImportEntityType.PRODUCT_MASTER,
        includeCustomerCount: true,
      },
    });
  }, [pageNo, pageSize]);

  return (
    <div className="products-upload-history">
      <div className="products-upload-history-header">
        <CustomHeader
          left={['heading']}
          right={['pagination']}
          heading={{
            text: 'Bulk Upload History',
            fontSize: 16,
          }}
          headingStyle={{
            fontSize: 16,
          }}
          pagination={{
            startRecord:
              getProductBulkUploadsAPIResponse?.data?.startRecord ?? 0,
            endRecord: getProductBulkUploadsAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getProductBulkUploadsAPIResponse?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              getProductBulkUploadsAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
        />
      </div>
      <ProductsUploadHistoryList
        data={getProductBulkUploadsAPIResponse?.data?.records}
      />
    </div>
  );
};
