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
import { ERPDataSyncCustomerConfig } from '../customers-upload-batch-details-table-config';
import { MasterEnum } from '../../ERPDataSyncPreview/model';
import { MappingStatusTag } from '@zonofi/seller-components';
import {
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { getTaskTag } from '@zonofi/shared';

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
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const tempConfig = useMemo(() => {
    const temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncCustomerConfig,
    };
    if (
      status !== BulkImportStatus.COMPLETED &&
      status !== BulkImportStatus.FAILED &&
      status !== BulkImportStatus.CONFIRMED &&
      status !== BulkImportStatus.PROCESSING
    ) {
      const { taskStatus, reason, ...rest } = temp;
      if (status === BulkImportStatus.ANALYSED) {
        rest['update'] = {
          ...temp.update,
          isVisible: true,
        };
      }
      return rest;
    }
    return temp;
  }, [status]);
  const columns = useReactTableCell(
    tempConfig,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    {
      handleCheckboxClick: () => {
        if (
          selectedRows.length ===
          getCustomersPreviewAPIResponse?.data?.records?.length
        ) {
          setSelectedRows([]);
        } else {
          setSelectedRows(
            getCustomersPreviewAPIResponse?.data?.records?.map(
              (x: any) => x?.id
            ) ?? []
          );
        }
      },
      checkboxIcon:
        selectedRows.length ===
        getCustomersPreviewAPIResponse?.data?.records?.length
          ? SHARED_SVGS.CheckBoxZonoBlue
          : SHARED_SVGS.CheckBoxDefault,
    }
  );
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
    const records = getCustomersPreviewAPIResponse?.data?.records?.filter(
      (item) => selectedRows.includes(item?.id)
    );
    const body = records?.map((item) => {
      return {
        id: item?.id,
        phone: item?.phone,
        distributorCode: item?.distributorCode,
        customerDetails_companyName: item?.customerDetails_companyName,
        mapping_status: item?.mapping_status,
        mapping_criteria: item?.mapping_criteria,
        mapping_selected: item?.mapping_selected,
        toBeProcessed: item?.toBeProcessed,
      };
    });
    updateRecordAPI({
      uploadBatchId: batchId,
      body,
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
  const onToggle = (id: string) => {
    if (!id) return;
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((row) => row !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };
  const getColumnData = useCallback(() => {
    return getCustomersPreviewAPIResponse?.data?.records?.map((item, index) => {
      return {
        update: (
          <img
            alt="checkbox"
            className="erp-sync-checkbox"
            src={
              selectedRows.includes(item?.id)
                ? SHARED_SVGS.CheckBoxZonoBlue
                : SHARED_SVGS.CheckBoxDefault
            }
            onClick={() => onToggle(item?.id)}
            style={{
              paddingLeft: '5px',
            }}
          />
        ),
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
  }, [getCustomersPreviewAPIResponse, selectedRows]);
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
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY);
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
