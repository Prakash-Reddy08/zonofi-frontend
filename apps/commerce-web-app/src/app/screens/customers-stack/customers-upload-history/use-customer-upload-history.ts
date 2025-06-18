import { useEffect, useState } from 'react';
import './customers-upload-history.scss';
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
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export const useCustomerUploadHistory = () => {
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
    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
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

  return {
    pagination,
    pageSize,
    pageNo,
    setPageNo,
    onClickBack,
    onSelectPage,
    getCustomersBulkUploads,
    getCustomersBulkUploadAPIResponse,
  };
};
