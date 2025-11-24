import {
  BeatPlanSchedules,
  BulkImportDataRecord,
  BulkImportStatus,
  BulkRecordMappingStatusEnum,
  ColumnConfig,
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
import { Chips, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TextPair, confirmModalDataCustomer } from '@zonofi/seller-erp-stack';
import { getTaskTag } from './getTaskStatus';
import { ERPDataSyncBeatPlanConfig } from '../configs/beatPlans';
import moment from 'moment';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import { getData as getParsedData } from '../utils/utils';

export const useErpBeatplanView = (onContinue, uploadBatchId, isLastPage) => {
  const { theme } = useContext(ThemeContext);
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [columnIndicesAllowedToBeSpanned, setColumnIndicesAllowedToBeSpanned] =
    useState([1, 2, 3]);
  const [columnsToBeRendered, setColumnsToBeRendered] = useState([
    0, 4, 5, 6, 7, 8,
  ]);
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
  const [getBeatPlansPreviewAPI, getBeatplansPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [itemsToBeUpdated, setItemsToBeUpdated] = useState<
    Record<string, BeatPlanSchedules[]>
  >({});
  const [tabs, setTabs] = useState(['All']);
  const [selectedTab, setSelectedTab] = useState(0);

  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();
  const headers: any = {};

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const selectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.BEATPLAN_MASTER,
        selectAll: true,
      },
    });
  };

  const unselectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.BEATPLAN_MASTER,
        selectAll: false,
      },
    });
  };
  const isBatchEditable = useMemo(() => {
    if (
      getBeatplansPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getBeatplansPreviewAPIResponse]);
  const isAllChecked = useMemo(() => {
    let res = true;
    for (
      let i = 0;
      i < getBeatplansPreviewAPIResponse?.data?.records?.length;
      i++
    ) {
      const element = getBeatplansPreviewAPIResponse?.data?.records?.[i];
      const isEdited = itemsToBeUpdated?.[element?.id];
      if (isEdited) {
        if (isEdited.some((i) => !i?.toBeProcessed)) {
          res = false;
          break;
        }
      } else if (element?.beatPlanSchedules?.some((i) => !i?.toBeProcessed)) {
        res = false;
        break;
      }
    }
    return res;
  }, [getBeatplansPreviewAPIResponse, editedRecords]);

  const tempConfig = useMemo(() => {
    let temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncBeatPlanConfig,
    };
    if (!isBatchEditable) {
      const { checkBox, ...rest } = ERPDataSyncBeatPlanConfig;
      temp = rest;
    }
    return temp;
  }, [erpBatchStatus, isBatchEditable]);

  useEffect(() => {
    if (!isBatchEditable) {
      setColumnIndicesAllowedToBeSpanned([0, 1, 2]);
      setColumnsToBeRendered([3, 4, 5, 6, 7, 8, 9]);
    } else {
      setColumnIndicesAllowedToBeSpanned([1, 2, 3]);
      setColumnsToBeRendered([0, 4, 5, 6, 7, 8, 9, 10]);
    }
  }, [isBatchEditable]);
  const columns = useReactTableCell(
    tempConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    {
      handleCheckboxClick: isAllChecked ? unselectAll : selectAll,
      checkboxIcon: isAllChecked
        ? SHARED_SVGS.CheckBoxZonoBlue
        : SHARED_SVGS.CheckBoxDefault,
    },
    isAllChecked ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
  );
  const onConfirm = () => {
    updateRecordAPI({
      uploadBatchId,
      body: Object.keys(itemsToBeUpdated)?.map((key) => {
        const value = itemsToBeUpdated[key];
        return {
          id: key,
          beatPlanSchedules: value.map((i) => {
            return {
              id: i?.id,
              toBeProcessed: i?.toBeProcessed,
            };
          }),
          toBeProcessed: value?.some((i) => i?.toBeProcessed),
        };
      }),
      params: {
        isConfirmed: true,
      },
    });
  };

  const verifyAndUpdate = (editedRecord: BulkImportDataRecord) => {
    const originalRecord =
      getBeatplansPreviewAPIResponse?.data?.records?.filter(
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

  const toggleParentSelection = (
    beatPlanSchedules: BeatPlanSchedules[],
    parentId: string
  ) => {
    const areAllChildrenChecked = beatPlanSchedules?.every(
      (i) => i?.toBeProcessed
    );
    if (areAllChildrenChecked) {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            return {
              ...i,
              toBeProcessed: false,
            };
          }),
        };
      });
    } else {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            return {
              ...i,
              toBeProcessed: true,
            };
          }),
        };
      });
    }
  };

  const toggleChildSelection = (
    beatPlanSchedules: BeatPlanSchedules[],
    parentId: string,
    childId: string,
    item: BulkImportDataRecord
  ) => {
    const isChildChecked = itemsToBeUpdated?.[parentId]
      ? itemsToBeUpdated?.[parentId]?.find((i) => i?.id === childId)
          ?.toBeProcessed
      : item?.beatPlanSchedules?.find((i) => i?.id === childId)?.toBeProcessed;
    if (isChildChecked) {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            if (i?.id === childId) {
              return {
                ...i,
                toBeProcessed: false,
              };
            }
            return i;
          }),
        };
      });
    } else {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            if (i?.id === childId) {
              return {
                ...i,
                toBeProcessed: true,
              };
            }
            return i;
          }),
        };
      });
    }
  };
  console.log('getBeatplansPreviewAPIResponse', getBeatplansPreviewAPIResponse);
  const getColumnData = () => {
    const rowIndexToRowSpanCount = new Map<number, number>();
    const rowToColIndexToRender = new Map<number, number[]>();
    const columnData = [];
    let newIndex = 0;

    getBeatplansPreviewAPIResponse?.data?.records.forEach((item) => {
      const isEdited = itemsToBeUpdated?.[item?.id];
      let beatPlanSchedules = item?.beatPlanSchedules;
      if (isEdited) {
        beatPlanSchedules = isEdited;
      }
      const isParentChecked = itemsToBeUpdated?.[item?.id]
        ? itemsToBeUpdated?.[item?.id]?.some((i) => i?.toBeProcessed)
        : item?.beatPlanSchedules?.some((i) => i?.toBeProcessed);
      rowIndexToRowSpanCount.set(
        newIndex,
        (item?.beatPlanSchedules?.length || 1) + 1
      );
      ++newIndex;
      columnData.push({
        checkBox: (
          <img
            src={
              isParentChecked
                ? SHARED_SVGS.CheckBoxZonoBlue
                : SHARED_SVGS.CheckBoxDefault
            }
            alt=""
            onClick={() => toggleParentSelection(beatPlanSchedules, item?.id)}
          />
        ),
        teamMember: (
          <ZoCustomerDetails
            customer={{
              companyName: item?.teamMemberName || 'N/A',
              customerName: '',
              id: item?.id,
              isLocked: false,
              mobileNumber: '',
            }}
          />
        ),
        startDate: item?.startDate
          ? moment(item?.startDate).format('DD/MM/YYYY')
          : '-',
        endDate: item?.endDate
          ? moment(item?.endDate).format('DD/MM/YYYY')
          : '-',
        scheduleDate: null,
        type: null,
        taskStatus: null,
        reason: null,
        customers: null,
      });
      for (let i = 0; i < (item?.beatPlanSchedules?.length || 0); i++) {
        const customerChips = [
          {
            backgroundColor: '#F5F5F5',
            color: '#000',
            text: item?.beatPlanSchedules?.[i]?.customerName || '',
          },
        ];
        const routeChips = [
          {
            backgroundColor: '#F5F5F5',
            color: '#000',
            text: item?.beatPlanSchedules?.[i]?.routeName || '',
          },
        ];
        const isChecked = itemsToBeUpdated?.[item?.id]
          ? itemsToBeUpdated?.[item?.id]?.find(
              (idx) => idx?.id === item?.beatPlanSchedules?.[i]?.id
            )?.toBeProcessed
          : item?.beatPlanSchedules?.[i]?.toBeProcessed;
        ++newIndex;
        columnData.push({
          checkBox: (
            <img
              src={
                isChecked
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.CheckBoxDefault
              }
              onClick={() =>
                toggleChildSelection(
                  beatPlanSchedules,
                  item?.id,
                  item?.beatPlanSchedules?.[i]?.id,
                  item
                )
              }
              alt=""
            />
          ),
          teamMember: null,
          startDate: null,
          endDate: null,
          scheduleDate: item?.beatPlanSchedules?.[i]?.scheduledDate
            ? moment(item?.beatPlanSchedules?.[i]?.scheduledDate).format(
                'DD/MM/YYYY'
              )
            : '-',
          type: item?.beatPlanSchedules?.[i]?.scheduleStatus || '-',
          taskStatus: item?.beatPlanSchedules?.[i]?.upload_status
            ? getTaskTag(item?.beatPlanSchedules?.[i]?.upload_status)
            : '',
          reason: (
            <div
              style={{
                maxWidth: 200,
                fontSize: 12,
                ...theme.fontConfig.regular,
              }}
            >
              {item?.beatPlanSchedules?.[i]?.mdmerror?.message ?? '-'}
            </div>
          ),
          customers: item?.beatPlanSchedules?.[i]?.customerName ? (
            <Chips tags={customerChips} />
          ) : (
            '-'
          ),
          routes: item?.beatPlanSchedules?.[i]?.routeName ? (
            <Chips tags={routeChips} />
          ) : (
            '-'
          ),
          mappingStatus: null,
        });
        rowToColIndexToRender.set(columnData.length - 1, columnsToBeRendered);
      }
    });
    return { columnData, rowIndexToRowSpanCount, rowToColIndexToRender };
  };

  const calculateWarningInfo = () => {
    let foundCount = 0;
    let newCreatedCount = 0;
    let notFoundCount = 0;
    getBeatplansPreviewAPIResponse?.data?.records?.forEach((item) => {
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
    return getBeatplansPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getBeatplansPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  const firstButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getBeatplansPreviewAPIResponse?.data?.records?.length === 0 ||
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
    getBeatplansPreviewAPIResponse,
    erpBatchStatus,
    isLastPage,
    updateRecordAPIResponse,
  ]);

  const secondButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getBeatplansPreviewAPIResponse?.data?.records?.length === 0 ||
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
    getBeatplansPreviewAPIResponse,
    erpBatchStatus,
    updateRecordAPIResponse,
    isLastPage,
  ]);

  const progressBar = useMemo(() => {
    return erpBatchStatus === 'COMPLETED' ||
      getBeatplansPreviewAPIResponse?.data?.records?.length === 0
      ? undefined
      : {
          totalValue: getBeatplansPreviewAPIResponse?.data?.records?.length,
          mappedValue: mappedValue,
        };
  }, [erpBatchStatus, getBeatplansPreviewAPIResponse, mappedValue]);

  useEffect(() => {
    if (uploadBatchId) {
      const mapping_status = appliedFilters?.listInputItem?.['Sync Status']
        ?.filter((item) => {
          return item?.selected;
        })
        ?.map((item) => item?.id?.toString());
      // const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      // const selectedFilter = taskStatus.find((item) => item?.selected);
      getBeatPlansPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: MasterEnum.BEATPLAN_MASTER,
          pageNo: pageNo,
          pageSize: pageSize,
          searchKey,
          ...(selectedTab !== 0 ? { uploadStatus: tabs[selectedTab] } : {}),
        },
        body: {
          in: {
            mapping_status,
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

        // Configure and download CSV using export-to-csv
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
  const { columnData, rowIndexToRowSpanCount, rowToColIndexToRender } =
    getColumnData();
  return {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getBeatplansPreviewAPIResponse,
    columns,
    columnData,
    rowIndexToRowSpanCount,
    rowToColIndexToRender,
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
    columnIndicesAllowedToBeSpanned,
    searchKey,
    tabs,
    selectedTab,
    setSelectedTab,
    getUploadedFileData,
  };
};
