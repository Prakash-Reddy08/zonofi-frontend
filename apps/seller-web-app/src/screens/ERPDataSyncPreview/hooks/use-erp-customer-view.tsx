import {
  BulkImportDataRecord,
  BulkImportStatus,
  BulkRecordMappingStatus,
  ColumnConfig,
  CustomerData,
  ERPMappingSuggested,
  ErrorVariants,
  ListErpUploadsStatus,
  MasterEnum,
  SiftScreenEnum,
  dispatch,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getSearchKey,
  showToast,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useUpdateProcessingStatusMutation,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import {
  DropDown,
  MappingStatusTag,
  TextPair,
  confirmModalDataCustomer,
} from '@zonofi/seller-erp-stack';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { getTaskTag } from './getTaskStatus';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import { getData as getParsedData } from '../utils/utils';

export const useErpCustomerView = (
  onContinue,
  uploadBatchId,
  erpBatchStatus,
  isLastPage
) => {
  const { theme } = useContext(ThemeContext);

  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const appliedSiftFilters = useAppSelector(getAppliedFilters);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [originalStatuses, setOriginalStatuses] = useState<
    Record<
      string,
      {
        status: BulkRecordMappingStatus;
        criteria: string;
      }
    >
  >();
  const [openCustomerListDrawer, setOpenCustomerListDrawer] = useState<{
    open: boolean;
    editingRecord: BulkImportDataRecord;
  }>({
    open: false,
    editingRecord: null,
  });
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [getCustomersPreviewAPI, getCustomersPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [updateProcessingStatusAPI, updateProcessingStatusAPIResponse] =
    useUpdateProcessingStatusMutation();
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
          phone: value?.phone,
          distributorCode: value?.distributorCode,
          customerDetails_companyName: value?.customerDetails_companyName,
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
    const originalRecord =
      getCustomersPreviewAPIResponse?.data?.records?.filter(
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

  const getFirmNameWithDropdown = (
    item: BulkImportDataRecord,
    isMapped: boolean,
    mappedTo: ERPMappingSuggested
  ) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {item?.customerDetails_companyName}
        </span>
        <DropDown
          master="Customers"
          disabled={!isBatchEditable || item?.mapping_status === 'EXISTING'}
          selectedValue={
            isMapped
              ? mappedTo?.firmName
              : item?.mapping_status === 'NEW'
                ? 'Create as New Customer'
                : 'Add as new or select existing customer'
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
            onSelectRecommendedCustomer(option?.id, item);
          }}
          showViewAll={true}
          showCreateNew={true}
          onClickViewAll={() => {
            setOpenCustomerListDrawer({
              open: true,
              editingRecord: item,
            });
          }}
          onClickCreateNew={() => {
            onSelectCreateNew(item);
          }}
          options={
            (item?.mapping_suggested &&
              item?.mapping_suggested
                ?.filter((i) => i?.inviteId !== item?.mapping_selected)
                ?.map((option) => ({
                  id: option?.inviteId,
                  text1: option?.firmName,
                  text2: '+' + option?.phone,
                }))) ||
            []
          }
        />
      </div>
    );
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
            fontSize: 12,
            ...theme.fontConfig.italic,
          }}
        >
          We will add as new customer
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
    verifyAndUpdate(temp);
  };

  const selectAll = () => {
    // let temp = getCustomersPreviewAPIResponse?.data?.records?.map((i) => {
    //   return {
    //     ...i,
    //     toBeProcessed: true,
    //   };
    // });
    // let tempEditedRecords = {};

    // temp?.forEach((i) => {
    //   tempEditedRecords[i?.id] = i;
    // });
    // setEditedRecords((prevState) => {
    //   return { ...prevState, ...tempEditedRecords };
    // });
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.CUSTOMER_MASTER,
        selectAll: true,
      },
    });
  };

  const unselectAll = () => {
    // let temp = getCustomersPreviewAPIResponse?.data?.records?.map((i) => {
    //   return {
    //     ...i,
    //     toBeProcessed: false,
    //   };
    // });
    // let tempEditedRecords = {};

    // temp?.forEach((i) => {
    //   tempEditedRecords[i?.id] = i;
    // });
    // setEditedRecords((prevState) => {
    //   return { ...prevState, ...tempEditedRecords };
    // });
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.CUSTOMER_MASTER,
        selectAll: false,
      },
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

  const onSelectRecommendedCustomer = (
    selectedCustomerInviteId: string,
    recordToUpdateTo: BulkImportDataRecord
  ) => {
    let temp = recordToUpdateTo;
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_selected: selectedCustomerInviteId,
      mapping_criteria: {
        criteria: originalStatuses[recordToUpdateTo?.id]?.criteria,
      },
      mapping_status: originalStatuses[recordToUpdateTo?.id]?.status,
    };
    verifyAndUpdate(temp);
  };

  const onSelectCustomer = (customer: CustomerData) => {
    let temp = { ...openCustomerListDrawer?.editingRecord };

    const newSuggestedCustomer = {
      name: customer?.name,
      gstin: customer?.gstin,
      phone: customer?.phone,
      firmName: customer?.companyName,
      inviteId: customer?.id,
      distributorCode: customer?.distributorCode,
    };
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_status: 'MAPPING_FOUND',
      mapping_criteria: {
        criteria: null,
      },
      mapping_selected: customer?.id,
      mapping_suggested: [
        ...(temp?.mapping_suggested || []),
        { ...newSuggestedCustomer },
      ],
    };

    verifyAndUpdate(temp);

    setOpenCustomerListDrawer({
      open: false,
      editingRecord: null,
    });
  };

  const getData = useCallback(() => {
    return getCustomersPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isMapped = false;
      let mappedTo: ERPMappingSuggested = null;
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      if (item?.mapping_selected && item?.mapping_selected?.length !== 0) {
        isMapped = true;
        mappedTo = item?.mapping_suggested?.filter(
          (i) => i?.inviteId === item?.mapping_selected
        )?.[0];
      }

      return {
        sNo: getCustomersPreviewAPIResponse?.data?.startRecord + index,
        updateData: renderCheckbox(item),
        firmName: getFirmNameWithDropdown(item, isMapped, mappedTo),
        customerId: (
          <TextPair
            firstText={
              item?.distributorCode || item.customerDetails_distributorCode
            }
            secondText={isMapped ? mappedTo?.distributorCode : 'N/A'}
          />
        ),
        phone: (
          <TextPair
            firstText={item?.phone ? '+' + item?.phone : 'N/A'}
            secondText={isMapped ? '+' + mappedTo?.phone : 'N/A'}
          />
        ),
        name: (
          <TextPair
            firstText={item?.customerDetails_name || 'N/A'}
            secondText={isMapped ? mappedTo?.name : 'N/A'}
          />
        ),
        gst: (
          <TextPair
            firstText={item?.customerDetails_gstin || 'N/A'}
            secondText={isMapped ? mappedTo?.gstin : 'N/A'}
          />
        ),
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
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
      };
    });
  }, [getCustomersPreviewAPIResponse, editedRecords]);

  const calculateWarningInfo = () => {
    const counts = getCustomersPreviewAPIResponse?.data?.mappingStatusAndCounts;
    let updateRecordCount = counts?.MAPPING_FOUND;
    let foundCount = counts?.EXISTING;
    let newCreatedCount = counts?.MAPPING_NOT_FOUND + counts?.null;
    let partialCount = counts?.MAPPED_PARTIALLY;

    if (Object.keys(editedRecords)?.length !== 0) {
      Object.keys(editedRecords)?.map((key) => {
        const item = editedRecords[key];
        if (originalStatuses[item?.id]?.status === 'MAPPING_FOUND') {
          updateRecordCount -= 1;
        } else if (
          originalStatuses[item?.id]?.status === 'MAPPING_NOT_FOUND' ||
          originalStatuses[item?.id]?.status === 'NEW'
        ) {
          newCreatedCount -= 1;
        } else if (originalStatuses[item?.id]?.status === 'MAPPED_PARTIALLY') {
          partialCount -= 1;
        }
        if (item?.toBeProcessed) {
          if (item?.mapping_status === 'MAPPING_FOUND') {
            updateRecordCount += 1;
          } else if (
            item?.mapping_status === 'MAPPING_NOT_FOUND' ||
            item?.mapping_status === 'NEW'
          ) {
            newCreatedCount += 1;
          } else if (item?.mapping_status === 'MAPPED_PARTIALLY') {
            partialCount += 1;
          }
        }
      });
    }

    return { foundCount, newCreatedCount, updateRecordCount, partialCount };
  };

  const ConfirmModalContent = () => {
    const { foundCount, newCreatedCount, updateRecordCount, partialCount } =
      calculateWarningInfo();
    const counts = {
      found: foundCount,
      new: newCreatedCount,
      update: updateRecordCount,
      notFound: 0,
      partial: partialCount,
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
    if (erpBatchStatus === 'COMPLETED' || !isBatchEditable) {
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

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  const mappedValue = useMemo(() => {
    return getCustomersPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getCustomersPreviewAPIResponse, editedRecords]);

  const isBatchEditable = useMemo(() => {
    if (
      getCustomersPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getCustomersPreviewAPIResponse]);

  const firstButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getCustomersPreviewAPIResponse?.data?.records?.length === 0 ||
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
    erpBatchStatus,
    getCustomersPreviewAPIResponse,
    isLastPage,
    updateRecordAPIResponse,
  ]);

  const secondButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getCustomersPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      return undefined;
    } else if (isLastPage) {
      return 'Done';
    } else {
      return 'Confirm & Continue';
    }
  }, [erpBatchStatus, isLastPage, getCustomersPreviewAPIResponse]);

  const progressBar = useMemo(() => {
    return erpBatchStatus === 'COMPLETED' ||
      getCustomersPreviewAPIResponse?.data?.records?.length === 0
      ? undefined
      : {
          totalValue: getCustomersPreviewAPIResponse?.data?.records?.length,
          mappedValue: mappedValue,
        };
  }, [erpBatchStatus, getCustomersPreviewAPIResponse, mappedValue]);

  const isAllChecked = useMemo(() => {
    let res = true;
    for (
      let i = 0;
      i < getCustomersPreviewAPIResponse?.data?.records?.length;
      i++
    ) {
      const element = getCustomersPreviewAPIResponse?.data?.records?.[i];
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
  }, [getCustomersPreviewAPIResponse, editedRecords]);

  const tempConfig = useMemo(() => {
    let temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncCustomersConfig,
      updateData: {
        ...ERPDataSyncCustomersConfig.updateData,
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

  useEffect(() => {
    if (uploadBatchId) {
      const mapping_status = appliedFilters?.listInputItem?.['Sync Status']
        ?.filter((item) => {
          return item?.selected;
        })
        ?.map((item) => item?.id?.toString());
      // const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      // const selectedFilter = taskStatus.find((item) => item?.selected);
      getCustomersPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'CUSTOMER_MASTER',
          pageNo,
          pageSize,
          searchKey,
          ...(selectedTab !== 0 ? { uploadStatus: tabs[selectedTab] } : {}),
        },
        body: {
          in: {
            mapping_status: mapping_status,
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
    appliedSiftFilters,
    updateProcessingStatusAPIResponse,
    selectedTab,
  ]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      setOpenConfirmationModal(false);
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
    if (getCustomersPreviewAPIResponse?.isSuccess) {
      let temp = {};
      getCustomersPreviewAPIResponse?.data?.records?.forEach((item) => {
        temp[item?.id] = {
          status: item?.mapping_status,
          criteria: item?.mapping_criteria?.criteria,
        };
      });
      setTabs([
        'All',
        ...(getCustomersPreviewAPIResponse?.data?.upload_status || []),
      ]);
      setOriginalStatuses((prevState) => {
        return {
          ...prevState,
          ...temp,
        };
      });
    }
  }, [getCustomersPreviewAPIResponse]);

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
  console.log('originalStatuses: ', originalStatuses);

  return {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getCustomersPreviewAPIResponse,
    columns,
    getData,
    mappedValue,
    openCustomerListDrawer,
    setOpenCustomerListDrawer,
    openConfirmationModal,
    setOpenConfirmationModal,
    onSelectCustomer,
    ConfirmModalContent,
    isModalBtnDisable,
    onConfirm,
    updateRecordAPIResponse,
    firstButtonText,
    secondButtonText,
    progressBar,
    onClickFirstButton,
    searchKey,
    getUploadedFileData,
    tabs,
    selectedTab,
    setSelectedTab,
  };
};
