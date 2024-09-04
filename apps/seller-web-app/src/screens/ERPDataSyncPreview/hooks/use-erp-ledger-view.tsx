import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  BulkImportDataRecord,
  ErrorVariants,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  showToast,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncLedgerConfig } from '../configs/ledger';
import { MappingStatusTag } from '../common';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import { useSearchParams } from 'react-router-dom';

export const useErpLedgerView = (onContinue, uploadBatchId) => {
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const { theme } = useContext(ThemeContext);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});

  const [getLedgerPreviewAPI, getLedgerPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onConfirm = () => {
    updateRecordAPI({
      uploadBatchId,
      body: Object.keys(editedRecords)?.map((key) => {
        const value = editedRecords[key];
        return {
          id: value?.id,
          toBeProcessed: value?.toBeProcessed,
        };
      }),
      params: {
        isConfirmed: true,
      },
    });
  };

  const verifyAndUpdate = (editedRecord: BulkImportDataRecord) => {
    const originalRecord = getLedgerPreviewAPIResponse?.data?.records?.filter(
      (i) => i?.id === editedRecord?.id
    )?.[0];
    const isEdited =
      originalRecord?.toBeProcessed !== editedRecord?.toBeProcessed ||
      originalRecord?.mapping_selected !== editedRecord?.mapping_selected ||
      originalRecord?.mapping_status !== editedRecord?.mapping_status;

    if (isEdited) {
      setEditedRecords((prevState) => ({
        ...prevState,
        [editedRecord?.id]: editedRecord,
      }));
    } else {
      setEditedRecords((prevState) => {
        const newState = { ...prevState };
        delete newState[editedRecord?.id];
        return newState;
      });
    }
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    verifyAndUpdate(temp);
  };

  const renderCheckbox = (item: any) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          item?.toBeProcessed
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={() => erpBatchStatus !== 'COMPLETED' && toggleSelection(item)}
        style={{
          padding: '0px 32px',
          opacity: erpBatchStatus !== 'COMPLETED' ? 1 : 0.5,
        }}
      />
    );
  };

  const columns = useReactTableCell(
    ERPDataSyncLedgerConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getColumnData = () => {
    return getLedgerPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      return {
        sNo: index + 1,
        updateData: renderCheckbox(item),
        paymentId: item?.docNumber,
        paymentDate: item?.transactionDate,
        customerName: item?.customerFirmName,
        transactionType: item?.transactionType,
        amountPaid: getFormattedAmount(Number(item?.transactionAmount)),
        transactionRefNo: item?.transactionReferenceCode,
        noOfInvoices: '-',
        mappingStatus: (
          <MappingStatusTag status={item?.mapping_status} entity="LEDGER" />
        ),
      };
    });
  };

  const mappedValue = useMemo(() => {
    return getLedgerPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getLedgerPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  useEffect(() => {
    if (uploadBatchId) {
      const customerFirmName = appliedFilters?.listInputItem?.[
        'Customer Firm Name'
      ]
        ?.filter((item) => {
          return item?.selected;
        })
        ?.map((item) => item?.id?.toString());
      const mapping_status = appliedFilters?.listInputItem?.['Sync Status']
        ?.filter((item) => {
          return item?.selected;
        })
        ?.map((item) => item?.id?.toString());
      const transactionType = appliedFilters?.listInputItem?.[
        'Transaction Type'
      ]
        ?.filter((item) => {
          return item?.selected;
        })
        ?.map((item) => item?.id?.toString());

      getLedgerPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'LEDGER_DETAILS',
          pageNo: pageNo,
          pageSize: pageSize,
          searchKey,
        },
        body: {
          in: {
            customerFirmName,
            mapping_status,
            transactionType,
          },
        },
      });
    }
  }, [
    uploadBatchId,
    pageNo,
    pageSize,
    searchKey,
    appliedFilters?.listInputItem,
  ]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      onContinue();
    } else if (updateRecordAPIResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong!',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updateRecordAPIResponse]);

  console.log('editedRecords: ', editedRecords);

  return {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getLedgerPreviewAPIResponse,
    columns,
    getColumnData,
    mappedValue,
    isModalBtnDisable,
    onConfirm,
    updateRecordAPIResponse,
  };
};
