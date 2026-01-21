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
  BulkRecordMappingStatus,
  ColumnConfig,
  ERPMappingSuggested,
  ErrorVariants,
  ListErpUploadsStatus,
  MasterEnum,
  ProductVariants,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  showToast,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
  useUpdateProcessingStatusMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncProductConfig } from '../configs/products';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import { getTaskTag } from './getTaskStatus';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import {
  confirmModalDataProduct,
  DropDown,
  MappingStatusTag,
  TextPair,
} from '@zonofi/seller-erp-stack';
import { getData } from '../utils/utils';

export const useErpProductView = (
  onContinue,
  uploadBatchId,
  erpBatchStatus,
  isLastPage
) => {
  const { theme } = useContext(ThemeContext);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [openProductListDrawer, setOpenProductListDrawer] = useState<{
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
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [getProductsPreviewAPI, getProductsPreviewAPIResponse] =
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
    for (
      let i = 0;
      i < getProductsPreviewAPIResponse?.data?.records?.length;
      i++
    ) {
      const element = getProductsPreviewAPIResponse?.data?.records?.[i];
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
  }, [getProductsPreviewAPIResponse, editedRecords]);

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
        entity: MasterEnum.PRODUCT_MASTER,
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
        entity: MasterEnum.PRODUCT_MASTER,
        selectAll: false,
      },
    });
  };

  const tempConfig = useMemo(() => {
    let temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncProductConfig,
      updateData: {
        ...ERPDataSyncProductConfig.updateData,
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
        const mapping_status =
          value?.mapping_status === 'NEW'
            ? 'MANUALLY_MAPPED'
            : value?.mapping_status;
        return {
          id: value?.id,
          parentSku: value?.parentSku,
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
    const originalRecord = getProductsPreviewAPIResponse?.data?.records?.filter(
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

  const getProductDetails = (
    item: BulkImportDataRecord,
    isMapped: boolean,
    mappedTo: ERPMappingSuggested
  ) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {item?.name}
        </span>
        <DropDown
          master="Products"
          disabled={!isBatchEditable || item?.mapping_status === 'EXISTING'}
          selectedValue={
            isMapped
              ? mappedTo?.name
              : item?.mapping_status === 'NEW'
                ? 'Create as New Product'
                : 'Add as new or select existing product'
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
            onSelectRecommendedProduct(option?.id, item);
          }}
          hideAvatar={true}
          showCreateNew={true}
          showViewAll={true}
          onClickCreateNew={() => {
            onSelectCreateNew(item);
          }}
          onClickViewAll={() => {
            setOpenProductListDrawer({
              open: true,
              editingRecord: item,
            });
          }}
          options={
            (item?.mapping_suggested &&
              item?.mapping_suggested
                ?.filter(
                  (i) => i?.productId?.toString() !== item?.mapping_selected
                )
                ?.map((option) => ({
                  id: option?.productId?.toString(),
                  text1: option?.name,
                  text2: `sku: ${option?.sku}`,
                }))) ||
            []
          }
          optionsCustomClass="drop-down-option-item-column"
        />
      </div>
    );
  };

  const renderCheckbox = (item: BulkImportDataRecord, disabled: boolean) => {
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

  const getPrice = (text1: number, text2?: number) => {
    return (
      <TextPair
        firstText={getFormattedAmount(text1, true)}
        secondText={(text2 && getFormattedAmount(text2, true)) || ''}
      />
    );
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
    verifyAndUpdate(temp);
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

  const onSelectRecommendedProduct = (
    selectedProductId: string,
    recordToUpdateTo: BulkImportDataRecord
  ) => {
    let temp = recordToUpdateTo;
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_selected: selectedProductId,
      mapping_criteria: {
        criteria: originalStatuses[recordToUpdateTo?.id]?.criteria,
      },
      mapping_status: originalStatuses[recordToUpdateTo?.id]?.status,
    };
    verifyAndUpdate(temp);
  };

  const onSelectProduct = (product: ProductVariants) => {
    let temp = { ...openProductListDrawer?.editingRecord };

    const newSuggestedProduct = {
      productId: product?.id,
      name: product?.name,
      sku: product?.sku,
      buyingPrice: product?.price,
      sellingPrice: product?.PTR,
    };
    temp = {
      ...temp,
      original_mapping_status: temp?.mapping_status,
      mapping_status: 'MAPPING_FOUND',
      mapping_criteria: {
        criteria: null,
      },
      mapping_selected: product?.id?.toString(),
      mapping_suggested: [
        ...(temp?.mapping_suggested || []),
        { ...newSuggestedProduct },
      ],
    };

    verifyAndUpdate(temp);

    setOpenProductListDrawer({
      open: false,
      editingRecord: null,
    });
  };

  const getColumnData = useCallback(() => {
    return getProductsPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isMapped = false;
      let mappedTo: ERPMappingSuggested = null;
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      if (item?.mapping_selected && item?.mapping_selected?.length !== 0) {
        isMapped = true;
        mappedTo = item?.mapping_suggested?.filter(
          (i) => i?.productId?.toString() === item?.mapping_selected
        )?.[0];
      }

      return {
        sNo: getProductsPreviewAPIResponse?.data?.startRecord + index,
        updateData: renderCheckbox(item, false),
        productName: getProductDetails(item, isMapped, mappedTo),
        sku: (
          <TextPair
            firstText={item?.productVariants_sku}
            secondText={isMapped ? mappedTo?.sku : 'N/A'}
          />
        ),
        sellingPrice: getPrice(
          item?.productVariants_listPrice,
          isMapped ? mappedTo?.buyingPrice || 0 : 0
        ),
        margin: getPrice(0, 0),
        packSize: (
          <TextPair
            firstText={item?.productVariants_packSize?.toString() || '-'}
            secondText={mappedTo?.packSize?.toString() || ''}
          />
        ),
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
              overflowWrap: 'break-word',
            }}
          >
            {item?.mdmerror?.message ?? '-'}
          </div>
        ),
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
      };
    });
  }, [getProductsPreviewAPIResponse, editedRecords]);

  const calculateWarningInfo = () => {
    const counts = getProductsPreviewAPIResponse?.data?.mappingStatusAndCounts;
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
    //   let isEdited = editedRecords?.[item?.id];

    //   if (isEdited) {
    //     item = editedRecords[item?.id];
    //   }
    //   if (item?.toBeProcessed) {
    //     if (item?.mapping_status === 'EXISTING') {
    //       foundCount += 1;
    //     } else if (item?.mapping_status === 'MAPPING_FOUND') {
    //       updateRecordCount += 1;
    //     } else if (
    //       item?.mapping_status === 'MAPPING_NOT_FOUND' ||
    //       item?.mapping_status === 'NEW'
    //     ) {
    //       newCreatedCount += 1;
    //     } else if (item?.mapping_status === 'MAPPED_PARTIALLY') {
    //       partialCount += 1;
    //     }
    //   }
    // });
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
        {confirmModalDataProduct.map((item) => {
          const count = counts[item?.key];
          if (count !== 0) {
            return (
              <div className="erp-confirmation-modal-section">
                <img
                  alt="img"
                  src={item.img}
                  width={18}
                  height={18}
                  style={{
                    padding: '6px',
                    borderRadius: '50%',
                    backgroundColor: item.bgColor,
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
    return getProductsPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getProductsPreviewAPIResponse, editedRecords]);

  const disableConfirmBtn = useMemo(() => {
    // let processedAnyRecord = true;
    // for (let item of getProductsPreviewAPIResponse?.data?.records || []) {
    //   if (editedRecords[item?.id]) {
    //     item = editedRecords[item?.id];
    //   }
    //   if (item?.toBeProcessed) {
    //     processedAnyRecord = false;
    //     break;
    //   }
    // }
    // return processedAnyRecord;
    return false;
  }, [editedRecords, getProductsPreviewAPIResponse]);

  const firstButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getProductsPreviewAPIResponse?.data?.records?.length === 0 ||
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
    getProductsPreviewAPIResponse,
    isLastPage,
    updateRecordAPIResponse,
  ]);

  const secondButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getProductsPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      return undefined;
    } else if (isLastPage) {
      return 'Done';
    } else {
      return 'Confirm & Continue';
    }
  }, [erpBatchStatus, isLastPage, getProductsPreviewAPIResponse]);

  const progressBar = useMemo(() => {
    return erpBatchStatus === 'COMPLETED' ||
      getProductsPreviewAPIResponse?.data?.records?.length === 0
      ? undefined
      : {
          totalValue: getProductsPreviewAPIResponse?.data?.records?.length,
          mappedValue: mappedValue,
        };
  }, [erpBatchStatus, getProductsPreviewAPIResponse, mappedValue]);

  useEffect(() => {
    if (uploadBatchId) {
      const mapping_status = appliedFilters?.listInputItem?.['Sync Status']
        ?.filter((item) => {
          return item?.selected;
        })
        ?.map((item) => item?.id?.toString());
      // const taskStatus = appliedFilters?.listInputItem?.['Task Status'] || [];
      // const selectedFilter = taskStatus.find((item) => item?.selected);
      getProductsPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'PRODUCT_MASTER',
          pageNo: pageNo,
          pageSize: pageSize,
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
    updateProcessingStatusAPIResponse,
    selectedTab,
  ]);

  useEffect(() => {
    if (getProductsPreviewAPIResponse?.isSuccess) {
      let temp = {};
      getProductsPreviewAPIResponse?.data?.records?.forEach((item) => {
        temp[item?.id] = {
          status: item?.mapping_status,
          criteria: item?.mapping_criteria?.criteria,
        };
      });
      setOriginalStatuses((prevState) => {
        return {
          ...prevState,
          ...temp,
        };
      });
    }
  }, [getProductsPreviewAPIResponse]);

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
    if (getProductsPreviewAPIResponse.isSuccess) {
      setTabs([
        'All',
        ...(getProductsPreviewAPIResponse?.data?.upload_status || []),
      ]);
    }
  }, [getProductsPreviewAPIResponse]);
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

        const newArr = getData(fileDataResponse?.data?.entity, data) ?? [];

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

  return {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getProductsPreviewAPIResponse,
    columns,
    getColumnData,
    mappedValue,
    openProductListDrawer,
    setOpenProductListDrawer,
    openConfirmationModal,
    setOpenConfirmationModal,
    disableConfirmBtn,
    onSelectProduct,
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
    selectedTab,
    setSelectedTab,
    tabs,
  };
};
