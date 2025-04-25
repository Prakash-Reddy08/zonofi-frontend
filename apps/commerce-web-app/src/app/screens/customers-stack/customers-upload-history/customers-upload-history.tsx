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
import { CFA_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { CustomersUploadHistoryList } from '@zonofi/commerce-customers-stack';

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

  useEffect(() => {
    getCustomersBulkUploadAPI({
      companyCode: companyCode,
      pageNo: pageNo,
      pageSize: pageSize,
      body: {
        entity: BulkImportEntityType.CUSTOMER_MASTER,
        includeCustomerCount: true,
      },
    });
  }, [pageNo, pageSize]);

  return (
    <div className="customers-upload-history">
      <div className="customers-upload-history-header">
        <CustomHeader
          left={['action', 'heading']}
          right={['pagination']}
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
