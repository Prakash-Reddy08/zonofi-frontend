import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  BulkImportDataRecord,
  BulkImportStatus,
  BulkRecordMappingStatus,
  ERPMappingSuggested,
  ErrorVariants,
  PaymentList,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  showToast,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncLedgerConfig } from '../configs/ledger';
import { DropDown, MappingStatusTag, TextPair } from '@zonofi/seller-erp-stack';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import { useSearchParams } from 'react-router-dom';
import { getTaskTag } from './getTaskStatus';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import { getData as getParsedData } from '../utils/utils';

export const useErpLedgerView = (onContinue, uploadBatchId, isLastPage) => {
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const { theme } = useContext(ThemeContext);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [openPaymentListDrawer, setOpenPaymentListDrawer] = useState<{
    open: boolean;
    editingRecord: BulkImportDataRecord;
  }>({
    open: false,
    editingRecord: null,
  });
  const [originalStatuses, setOriginalStatuses] = useState<
    Record<
      string,
      {
        status: BulkRecordMappingStatus;
        criteria: string;
      }
    >
  >();

  const [getLedgerPreviewAPI, getLedgerPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();
  // CSV export using export-to-csv
  const headers: any = {};
  const [tabs, setTabs] = useState(['All']);
  const [selectedTab, setSelectedTab] = useState(0);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onConfirm = () => {
    updateRecordAPI({
      uploadBatchId,
      body: Object.keys(editedRecords)?.map((key) => {
        const value = editedRecords[key];
        const mapping_status =
          value?.mapping_status === 'NEW'
            ? 'MANUALLY_MAPPED'
            : value?.mapping_status;
        return {
          id: value?.id,
          transactionReferenceCode: value?.transactionReferenceCode,
          mapping_status: mapping_status,
          mapping_criteria: value?.mapping_criteria,
          mapping_selected: value?.mapping_selected,
          toBeProcessed: value?.toBeProcessed,
        };
      }),
      params: {
        isConfirmed: true,
      },
    });
  };

  const verifyAndUpdate = (editedRecord: BulkImportDataRecord) => {
    const originalRecord = getLedgerPreviewAPIResponse?.data?.records?.find(
      (i) => i?.id === editedRecord?.id
    );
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

  const onSelectLedger = (selectedLedger: PaymentList) => {
    let temp = { ...openPaymentListDrawer?.editingRecord };

    const newSuggestedLedger = {
      customer_name: selectedLedger?.customerName,
      transactionReferenceCode: selectedLedger?.paymentRefCode,
      transaction_Amount: selectedLedger?.amountPaid,
    };
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_status: 'MAPPING_FOUND',
      mapping_criteria: {
        criteria: null,
      },
      mapping_selected: selectedLedger?.paymentRefCode?.toString(),
      mapping_suggested: [
        ...(temp?.mapping_suggested || []),
        { ...newSuggestedLedger },
      ],
    };

    verifyAndUpdate(temp);

    setOpenPaymentListDrawer({
      open: false,
      editingRecord: null,
    });
  };

  const onSelectCreateNew = (recordToUpdate: BulkImportDataRecord) => {
    let temp = recordToUpdate;
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_selected: null,
      mapping_criteria: {
        criteria: 'NEW',
      },
      mapping_status: 'NEW',
    };
    verifyAndUpdate(temp);
  };

  const onSelectRecommendedPayment = (
    selectedPaymentId: string,
    recordToUpdateTo: BulkImportDataRecord
  ) => {
    let temp = recordToUpdateTo;
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_selected: selectedPaymentId,
      mapping_criteria: {
        criteria: originalStatuses[recordToUpdateTo?.id]?.criteria,
      },
      mapping_status: originalStatuses[recordToUpdateTo?.id]?.status,
    };
    verifyAndUpdate(temp);
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    verifyAndUpdate(temp);
  };

  const getMappingBasedOnText = (key: string) => {
    const getKey = () => {
      let res = key
        ?.split(',')
        ?.map((i) => {
          switch (i?.replace(/ /g, '')) {
            case 'AMOUNT':
              return 'Amount';
            case 'CUSTOMER_NAME':
              return 'Customer Name';
            case 'REFERENCE_TRANSACTION_NUMBER':
              return 'Transaction Reference No.';
            case 'BANK_TRANSACTION_ID':
              return 'Bank Transaction ID';
            default:
              return '';
          }
        })
        ?.join(' & ');
      return res;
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
          This will be added as new Payment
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

  const renderCheckbox = (item: any) => {
    let onCheck = undefined;
    let opacity = 0.5;
    if (isBatchEditable) {
      onCheck = () => toggleSelection(item);
      opacity = 1;
    }
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          item?.toBeProcessed
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={onCheck}
        style={{
          padding: '0px 32px',
          opacity: opacity,
        }}
      />
    );
  };

  const getPaymentDetails = (
    item: BulkImportDataRecord,
    isMapped: boolean,
    mappedTo: ERPMappingSuggested
  ) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {item?.transactionReferenceCode}
        </span>
        <DropDown
          master="Ledgers"
          disabled={!isBatchEditable || item?.mapping_status === 'EXISTING'}
          selectedValue={
            isMapped
              ? mappedTo?.transactionReferenceCode
              : item?.mapping_status === 'NEW'
                ? 'Create as New Ledger'
                : 'Add as new or select existing ledger'
          }
          selectedValueStyle={
            (erpBatchStatus === 'COMPLETED' && {
              color: '#5d5d5d',
            }) ||
            (!isMapped &&
              item?.mapping_status !== 'NEW' && {
                color: '#758195',
              })
          }
          onSelectOption={(option) => {
            onSelectRecommendedPayment(option?.text1, item);
          }}
          hideAvatar={true}
          showCreateNew={true}
          showViewAll={true}
          onClickCreateNew={() => {
            onSelectCreateNew(item);
          }}
          onClickViewAll={() => {
            setOpenPaymentListDrawer({
              open: true,
              editingRecord: item,
            });
          }}
          options={
            (item?.mapping_suggested &&
              item?.mapping_suggested
                ?.filter(
                  (i) =>
                    i?.transactionReferenceCode?.toString() !==
                    item?.mapping_selected
                )
                ?.map((option) => ({
                  id: option?.transactionReferenceCode?.toString(),
                  text1: option?.transactionReferenceCode ?? '-',
                  text2: `Amt: ${getFormattedAmount(
                    option?.transaction_Amount
                  )}`,
                }))) ||
            []
          }
          optionsCustomClass="drop-down-option-item-column"
        />
      </div>
    );
  };

  const tempConfig = useMemo(() => {
    if (
      erpBatchStatus !== BulkImportStatus.COMPLETED &&
      erpBatchStatus !== BulkImportStatus.FAILED &&
      erpBatchStatus !== BulkImportStatus.CONFIRMED &&
      erpBatchStatus !== BulkImportStatus.PROCESSING
    ) {
      const { taskStatus, reason, ...rest } = ERPDataSyncLedgerConfig;
      return rest;
    }
    return ERPDataSyncLedgerConfig;
  }, [erpBatchStatus]);
  const isBatchEditable = useMemo(() => {
    if (
      getLedgerPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getLedgerPreviewAPIResponse]);
  const firstButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getLedgerPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      if (isLastPage) {
        if (erpBatchStatus === 'COMPLETED') return undefined;
        return 'Done';
      } else {
        return 'Next';
      }
    } else if (updateRecordAPIResponse?.isLoading) {
      return 'Please Wait...';
    } else {
      return 'Skip';
    }
  }, [
    getLedgerPreviewAPIResponse,
    erpBatchStatus,
    isLastPage,
    updateRecordAPIResponse,
  ]);

  const secondButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getLedgerPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      return undefined;
    } else if (updateRecordAPIResponse?.isLoading) {
      return 'Please Wait...';
    } else if (isLastPage) {
      if (erpBatchStatus === 'COMPLETED') return undefined;
      return 'Done';
    } else {
      return 'Confirm & Continue';
    }
  }, [
    getLedgerPreviewAPIResponse,
    erpBatchStatus,
    updateRecordAPIResponse,
    isLastPage,
  ]);

  const columns = useReactTableCell(
    tempConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getColumnData = () => {
    return getLedgerPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isMapped = false;
      let mappedTo: ERPMappingSuggested = null;
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      if (item?.mapping_selected && item?.mapping_selected?.length !== 0) {
        isMapped = true;
        mappedTo = item?.mapping_suggested?.filter(
          (i) => i?.transactionReferenceCode === item?.mapping_selected
        )?.[0];
      }

      return {
        sNo: getLedgerPreviewAPIResponse?.data?.startRecord + index,
        updateData: renderCheckbox(item),
        paymentId: item?.docNumber,
        transactionRefNo: getPaymentDetails(item, isMapped, mappedTo),
        paymentDate: item?.transactionDate,
        customerName: (
          <TextPair
            firstText={item?.customerFirmName}
            secondText={isMapped ? mappedTo?.customer_name : 'N/A'}
          />
        ),
        transactionType: item?.transactionType,
        amountPaid: (
          <TextPair
            firstText={getFormattedAmount(
              Number(item?.transactionAmount),
              true
            )}
            secondText={
              isMapped
                ? getFormattedAmount(mappedTo?.transaction_Amount, true)
                : 'N/A'
            }
          />
        ),
        instrumentNo: (
          <TextPair
            firstText={item?.instrumentNumber ?? '-'}
            secondText={'N/A'}
          />
        ),
        bankReferenceNo: (
          <TextPair firstText={item?.bankReference ?? '-'} secondText={'N/A'} />
        ),
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity="LEDGER"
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
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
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
      // const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      // const selectedFilter = taskStatus.find((item) => item?.selected);
      getLedgerPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'LEDGER_DETAILS',
          pageNo: pageNo,
          pageSize: pageSize,
          searchKey,
          ...(selectedTab !== 0 ? { uploadStatus: tabs[selectedTab] } : {}),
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
    selectedTab,
  ]);
  useEffect(() => {
    if (getLedgerPreviewAPIResponse.isSuccess) {
      setTabs([
        'All',
        ...(getLedgerPreviewAPIResponse?.data?.upload_status || []),
      ]);
    }
  }, [getLedgerPreviewAPIResponse]);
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

  useEffect(() => {
    if (fileDataResponse?.isSuccess) {
      if (fileDataResponse?.data?.signedURL) {
        window.open(fileDataResponse?.data?.signedURL);
      } else {
        let data = fileDataResponse?.data?.records?.[0]?.ledgerDetails
          ? fileDataResponse?.data?.records?.[0]?.ledgerDetails
          : fileDataResponse?.data?.records
            ? fileDataResponse?.data?.records
            : [];
        if (fileDataResponse?.data?.records[0]?.customerDetails) {
          data = fileDataResponse?.data?.records?.map((i) => {
            const newObj = {
              ...i,
              ...i?.customerDetails,
              ...i?.customerDetails?.physicalAddress,
              ...i?.customerDetails?.shippingAddress,
              cfa: i?.cfa,
            };

            delete newObj.creditLimitDetails;
            delete newObj.customerDetails;
            delete newObj.phone2;
            delete newObj.physicalAddress;
            delete newObj.shippingAddress;
            return newObj;
          });
        }

        if (fileDataResponse?.data?.records[0]?.productVariants) {
          data = fileDataResponse?.data?.records?.map((i) => {
            const newObj = {
              ...i,
              ...i?.productAttributes[0],
              ...i?.productVariants[0],
            };

            delete newObj.customFields;
            delete newObj.productAttributes;
            delete newObj.facets;
            delete newObj.productVariants;
            return newObj;
          });
        }

        const newArr =
          getParsedData(fileDataResponse?.data?.entity, data) ?? [];

        const csvArray = newArr?.map(function (el) {
          const val = Object.assign({}, el);

          Object.keys(val).map(function (key) {
            if (key?.toLowerCase() !== 'workspaceid') {
              // eslint-disable-next-line no-self-assign
              val[key] = val[key];
              headers[key] = startCase(key);
            }
          });

          return val;
        });

        const csvConfig = mkConfig({
          fieldSeparator: ',',
          filename: fileDataResponse?.data?.fileName?.replace(/\.csv$/, ''),
          decimalSeparator: '.',
          useKeysAsHeaders: false,
          columnHeaders: Object.keys(headers).map((key) => ({
            key: key,
            displayLabel: headers[key],
          })),
        });

        const csv = generateCsv(csvConfig)(csvArray ?? []);
        download(csvConfig)(csv);
      }
    }
  }, [fileDataResponse]);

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
    openConfirmationModal,
    openPaymentListDrawer,
    setOpenConfirmationModal,
    setOpenPaymentListDrawer,
    onSelectLedger,
    getUploadedFileData,
    tabs,
    selectedTab,
    setSelectedTab,
    firstButtonText,
    secondButtonText,
  };
};
