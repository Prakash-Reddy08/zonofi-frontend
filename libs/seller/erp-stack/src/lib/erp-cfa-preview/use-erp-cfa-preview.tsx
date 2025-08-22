import {
  BulkImportDataRecord,
  ColumnConfig,
  getPaginationKey,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  MasterEnum,
  BulkRecordMappingStatusEnum,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { PRINCIPAL_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MappingStatusTag } from '../helpers';

export const useERPCfasPreview = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const uploadBatchId = params.get('uploadBatchId');
  const pagination = useAppSelector(getPaginationKey);
  const [isProcessing, setIsProcessing] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editedRecords, setEditedRecords] = useState<BulkImportDataRecord[]>(
    [],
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
            (i) => i?.id === element?.id,
          )?.[0];

        let isEdited = originalRecord?.toBeProcessed !== element?.toBeProcessed;

        if (isEdited) {
          tempEditedRecords.push(element);
        } else {
          tempEditedRecords = tempEditedRecords?.filter(
            (i) => i?.id !== element?.id,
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
            (i) => i?.id === element?.id,
          )?.[0];

        let isEdited = originalRecord?.toBeProcessed !== element?.toBeProcessed;

        if (isEdited) {
          tempEditedRecords.push(element);
        } else {
          tempEditedRecords = tempEditedRecords?.filter(
            (i) => i?.id !== element?.id,
          );
        }
      }
    }

    setEditedRecords(tempEditedRecords);
  };

  const erpCfaColumnConfig: Record<any, ColumnConfig> = {
    update: {
      name: 'Update Data',
      field: 'component',
      headerExtra: {
        type: 'checkbox',
        onClick: isAllChecked ? unselectAll : selectAll,
      },
    },
    cfaName: {
      name: 'Cfa Name',
    },
    cfaCode: {
      name: 'Code',
    },
    mobileNumber: {
      name: 'Mobile Number',
    },
    email: {
      name: 'Email',
    },
    pinCode: {
      name: 'Pin code',
    },
    city: {
      name: 'City',
    },
    mappingStatus: { name: 'Mapping Status' },
  };

  const columns = useReactTableCell(
    erpCfaColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    undefined,
    isAllChecked ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault,
  );

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    const originalRecord = uploadBatchDetailsAPIResponse?.data?.records?.filter(
      (i) => i?.id === temp?.id,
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
          cfaName: item?.supplierName ?? '-',
          cfaCode: item?.fulfillmentLocationCode ?? '-',
          email: item?.email ?? '-',
          mobileNumber: item?.phone ?? '-',
          pinCode: item?.postalCode ?? '-',
          city: item?.cityName ?? '-',
          mappingStatus: (
            <MappingStatusTag
              status={
                item?.mapping_status ===
                BulkRecordMappingStatusEnum.MAPPING_NOT_FOUND
                  ? BulkRecordMappingStatusEnum.NEW
                  : item?.mapping_status
              }
              entity="CFAs"
              subText={''}
            />
          ),
        };
      },
    );
  }, [uploadBatchDetailsAPIResponse, editedRecords]);

  useEffect(() => {
    if (uploadBatchId && !isProcessing) {
      uploadBatchDetailsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: MasterEnum.CFA_MASTER,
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
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CFA_LIST, {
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
