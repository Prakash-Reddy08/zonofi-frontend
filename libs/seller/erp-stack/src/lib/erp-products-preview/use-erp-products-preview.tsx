import { getFormattedAmount } from '@zonofi/common';
import { MappingStatusTag } from '@zonofi/seller-components';
import {
  ColumnConfig,
  getPaginationKey,
  useAppSelector,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useERPProductsPreview = () => {
  const [params] = useSearchParams();
  const uploadBatchId = params.get('uploadBatchId');
  const pagination = useAppSelector(getPaginationKey);
  const [isProcessing, setIsProcessing] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [uploadBatchDetailsAPI, uploadBatchDetailsAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const onCompleteProcessing = () => {
    setIsProcessing(false);
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const erpProductColumnConfig: Record<any, ColumnConfig> = {
    sNo: { name: 'S.no' },
    update: { name: 'Update Data' },
    productName: { name: 'Product Name' },
    sku: { name: 'SKU' },
    sellingPrice: { name: 'Selling Price', alignment: 'flex-end' },
    mappingStatus: { name: 'Mapping Status' },
  };

  const columns = useReactTableCell(
    erpProductColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const getMappingBasedOnText = (key: string) => {
    const getKey = () => {
      switch (key) {
        case 'SKU':
          return 'Sku';
        case 'PRODUCT_NAME':
          return 'Product Name';
        case 'DOC_NUMBER':
          return 'Doc Number';
        default:
          return '';
      }
    };
    if (!key) {
      return <></>;
    }

    if (key === 'NEW') {
      return (
        <span
          style={{ color: '#414854' }}
          className="seller-font-size-small primary-font-italic"
        >
          We will add as new product
        </span>
      );
    }

    return (
      <span
        style={{ color: '#414854' }}
        className="seller-font-size-small primary-font-italic"
      >
        Mapping based on{' '}
        <span className="seller-font-size-small primary-font-italic">
          {getKey()}
        </span>
      </span>
    );
  };

  const getData = () => {
    return uploadBatchDetailsAPIResponse?.data?.records?.map((item, index) => {
      return {
        sNo: uploadBatchDetailsAPIResponse?.data?.startRecord ?? 0 + index,
        update: item?.name,
        productName: item?.name,
        sku: item?.parentSku,
        sellingPrice: getFormattedAmount(item?.productVariants_listPrice / 100),
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity="PRODUCT"
            subText={getMappingBasedOnText(
              item?.mapping_criteria?.criteria || ''
            )}
          />
        ),
      };
    });
  };

  useEffect(() => {
    if (uploadBatchId) {
      uploadBatchDetailsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: 'PRODUCT_MASTER',
          pageNo: pageNo,
          pageSize: pageSize,
        },
        body: {
          in: {},
        },
      });
    }
  }, [uploadBatchId, pageSize, pageNo]);

  return {
    isProcessing,
    uploadBatchId,
    onCompleteProcessing,
    uploadBatchDetailsAPIResponse,
    pageNo,
    setPageNo,
    setPageSize,
    pageSize,
    pagination,
    onSelectPage,
    columns,
    getData,
  };
};
