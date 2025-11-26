import {
  BulkImportDataMdmerror,
  BulkImportDataRecord,
  BulkImportStatus,
  BulkRecordMappingStatus,
  BulkRecordMappingStatusEnum,
  ColumnConfig,
  ERPMappingSuggested,
  ErrorVariants,
  MasterEnum,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  showToast,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useUpdateProcessingStatusMutation,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  MappingStatusTag,
  TextPair,
  confirmModalDataCustomer,
} from '@zonofi/seller-erp-stack';
import { getTaskTag } from './getTaskStatus';
import { ERPDataSyncDivisionConfig } from '../configs/division';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import { getData as getParsedData } from '../utils/utils';

export const useErpDivisionView = (onContinue, uploadBatchId, isLastPage) => {
  const { theme } = useContext(ThemeContext);
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [customersListDrawer, setCustomersListDrawer] = useState<{
    open: boolean;
    customerList: {
      customerId: string;
      customerName: string;
    }[];
  }>({
    open: false,
    customerList: [],
  });
  const [updateProcessingStatusAPI, updateProcessingStatusAPIResponse] =
    useUpdateProcessingStatusMutation();
  const [getDivisionPreviewAPI, getDivisionsPreviewAPIResponse] =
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

  const selectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.DIVISION_MASTER,
        selectAll: true,
      },
    });
  };

  const unselectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.DIVISION_MASTER,
        selectAll: false,
      },
    });
  };
  const isBatchEditable = useMemo(() => {
    if (
      getDivisionsPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getDivisionsPreviewAPIResponse]);
  const isAllChecked = useMemo(() => {
    let res = true;
    for (
      let i = 0;
      i < getDivisionsPreviewAPIResponse?.data?.records?.length;
      i++
    ) {
      const element = getDivisionsPreviewAPIResponse?.data?.records?.[i];
      let isEdited = editedRecords?.[element?.id];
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
    return res;
  }, [getDivisionsPreviewAPIResponse, editedRecords]);

  const tempConfig = useMemo(() => {
    const temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncDivisionConfig,
      updateData: {
        ...ERPDataSyncDivisionConfig.updateData,
        headerExtra: {
          type: 'checkbox',
          onClick: isAllChecked ? unselectAll : selectAll,
          disabled: !isBatchEditable,
        },
      },
    };
    if (
      erpBatchStatus !== BulkImportStatus.COMPLETED &&
      erpBatchStatus !== BulkImportStatus.FAILED &&
      erpBatchStatus !== BulkImportStatus.CONFIRMED &&
      erpBatchStatus !== BulkImportStatus.PROCESSING
    ) {
      const { taskStatus, reason, ...rest } = temp;
      return rest;
    }
    return temp;
  }, [erpBatchStatus, isBatchEditable, isAllChecked]);

  const columns = useReactTableCell(
    tempConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    null,
    isAllChecked ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
  );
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
    const originalRecord =
      getDivisionsPreviewAPIResponse?.data?.records?.filter(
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

  const renderCheckbox = (item: BulkImportDataRecord) => {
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

  const getColumnData = () => {
    return getDivisionsPreviewAPIResponse?.data?.records?.map((item, index) => {
      const sNo = getDivisionsPreviewAPIResponse?.data?.startRecord + index;
      const isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }
      return {
        sNo: sNo,
        updateData: renderCheckbox(item),
        name: item?.name ?? '-',
        code: item?.code ?? '-',
        headDivisionCode: item?.headDivisionCode ?? '-',
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status ===
              BulkRecordMappingStatusEnum.MAPPING_NOT_FOUND
                ? BulkRecordMappingStatusEnum.NEW
                : item?.mapping_status
            }
            entity="Divisions"
            subText={''} // getMappingBasedOnText(item?.mapping_criteria?.criteria)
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

  const calculateWarningInfo = () => {
    let foundCount = 0;
    let newCreatedCount = 0;
    let notFoundCount = 0;
    getDivisionsPreviewAPIResponse?.data?.records?.forEach((item) => {
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }
      if (item?.mapping_status === BulkRecordMappingStatusEnum.MAPPING_FOUND) {
        foundCount += 1;
      } else if (item?.mapping_status === BulkRecordMappingStatusEnum.NEW) {
        newCreatedCount += 1;
      } else if (
        item?.mapping_status === BulkRecordMappingStatusEnum.MAPPING_NOT_FOUND
      ) {
        notFoundCount += 1;
      }
    });
    return { foundCount, newCreatedCount, notFoundCount };
  };

  const ConfirmModalContent = () => {
    const { foundCount, newCreatedCount, notFoundCount } =
      calculateWarningInfo();
    const counts = {
      found: foundCount,
      new: newCreatedCount,
      notFound: notFoundCount,
      partial: 0,
    };
    return (
      <div className="erp-confirmation-modal-sections">
        {confirmModalDataCustomer.map((item) => {
          const count = counts[item?.key];
          if (count !== 0) {
            return (
              <div className="erp-confirmation-modal-section">
                <img
                  alt="img"
                  src={item?.img}
                  width={18}
                  height={18}
                  style={{
                    padding: '6px',
                    borderRadius: '50%',
                    backgroundColor: item?.bgColor,
                  }}
                />
                <TextPair
                  style={{ gap: '4px' }}
                  firstText={item?.text1?.replace('X', count)}
                  textStyle1={{ fontWeight: 600, color: '#414854' }}
                  secondText={item?.text2}
                  textStyle2={{ color: '#758195' }}
                />
              </div>
            );
          }
          return <></>;
        })}
      </div>
    );
  };

  const onClickFirstButton = () => {
    if (erpBatchStatus === 'COMPLETED') {
      onContinue();
      return;
    }
    updateRecordAPI({
      uploadBatchId,
      body: [],
      params: {
        isConfirmed: false,
      },
    });
  };

  const mappedValue = useMemo(() => {
    return getDivisionsPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getDivisionsPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  const firstButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getDivisionsPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      if (isLastPage) {
        return undefined;
      } else {
        return 'Next';
      }
    } else if (updateRecordAPIResponse?.isLoading) {
      return 'Please Wait...';
    } else {
      return 'Skip';
    }
  }, [
    getDivisionsPreviewAPIResponse,
    erpBatchStatus,
    isLastPage,
    updateRecordAPIResponse,
  ]);

  const secondButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getDivisionsPreviewAPIResponse?.data?.records?.length === 0 ||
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
    getDivisionsPreviewAPIResponse,
    erpBatchStatus,
    updateRecordAPIResponse,
    isLastPage,
  ]);

  const progressBar = useMemo(() => {
    return erpBatchStatus === 'COMPLETED' ||
      getDivisionsPreviewAPIResponse?.data?.records?.length === 0
      ? undefined
      : {
          totalValue: getDivisionsPreviewAPIResponse?.data?.records?.length,
          mappedValue: mappedValue,
        };
  }, [erpBatchStatus, getDivisionsPreviewAPIResponse, mappedValue]);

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
      // const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      // const selectedFilter = taskStatus.find((item) => item?.selected);
      getDivisionPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: MasterEnum.DIVISION_MASTER,
          pageNo: pageNo,
          pageSize: pageSize,
          searchKey,
          ...(selectedTab !== 0 ? { uploadStatus: tabs[selectedTab] } : {}),
        },
        body: {
          in: {
            mapping_status,
            customerFirmName,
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
    updateProcessingStatusAPIResponse,
    selectedTab,
  ]);

  useEffect(() => {
    if (getDivisionsPreviewAPIResponse.isSuccess) {
      setTabs([
        'All',
        ...(getDivisionsPreviewAPIResponse?.data?.upload_status || []),
      ]);
    }
  }, [getDivisionsPreviewAPIResponse]);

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
    getDivisionsPreviewAPIResponse,
    columns,
    getColumnData,
    mappedValue,
    openConfirmationModal,
    setOpenConfirmationModal,
    ConfirmModalContent,
    isModalBtnDisable,
    onConfirm,
    updateRecordAPIResponse,
    firstButtonText,
    secondButtonText,
    progressBar,
    onClickFirstButton,
    customersListDrawer,
    setCustomersListDrawer,
    searchKey,
    getUploadedFileData,
    tabs,
    selectedTab,
    setSelectedTab,
  };
};
