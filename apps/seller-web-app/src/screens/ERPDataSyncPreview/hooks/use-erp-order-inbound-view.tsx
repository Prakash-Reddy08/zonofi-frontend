import React, { useEffect, useMemo, useState } from 'react';
import {
  BulkImportDataRecord,
  BulkImportStatus,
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
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  MappingStatusTag,
  TextPair,
  confirmModalDataCustomer,
} from '@zonofi/seller-erp-stack';
import { SHARED_SVGS } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import { useSearchParams } from 'react-router-dom';
import { getTaskTag } from './getTaskStatus';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import { getData as getParsedData } from '../utils/utils';
import { ERPDataSyncOrderInboundConfig } from '../configs/order-inbound';
import moment from 'moment';

export const useErpOrderInboundView = (
  onContinue,
  uploadBatchId,
  isLastPage
) => {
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

  const [getOrdersPreviewAPI, getOrdersPreviewAPIResponse] =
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
      getOrdersPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getOrdersPreviewAPIResponse]);

  const isAllChecked = useMemo(() => {
    let res = true;
    for (
      let i = 0;
      i < getOrdersPreviewAPIResponse?.data?.records?.length;
      i++
    ) {
      const element = getOrdersPreviewAPIResponse?.data?.records?.[i];
      const isEdited = editedRecords?.[element?.id];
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
  }, [getOrdersPreviewAPIResponse, editedRecords]);

  const selectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.TRIALBALANCE_MASTER,
        selectAll: true,
      },
    });
  };

  const unselectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: MasterEnum.TRIALBALANCE_MASTER,
        selectAll: false,
      },
    });
  };
  const tempConfig = useMemo(() => {
    const temp: Record<any, ColumnConfig> = {
      ...ERPDataSyncOrderInboundConfig,
      updateData: {
        ...ERPDataSyncOrderInboundConfig.updateData,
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
    const originalRecord = getOrdersPreviewAPIResponse?.data?.records?.filter(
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

  const getColumnData = () => {
    const tableList = [];

    getOrdersPreviewAPIResponse?.data?.records?.forEach((item, index) => {
      const isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }
      const sNo = getOrdersPreviewAPIResponse?.data?.startRecord + index;

      tableList?.push({
        sNo: sNo,
        updateData: renderCheckbox(item, false),
        rowType: 'parent',
        orderDate: item?.orderDate
          ? moment(item?.orderDate).format('DD-MM-YYYY')
          : '-',
        customerName: item?.customerName || item?.customerId || '-',
        refOrderNumber: item?.refOrderNumber,
        sku: '-',
        title: '-',
        qty: '-',
        price: '-',
        discount: '-',
        mappingStatus: (
          <MappingStatusTag status={item?.mapping_status} entity="ORDER" />
        ),
        reason: (
          <div
            style={{
              maxWidth: 200,
              color: '#D14343',
            }}
            className="seller-font-size-small primary-font-regular"
          >
            {item?.mdmerror?.message ?? '-'}
          </div>
        ),
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
      });
      try {
        (item?.orderItems || [])?.forEach((product) => {
          let discount = '-';

          if (product?.discount && product?.discountType) {
            if (product?.discountType === 'direct') {
              discount = getFormattedAmount(Number(product?.discount), true);
            } else {
              discount = `${product?.discount}%`;
            }
          }

          tableList?.push({
            rowType: 'child',
            orderDate: '',
            updateData: '',
            customerName: '',
            refOrderNumber: '',
            sku: product?.productSku || '-',
            title: product?.productName || '-',
            qty: product?.quantity || '-',
            price: product?.unitPrice
              ? getFormattedAmount(Number(product?.unitPrice), true)
              : '-',
            discount: discount,
            mappingStatus: (
              <MappingStatusTag
                status={product?.mapping_status}
                entity="ORDER"
              />
            ),
            reason: (
              <div
                style={{
                  maxWidth: 200,
                  color: '#D14343',
                }}
                className="seller-font-size-small primary-font-regular"
              >
                {product?.mdmerror?.message ?? '-'}
              </div>
            ),
            taskStatus: '',
          });
        });
      } catch (error) {
        console.log(error);
      }
    });

    console.log('tableList: ', tableList);

    return tableList?.map((item, index) => {
      return {
        sNo: item?.rowType === 'parent' ? item?.sNo : '',
        updateData: item?.rowType === 'parent' ? item?.updateData : '',
        orderDate: item?.orderDate,
        customerName: item?.customerName,
        refOrderNumber: item?.refOrderNumber,
        sku: item?.sku,
        title: item?.title,
        qty: item?.qty,
        price: item?.price,
        discount: item?.discount,
        reason: item?.reason,
        taskStatus: item?.taskStatus,
        mappingStatus: item?.mappingStatus,
      };
    });
  };

  const calculateWarningInfo = () => {
    let foundCount = 0;
    let newCreatedCount = 0;
    let notFoundCount = 0;
    getOrdersPreviewAPIResponse?.data?.records?.forEach((item) => {
      const isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }
      if (item?.mapping_status === 'MAPPING_FOUND') {
        foundCount += 1;
      } else if (item?.mapping_status === 'NEW') {
        newCreatedCount += 1;
      } else if (item?.mapping_status === 'MAPPING_NOT_FOUND') {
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
    return getOrdersPreviewAPIResponse?.data?.records?.filter((i) => {
      const isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getOrdersPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  const firstButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getOrdersPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      if (isLastPage) {
        return undefined;
      } else {
        return 'Next';
      }
    } else {
      if (updateRecordAPIResponse?.isLoading) {
        return 'Please Wait...';
      } else {
        return 'Skip';
      }
    }
  }, [
    getOrdersPreviewAPIResponse,
    erpBatchStatus,
    isLastPage,
    updateRecordAPIResponse,
    isBatchEditable,
  ]);

  const secondButtonText = useMemo(() => {
    if (
      erpBatchStatus === 'COMPLETED' ||
      getOrdersPreviewAPIResponse?.data?.records?.length === 0 ||
      !isBatchEditable
    ) {
      return undefined;
    } else {
      if (updateRecordAPIResponse?.isLoading) {
        return 'Please Wait...';
      } else {
        if (isLastPage) {
          return 'Done';
        } else {
          return 'Confirm & Continue';
        }
      }
    }
  }, [
    getOrdersPreviewAPIResponse,
    erpBatchStatus,
    updateRecordAPIResponse,
    isLastPage,
    isBatchEditable,
  ]);

  const progressBar = useMemo(() => {
    return erpBatchStatus === 'COMPLETED' ||
      getOrdersPreviewAPIResponse?.data?.records?.length === 0
      ? undefined
      : {
          totalValue: getOrdersPreviewAPIResponse?.data?.records?.length,
          mappedValue: mappedValue,
        };
  }, [erpBatchStatus, getOrdersPreviewAPIResponse, mappedValue]);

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
      getOrdersPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'ORDER_INBOUND',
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
    if (getOrdersPreviewAPIResponse.isSuccess) {
      setTabs([
        'All',
        ...(getOrdersPreviewAPIResponse?.data?.upload_status || []),
      ]);
    }
  }, [getOrdersPreviewAPIResponse]);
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
    getOrdersPreviewAPIResponse,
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
    searchKey,
    getUploadedFileData,
    tabs,
    selectedTab,
    setSelectedTab,
  };
};
