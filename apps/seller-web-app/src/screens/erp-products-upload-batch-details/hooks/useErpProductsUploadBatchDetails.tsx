import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  BulkImportStatus,
  ColumnConfig,
  getWorkspace,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncProductConfig } from '../products-upload-batch-details-table-config';
import { MasterEnum } from '../../ERPDataSyncPreview/model';
import { MappingStatusTag } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import { getTaskTag } from '../../ERPDataSyncPreview/hooks/getTaskStatus';

export const useErpProductsUploadBatchDetails = () => {
  const { theme } = useContext(ThemeContext);
  const tabs = [
    { tabName: 'All', tabIcon: '' },
    { tabName: `Processing`, tabIcon: '' },
    { tabName: 'Failed', tabIcon: '' },
  ];
  const navigate = useNavigate();
  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;
  const [getUploadedFileData] = useLazyGetuploadedFileDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [params] = useSearchParams();
  const batchId = params.get('batchId');
  const status = params.get('status') as BulkImportStatus;
  const fileName = params.get('fileName');

  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [getProductsPreviewAPI, getProductsPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const tempConfig = useMemo(() => {
    const temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncProductConfig,
    };
    if (
      status !== BulkImportStatus.COMPLETED &&
      status !== BulkImportStatus.FAILED &&
      status !== BulkImportStatus.CONFIRMED &&
      status !== BulkImportStatus.PROCESSING
    ) {
      const { taskStatus, reason, ...rest } = temp;
      return rest;
    }
    return temp;
  }, [status]);
  const columns = useReactTableCell(tempConfig);
  const onSetPageNo = (pageNumber: number) => {
    setPageNo(pageNumber);
  };
  const onSetPageSize = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const onClickBack = () => {
    navigate(-1);
  };
  const onDownload = () => {
    getUploadedFileData({
      uploadBatchId: batchId,
      companyCode,
    });
  };

  const uploadProducts = () => {
    updateRecordAPI({
      uploadBatchId: batchId,
      body: [],
      params: {
        isConfirmed: true,
      },
    });
  };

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
          style={{
            color: '#414854',
            fontSize: 12,
            ...theme.fontConfig.italic,
          }}
        >
          We will add as new product
        </span>
      );
    }

    return (
      <span
        style={{
          color: '#414854',
          fontSize: 12,
          ...theme.fontConfig.italic,
        }}
      >
        Mapping based on{' '}
        <span style={theme.fontConfig.semiBoldItalic}>{getKey()}</span>
      </span>
    );
  };

  const getColumnData = useCallback(() => {
    return getProductsPreviewAPIResponse?.data?.records?.map((item, index) => {
      return {
        sNo: getProductsPreviewAPIResponse?.data?.startRecord + index,
        productName: item.name || '-',
        sku: item?.parentSku,
        description: item?.description || '-',
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity="PRODUCT"
            subText={getMappingBasedOnText(item?.mapping_criteria?.criteria)}
          />
        ),
        reason: (
          <div
            style={{ maxWidth: 200, fontSize: 12, ...theme.fontConfig.regular }}
          >
            {item?.mdmerror?.message ?? '-'}
          </div>
        ),
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
      };
    });
  }, [getProductsPreviewAPIResponse]);
  useEffect(() => {
    if (batchId) {
      getProductsPreviewAPI({
        uploadBatchId: batchId,
        params: {
          entity: MasterEnum.PRODUCT_MASTER,
          pageNo,
          pageSize: pageSize,
          ...(selectedTab === 0
            ? {}
            : { uploadStatus: selectedTab === 1 ? 'PROCESSING' : 'FAILED' }),
        },
      });
    }
  }, [pageNo, batchId, pageSize, selectedTab]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
    }
  }, [updateRecordAPIResponse]);

  return {
    onClickBack,
    getTaskTag,
    pageNo,
    pageSize,
    onSetPageNo,
    onSetPageSize,
    columns,
    getColumnData,
    getProductsPreviewAPIResponse,
    status,
    fileName,
    onDownload,
    uploadProducts,
    updateRecordAPIResponse,
    tabs,
    selectedTab,
    setSelectedTab,
  };
};
