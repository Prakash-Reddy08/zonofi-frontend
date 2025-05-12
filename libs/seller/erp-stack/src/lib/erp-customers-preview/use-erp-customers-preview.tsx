<<<<<<< HEAD
import {
  BulkImportDataRecord,
=======
import { MappingStatusTag } from '@zonofi/seller-components';
import {
  BulkImportDataRecord,
  BulkImportStatus,
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
  ColumnConfig,
  getPaginationKey,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
<<<<<<< HEAD
import { MappingStatusTag } from '../helpers';
=======
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3

export const useERPCustomersPreview = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const uploadBatchId = params.get('uploadBatchId');
  const pagination = useAppSelector(getPaginationKey);
  const [isProcessing, setIsProcessing] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editedRecords, setEditedRecords] = useState<BulkImportDataRecord[]>(
    []
  );

  const [uploadBatchDetailsAPI, uploadBatchDetailsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateUploadBatchAPI, updateUploadBatchAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const isAllChecked = useMemo(() => {
    let res = true;
    if (uploadBatchDetailsAPIResponse?.data?.records) {
      for (
        let i = 0;
        i < uploadBatchDetailsAPIResponse?.data?.records?.length;
        i++
      ) {
        const element = uploadBatchDetailsAPIResponse?.data?.records?.[i];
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
  }, [uploadBatchDetailsAPIResponse, editedRecords]);

  const onCompleteProcessing = () => {
    setIsProcessing(false);
  };

  const onClickUpdateUploadBatch = () => {
    updateUploadBatchAPI({
      uploadBatchId: uploadBatchId || '',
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

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const selectAll = () => {
    console.log('called selectAll');
    let temp = uploadBatchDetailsAPIResponse?.data?.records?.map((i) => {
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
          uploadBatchDetailsAPIResponse?.data?.records?.filter(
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
    let temp = uploadBatchDetailsAPIResponse?.data?.records?.map((i) => {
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
          uploadBatchDetailsAPIResponse?.data?.records?.filter(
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

  const erpCustomerColumnConfig: Record<any, ColumnConfig> = {
    update: {
      name: 'Update Data',
      field: 'component',
      headerExtra: {
        type: 'checkbox',
        onClick: isAllChecked ? unselectAll : selectAll,
      },
    },
    firmName: { name: 'Firm Name' },
    customerId: { name: 'Customer ID' },
    phone: { name: 'Phone Number' },
    name: { name: 'Contact Name' },
    gst: { name: 'GST Number' },
    mappingStatus: { name: 'Mapping Status' },
  };

  const columns = useReactTableCell(
    erpCustomerColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    undefined,
    isAllChecked ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
  );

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
        <span style={theme.fontConfig.semiBoldItalic}>{getKey()}</span>
      </span>
    );
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    const originalRecord = uploadBatchDetailsAPIResponse?.data?.records?.filter(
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

  const getData = useCallback(() => {
    return uploadBatchDetailsAPIResponse?.data?.records?.map(
      (item: BulkImportDataRecord) => {
        let isEdited = editedRecords?.find((i) => i?.id === item?.id);

        if (isEdited) {
          item = isEdited;
        }

        return {
          update: renderCheckbox(item, false),
          firmName: item?.customerDetails_companyName,
          customerId:
            item?.distributorCode || item.customerDetails_distributorCode,
          phone: item?.phone
            ? '+91 ' + item?.phone?.slice(3, item?.phone?.length)
            : 'N/A',
          name: item?.customerDetails_name || 'N/A',
          gst: item?.customerDetails_gstin || 'N/A',
          mappingStatus: (
            <MappingStatusTag
              status={
                item?.mapping_status === 'MAPPING_NOT_FOUND'
                  ? 'NEW'
                  : item?.mapping_status
              }
              entity="CUSTOMER"
              subText={getMappingBasedOnText(
                item?.mapping_criteria?.criteria || ''
              )}
            />
          ),
        };
      }
    );
  }, [uploadBatchDetailsAPIResponse, editedRecords]);

  useEffect(() => {
    if (uploadBatchId && !isProcessing) {
      uploadBatchDetailsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: 'CUSTOMER_MASTER',
          pageNo: pageNo,
          pageSize: pageSize,
        },
        body: {
          in: {},
          date: {},
        },
      });
    }
  }, [uploadBatchId, pageSize, pageNo, isProcessing]);

  useEffect(() => {
    if (updateUploadBatchAPIResponse?.isSuccess) {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST, {
        state: {
          showBulkUploadSuccessModal: true,
        },
      });
    }
  }, [updateUploadBatchAPIResponse]);

  console.log('editedRecords: ', editedRecords);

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
    onClickUpdateUploadBatch,
    updateUploadBatchAPIResponse,
  };
};
