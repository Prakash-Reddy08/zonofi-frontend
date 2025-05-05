import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  BulkImportDataRecord,
  BulkImportStatus,
  ColumnConfig,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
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
  const appliedFilters = useAppSelector(getAppliedFilters);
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
  const [editedRecords, setEditedRecords] = useState<BulkImportDataRecord[]>(
    []
  );

  const [getProductsPreviewAPI, getProductsPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const isBatchEditable = useMemo(() => {
    if (
      getProductsPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getProductsPreviewAPIResponse]);

  const isAllChecked = useMemo(() => {
    let res = true;
    if (getProductsPreviewAPIResponse?.data?.records) {
      for (
        let i = 0;
        i < getProductsPreviewAPIResponse?.data?.records?.length;
        i++
      ) {
        const element = getProductsPreviewAPIResponse?.data?.records?.[i];
        let isEdited = editedRecords?.find((i) => i?.id === element?.id);
        if (isEdited) {
          if (!isEdited?.toBeProcessed) {
            res = false;
            break;
          }
        } else if (!element?.toBeProcessed) {
          res = false;
          break;
        }
      }
    }
    return res;
  }, [getProductsPreviewAPIResponse, editedRecords]);

  const selectAll = () => {
    console.log('called selectAll');
    let temp = getProductsPreviewAPIResponse?.data?.records?.map((i) => {
      return {
        ...i,
        toBeProcessed: true,
      };
    });

    let tempEditedRecords = [...editedRecords];
    if (temp) {
      for (let i = 0; i < temp?.length; i++) {
        const element = temp?.[i];

        const originalRecord =
          getProductsPreviewAPIResponse?.data?.records?.filter(
            (i) => i?.id === element?.id
          )?.[0];

        let isEdited = originalRecord?.toBeProcessed !== element?.toBeProcessed;

        if (isEdited) {
          tempEditedRecords.push(element);
        } else {
          tempEditedRecords = tempEditedRecords?.filter(
            (i) => i?.id !== element?.id
          );
        }
      }
    }

    setEditedRecords(tempEditedRecords);
  };

  const unselectAll = () => {
    console.log('called unselectAll');
    let temp = getProductsPreviewAPIResponse?.data?.records?.map((i) => {
      return {
        ...i,
        toBeProcessed: false,
      };
    });

    let tempEditedRecords = [...editedRecords];
    if (temp) {
      for (let i = 0; i < temp?.length; i++) {
        const element = temp?.[i];

        const originalRecord =
          getProductsPreviewAPIResponse?.data?.records?.filter(
            (i) => i?.id === element?.id
          )?.[0];

        let isEdited = originalRecord?.toBeProcessed !== element?.toBeProcessed;

        if (isEdited) {
          tempEditedRecords.push(element);
        } else {
          tempEditedRecords = tempEditedRecords?.filter(
            (i) => i?.id !== element?.id
          );
        }
      }
    }

    setEditedRecords(tempEditedRecords);
  };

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
      if (isBatchEditable) {
        rest['update'] = {
          ...temp.update,
          isVisible: true,
          headerExtra: {
            type: 'checkbox',
            onClick: isAllChecked ? unselectAll : selectAll,
          },
        };
        rest['mappingStatus'] = {
          ...temp.mappingStatus,
          isVisible: true,
        };
      }
      return rest;
    }
    return temp;
  }, [
    status,
    isAllChecked,
    editedRecords,
    getProductsPreviewAPIResponse,
    isBatchEditable,
  ]);

  const columns = useReactTableCell(
    tempConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    undefined,
    isAllChecked ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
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
    dispatch(clearAppliedFilter());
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
      body:
        editedRecords?.map((item) => {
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
        }) || [],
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

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    const originalRecord = getProductsPreviewAPIResponse?.data?.records?.filter(
      (i) => i?.id === temp?.id
    )?.[0];
    const isEdited = originalRecord?.toBeProcessed !== temp?.toBeProcessed;

    let eRecords = [...editedRecords];
    if (isEdited) {
      eRecords?.push(temp);
      setEditedRecords(eRecords);
    } else {
      setEditedRecords(eRecords?.filter((i) => i?.id !== temp?.id));
    }
  };

  const renderCheckbox = (item: BulkImportDataRecord, disabled: boolean) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          item?.toBeProcessed
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={() => toggleSelection(item)}
        style={{
          padding: '0px 32px',
        }}
      />
    );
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
        let isEdited = editedRecords?.find((i) => i?.id === item?.id);

        if (isEdited) {
          item = isEdited;
        }

        return {
          update: renderCheckbox(item, false),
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
          divisionCode:
            item?.divisionCFACodes?.map(() => item?.divisionCode)?.join(',') ||
            '',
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
          cfa:
            item?.divisionCFACodes?.map((i) => item?.cfaCode)?.join(',') || '',
          taskStatus: item?.upload_status
            ? getHistoryTaskTag(item?.upload_status)
            : '',
        };
      }
    );
  }, [getProductsPreviewAPIResponse, editedRecords]);

  useEffect(() => {
    if (batchId) {
      const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      const selectedFilter = taskStatus.find((item) => item?.selected);
      getProductsPreviewAPI({
        uploadBatchId: batchId,
        params: {
          entity: MasterEnum.PRODUCT_MASTER,
          pageNo,
          pageSize,
          ...(selectedTab === 0
            ? {
                ...(selectedFilter
                  ? { uploadStatus: selectedFilter.value }
                  : {}),
              }
            : { uploadStatus: selectedTab === 1 ? 'PROCESSING' : 'FAILED' }),
        },
      });
    }
  }, [pageNo, batchId, pageSize, selectedTab, appliedFilters]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_UPLOAD_HISTORY);
    }
  }, [updateRecordAPIResponse]);

  console.log('editedRecords: ', editedRecords);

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
    isBatchEditable,
  };
};
