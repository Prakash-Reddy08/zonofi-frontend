import React from 'react';
import './products-upload-history.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ProductsUploadHistoryList } from '@zonofi/commerce-products-stack';
import {
  ALL_ROUTES,
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useProductsUploadHistory } from './use-products-upload-history';
import { useNavigate } from 'react-router-dom';

export const ProductsUploadHistory: React.FC = () => {
  const navigate = useNavigate();
  const {
    pagination,
    pageSize,
    pageNo,
    setPageNo,
    onClickBack,
    onSelectPage,
    getProductBulkUploads,
    getProductBulkUploadsAPIResponse,
  } = useProductsUploadHistory();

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
      {getProductBulkUploadsAPIResponse?.data?.totalRecords || 0 > 0 ? (
        <ProductsUploadHistoryList
          data={getProductBulkUploadsAPIResponse?.data?.records}
          startRecord={getProductBulkUploadsAPIResponse?.data?.startRecord}
          isLoading={
            getProductBulkUploadsAPIResponse?.isLoading ||
            getProductBulkUploadsAPIResponse?.isFetching
          }
        />
      ) : (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoBulkUploads}
          heading={'No Bulk Uploads Yet'}
          text="You haven’t uploaded any bulk files yet. Once completed, all uploaded records like products will be listed here for reference."
          textContainerStyles={{
            width: '335px',
          }}
          button={
            <ZoButton
              onClick={() => {
                navigate(ALL_ROUTES.PRODUCTS_UPLOAD.path);
              }}
              label={'New Upload'}
              startIcon={
                <CustomSvg
                  width={20}
                  height={20}
                  svg={SHARED_SVGS.FileUploadComponent}
                  colors={{
                    fill: '#ffffff',
                  }}
                />
              }
              style={{
                width: '140px',
              }}
            />
          }
        />
      )}
    </div>
  );
};
