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
import { ERPDataSyncProductConfig } from '../customers-upload-batch-details-table-config';
import { MasterEnum } from '../../ERPDataSyncPreview/model';
import { MappingStatusTag, TextPair } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import { getTaskTag } from '../../ERPDataSyncPreview/hooks/getTaskStatus';

export const useErpCustomersUploadBatchDetails = () => {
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
  const [getCustomersPreviewAPI, getCustomersPreviewAPIResponse] =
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
    return getCustomersPreviewAPIResponse?.data?.records?.map((item, index) => {
      return {
        sNo: getCustomersPreviewAPIResponse?.data?.startRecord + index,
        firmName: item?.customerDetails_companyName,
        customerId:
          item?.distributorCode || item.customerDetails_distributorCode,
        phone: item?.phone
          ? '+91 ' + item?.phone?.slice(3, item?.phone?.length)
          : 'N/A',
        name: item?.customerDetails_name || 'N/A',
        gst: item?.customerDetails_gstin || 'N/A',
        priceList: item?.priceListCode || '-',
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity="CUSTOMER"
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
  }, [getCustomersPreviewAPIResponse]);
  useEffect(() => {
    if (batchId) {
      getCustomersPreviewAPI({
        uploadBatchId: batchId,
        params: {
          entity: MasterEnum.CUSTOMER_MASTER,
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
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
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
    getCustomersPreviewAPIResponse,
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
