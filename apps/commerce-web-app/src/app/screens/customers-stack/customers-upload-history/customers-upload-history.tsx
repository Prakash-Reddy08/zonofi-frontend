import React, { useEffect, useState } from 'react';
import './customers-upload-history.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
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
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { CustomersUploadHistoryList } from '@zonofi/commerce-customers-stack';
import { ZoButton } from '@zonofi/zo-components';

export const CustomersUploadHistory: React.FC = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const companyCode = useAppSelector(getWorkspace)?.code;

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [getCustomersBulkUploadAPI, getCustomersBulkUploadAPIResponse] =
    useLazyGetBulkImportsListQuery();

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onClickBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
  };

  const getCustomersBulkUploads = () => {
    getCustomersBulkUploadAPI({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
      body: {
        entity: BulkImportEntityType.CUSTOMER_MASTER,
        includeCustomerCount: true,
      },
    });
  };
  useEffect(() => {
    getCustomersBulkUploads();
  }, [pageNo, pageSize]);

  return (
    <div className="customers-upload-history">
      <div className="customers-upload-history-header">
        <CustomHeader
          left={['action', 'heading']}
          right={['other', 'pagination']}
          actionJsxElement={
            <img
              src={SHARED_SVGS.LeftArrow}
              className="customers-upload-history-back-icon"
              onClick={onClickBack}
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
                navigate(ALL_ROUTES.CUSTOMERS_UPLOAD.path);
              }}
              className="customers-upload-history-new-upload-btn"
              startIcon={<img src={SHARED_SVGS.FileUploadBlue} alt="" />}
            />,
            <ZoButton
              variant="secondary"
              label={'Refresh'}
              onClick={() => {
                getCustomersBulkUploads();
              }}
              className="customers-upload-history-new-upload-btn"
            />,
          ]}
          pagination={{
            startRecord:
              getCustomersBulkUploadAPIResponse?.data?.startRecord ?? 0,
            endRecord: getCustomersBulkUploadAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getCustomersBulkUploadAPIResponse?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              getCustomersBulkUploadAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
        />
      </div>
      <CustomersUploadHistoryList
        data={getCustomersBulkUploadAPIResponse?.data?.records}
        startRecord={getCustomersBulkUploadAPIResponse?.data?.startRecord}
        isLoading={
          getCustomersBulkUploadAPIResponse?.isLoading ||
          getCustomersBulkUploadAPIResponse?.isFetching
        }
      />
    </div>
  );
};
