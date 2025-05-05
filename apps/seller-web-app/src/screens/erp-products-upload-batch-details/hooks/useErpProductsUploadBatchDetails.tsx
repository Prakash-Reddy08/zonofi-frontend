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
  getHistoryTaskTag,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { getTaskTag } from '../../ERPDataSyncPreview/hooks/getTaskStatus';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { isArray, isString } from 'lodash';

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
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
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
      const { reason, ...rest } = temp;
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

  const defaultItemsToBeProcessedIds = useMemo(() => {
    return (
      getProductsPreviewAPIResponse?.data?.records
        ?.filter((item) => item?.toBeProcessed)
        ?.map((item) => item?.id) ?? []
    );
  }, [getProductsPreviewAPIResponse?.data?.records]);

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
          selectedRowIds.length ===
          getProductsPreviewAPIResponse?.data?.records?.length
        ) {
          setSelectedRowIds([]);
        } else {
          setSelectedRowIds(
            getProductsPreviewAPIResponse?.data?.records?.map(
              (x: any) => x?.id
            ) ?? []
          );
        }
      },
      checkboxIcon:
        selectedRowIds.length ===
        getProductsPreviewAPIResponse?.data?.records?.length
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
    const records = getProductsPreviewAPIResponse?.data?.records?.filter(
      (item) => selectedRowIds.includes(item?.id)
    );
    const body = records
      ?.filter((item) => !defaultItemsToBeProcessedIds.includes(item?.id))
      ?.map((item) => {
        return {
          id: item?.id,
          phone: item?.phone,
          distributorCode: item?.distributorCode,
          customerDetails_companyName: item?.customerDetails_companyName,
          mapping_status: item?.mapping_status,
          mapping_criteria: item?.mapping_criteria,
          mapping_selected: item?.mapping_selected,
          toBeProcessed: true,
        };
      });
    defaultItemsToBeProcessedIds.forEach((id) => {
      if (!selectedRowIds.includes(id)) {
        const item = getProductsPreviewAPIResponse?.data?.records?.find(
          (i) => i?.id === id
        );
        if (item) {
          body.push({
            id: item?.id,
            phone: item?.phone,
            distributorCode: item?.distributorCode,
            customerDetails_companyName: item?.customerDetails_companyName,
            mapping_status: item?.mapping_status,
            mapping_criteria: item?.mapping_criteria,
            mapping_selected: item?.mapping_selected,
            toBeProcessed: false,
          });
        }
      }
    });
    updateRecordAPI({
      uploadBatchId: batchId,
      body: body,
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
    if (selectedRowIds.includes(id)) {
      setSelectedRowIds(selectedRowIds.filter((row) => row !== id));
    } else {
      setSelectedRowIds([...selectedRowIds, id]);
    }
  };
  const getColumnData = useCallback(() => {
    return getProductsPreviewAPIResponse?.data?.records?.map(
      (item: any, index) => {
        let divisionCode = '-';
        let cfaCodes = '-';
        try {
          if (item?.divisionCFACodes) {
            const parsed = Array.isArray(item?.divisionCFACodes)
              ? item?.divisionCFACodes
              : JSON.parse(item?.divisionCFACodes);
            if (Array.isArray(parsed)) {
              divisionCode = parsed?.map(() => item?.divisionCode)?.join(',');
              cfaCodes = parsed?.map(() => item?.cfaCode)?.join(',');
            }
          }
        } catch (error) {
          console.log(error);
        }
        return {
          update: (
            <img
              alt="checkbox"
              className="erp-sync-checkbox"
              src={
                selectedRowIds.includes(item?.id)
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.CheckBoxDefault
              }
              onClick={() => onToggle(item?.id)}
              style={{
                paddingLeft: '5px',
              }}
            />
          ),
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
              style={{
                maxWidth: 200,
                fontSize: 12,
                ...theme.fontConfig.regular,
              }}
            >
              {item?.mdmerror?.message ?? '-'}
            </div>
          ),
          skuCode: item?.sku ?? '',
          upcCode: item?.upcCode ?? '',
          hsnCode: item?.hsnCode ?? '',
          headDivisionCode: '',
          divisionCode: divisionCode || '',
          manufacturingDate: item?.manufacturingDate
            ? moment(item?.manufacturingDate).format('DD-MM-YYYY')
            : '',
          expiryDate: item?.expiryDate
            ? moment(item?.expiryDate).format('DD-MM-YYYY')
            : '',
          expiryBeforeAfter: item?.bestBeforeOrAfter ?? '',
          expiryPeriod: item?.bestAfter ?? '',
          buyerPrice: (item?.listPrice || 0) / 100 || '',
          sellerPrice: (item?.PTR || 0) / 100 || '',
          mrp: (item?.MRP || 0) / 100 || '',
          taxCategory: item?.taxCategoryCode ?? '',
          minOrderQuantity: item?.minOrderQty ?? '',
          maxOrderQuantity: item?.maxOrderQty ?? '',
          baseUnitOfMeasurement: item?.baseUom ?? '',
          quantity: item?.quantity ?? '',
          packSize: item?.packSize ?? '',
          quantityMultiplier: item?.qtyMultiplier ?? '',
          currentStock: item?.stock ?? '',
          cfaInventory: '',
          sales: item?.sales ?? '',
          inventoryDays: '',
          sortOrder: item?.sortOrder ?? '',
          shelfLife: item?.minRemShelfLife ?? '',
          conditions: item?.condition ?? '',
          warrantyInformation: item?.warrentyInformation ?? '',
          grossWeight: item?.grossWeight ?? '',
          netWeight: item?.grossWeight ?? '',
          volume: item?.volume ?? '',
          cfa: cfaCodes || '',
          taskStatus: item?.upload_status
            ? getHistoryTaskTag(item?.upload_status)
            : '',
        };
      }
    );
  }, [getProductsPreviewAPIResponse, selectedRowIds]);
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
    if (defaultItemsToBeProcessedIds.length) {
      setSelectedRowIds((prev) =>
        Array.from(new Set([...defaultItemsToBeProcessedIds, ...prev]))
      );
    }
  }, [defaultItemsToBeProcessedIds]);
  console.log(defaultItemsToBeProcessedIds, selectedRowIds, 'selectedRowIds');
  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_UPLOAD_HISTORY);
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
