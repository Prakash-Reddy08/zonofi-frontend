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
  MasterEnum,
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
import { ERPDataSyncCustomerConfig } from '../customers-upload-batch-details-table-config';
import {
  getHistoryTaskTag,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { getTaskTag } from '@zonofi/shared';
import { MappingStatusTag } from '@zonofi/seller-erp-stack';

export const useErpCustomersUploadBatchDetails = () => {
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
  const [getCustomersPreviewAPI, getCustomersPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [editedRecords, setEditedRecords] = useState<BulkImportDataRecord[]>(
    []
  );

  const isBatchEditable = useMemo(() => {
    if (
      getCustomersPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getCustomersPreviewAPIResponse]);

  const isAllChecked = useMemo(() => {
    let res = true;
    if (getCustomersPreviewAPIResponse?.data?.records) {
      for (
        let i = 0;
        i < getCustomersPreviewAPIResponse?.data?.records?.length;
        i++
      ) {
        const element = getCustomersPreviewAPIResponse?.data?.records?.[i];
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
  }, [getCustomersPreviewAPIResponse, editedRecords]);

  const selectAll = () => {
    console.log('called selectAll');
    let temp = getCustomersPreviewAPIResponse?.data?.records?.map((i) => {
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
          getCustomersPreviewAPIResponse?.data?.records?.filter(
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
    let temp = getCustomersPreviewAPIResponse?.data?.records?.map((i) => {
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
          getCustomersPreviewAPIResponse?.data?.records?.filter(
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
      ...ERPDataSyncCustomerConfig,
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
    getCustomersPreviewAPIResponse,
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
        case 'PHONE_NUMBER':
        case 'DISTRIBUTOR_PHONE':
          return 'Phone Number';
        case 'DISTRIBUTOR_EMAIL':
          return 'Distributor Email';
        case 'DISTRIBUTOR_CODE':
          return 'Distributor Code';
        case 'FIRM_NAME':
          return 'Firm Name';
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
          }}
          className="seller-font-size-small primary-font-italic"
        >
          We will add as new customer
        </span>
      );
    }

    return (
      <span
        style={{ color: '#414854' }}
        className="seller-font-size-small primary-font-italic"
      >
        Mapping based on{' '}
        <span
          className="seller-font-size-small primary-font-italic"
          style={theme.fontConfig.semiBoldItalic}
        >
          {getKey()}
        </span>
      </span>
    );
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    const originalRecord =
      getCustomersPreviewAPIResponse?.data?.records?.filter(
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
    return getCustomersPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isEdited = editedRecords?.find((i) => i?.id === item?.id);

      if (isEdited) {
        item = isEdited;
      }
      return {
        update: renderCheckbox(item, false),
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
            style={{
              maxWidth: 200,
              fontSize: 12,
              ...theme.fontConfig.regular,
              overflowWrap: 'break-word',
            }}
          >
            {item?.mdmerror?.message ?? '-'}
          </div>
        ),
        customerName: item?.customerDetails?.name ?? '',
        customerCode: item?.customerDetails?.distributorCode ?? '',
        email: item?.customerDetails?.email ?? '',
        gstNumber: item?.customerDetails?.gstin ?? '',
        cstNumber: item?.customerDetails?.CSTNumber ?? '',
        licenseNumber: item?.customerDetails?.dlNumber ?? '',
        licenseExpiryDate: item?.customerDetails?.dlExpiry ?? '',
        grossCreditLimit: item?.customerDetails?.grossCreditLimit ?? '',
        creditLimitPeriod: item?.customerDetails?.creditLimitPeriod ?? '',
        cfa:
          item?.customerDetails?.cfa
            ?.map((i) => item?.customerDetails?.cfaCode)
            ?.join(',') || '',
        division:
          item?.customerDetails?.cfa[0]?.divisionCodes
            ?.map((i) => item?.customerDetails?.code)
            .join(',') || '',
        addressLine1: item?.customerDetails?.address1 ?? '',
        addressLine2: item?.customerDetails?.address2 ?? '',
        pinCode: item?.customerDetails?.postalCode ?? '',
        state: item?.customerDetails?.stateCode ?? '',
        city: item?.customerDetails?.cityName ?? '',
        shippingAddressIsSameAsPhysicalAddress: '',
        shippingAddressLine1: item?.customerDetails?.shippingAddress1 ?? '',
        shippingAddressLine2: item?.customerDetails?.shippingAddress2 ?? '',
        shippingPinCode: item?.customerDetails?.pincode ?? '',
        shippingCity: item?.customerDetails?.city ?? '',
        shippingState: item?.customerDetails?.state ?? '',
        taskStatus: item?.upload_status
          ? getHistoryTaskTag(item?.upload_status)
          : '',
      };
    });
  }, [getCustomersPreviewAPIResponse, editedRecords]);

  useEffect(() => {
    if (batchId) {
      const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      const selectedFilter = taskStatus.find((item) => item?.selected);
      getCustomersPreviewAPI({
        uploadBatchId: batchId,
        params: {
          entity: MasterEnum.CUSTOMER_MASTER,
          pageNo,
          pageSize: pageSize,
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
    isBatchEditable,
  };
};
