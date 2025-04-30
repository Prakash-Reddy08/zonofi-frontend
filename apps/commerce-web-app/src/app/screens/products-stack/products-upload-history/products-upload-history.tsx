import React, { useEffect, useState } from 'react';
import './products-upload-history.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ProductsUploadHistoryList } from '@zonofi/commerce-products-stack';
import {
  BulkImportEntityType,
  dispatch,
  getPaginationKey,
  getWorkspace,
  getWorkspaceId,
  updatePaginationKey,
  useAppSelector,
  useLazyGetBulkImportsListQuery,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { ZoButton } from '@zonofi/zo-components';

export const ProductsUploadHistory: React.FC = () => {
  const navigate = useNavigate();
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

  const onClickBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
  };
  const getProductBulkUploads = () => {
    getProductBulkUploadsAPI({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
      body: {
        entity: BulkImportEntityType.PRODUCT_MASTER,
        includeCustomerCount: true,
      },
    });
  };
  useEffect(() => {
    getProductBulkUploads();
  }, [pageNo, pageSize]);

  return (
    <div className="products-upload-history">
      <div className="products-upload-history-header">
        <CustomHeader
          left={['action', 'heading']}
          right={['other', 'pagination']}
          actionJsxElement={
            <img
              src={SHARED_SVGS.LeftArrow}
              className="products-upload-history-back-icon"
              onClick={onClickBack}
              alt=""
            />
          }
          heading={{
            text: 'Bulk Upload History',
            fontSize: 16,
          }}
          headingStyle={{
            fontSize: 16,
          }}
          extraJSXElements={[
            <ZoButton
              variant="secondary"
              label={'New Upload'}
              onClick={() => {
                navigate(ALL_ROUTES.PRODUCTS_UPLOAD.path);
              }}
              className="products-upload-history-new-upload-btn"
              startIcon={<img src={SHARED_SVGS.FileUploadBlue} alt="" />}
            />,
            <ZoButton
              variant="secondary"
              label={'Reload'}
              onClick={() => {
                getProductBulkUploads();
              }}
              className="products-upload-history-new-upload-btn"
            />,
          ]}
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
        startRecord={getProductBulkUploadsAPIResponse?.data?.startRecord}
        isLoading={
          getProductBulkUploadsAPIResponse?.isLoading ||
          getProductBulkUploadsAPIResponse?.isFetching
        }
      />
    </div>
  );
};
