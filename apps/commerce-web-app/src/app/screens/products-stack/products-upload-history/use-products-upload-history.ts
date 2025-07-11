import { useEffect, useState } from 'react';
import './products-upload-history.scss';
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

export const useProductsUploadHistory = () => {
  const navigate = useNavigate();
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

  return {
    pagination,
    pageSize,
    pageNo,
    setPageNo,
    onClickBack,
    onSelectPage,
    getProductBulkUploads,
    getProductBulkUploadsAPIResponse,
  };
};
