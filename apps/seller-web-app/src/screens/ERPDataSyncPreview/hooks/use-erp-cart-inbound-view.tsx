import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  BulkImportDataRecord,
  BulkImportStatus,
  ErrorVariants,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getSearchKey,
  showToast,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { TextPair, confirmModalDataCustomer } from '@zonofi/seller-erp-stack';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import { useSearchParams } from 'react-router-dom';
import moment from 'moment';
import { getTaskTag } from './getTaskStatus';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import { startCase } from 'lodash';
import { getData as getParsedData } from '../utils/utils';

export const useErpCartInboundView = (
  onContinue,
  uploadBatchId,
  isLastPage
) => {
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
  const [getOrdersPreviewAPI, getOrdersPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [tabs, setTabs] = useState(['All']);
  const [selectedTab, setSelectedTab] = useState(0);

  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();
  // CSV export using export-to-csv
  const headers: any = {};

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const columnConfig = useAppSelector(getConfigByTableKey('bulkOrderUpload'));

  const tempConfig = useMemo(() => {
    if (
      erpBatchStatus !== BulkImportStatus.COMPLETED &&
      erpBatchStatus !== BulkImportStatus.FAILED &&
      erpBatchStatus !== BulkImportStatus.CONFIRMED &&
      erpBatchStatus !== BulkImportStatus.PROCESSING
    ) {
      const { taskStatus, reason, ...rest } = columnConfig;
      return rest;
    }
    return columnConfig;
  }, [erpBatchStatus]);

  const columns = useReactTableCell(
    tempConfig,
    () => {},
    '',
    () => {},
    ''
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
    return getOrdersPreviewAPIResponse?.data?.records?.map((item, index) => {
      const sNo = getOrdersPreviewAPIResponse?.data?.startRecord + index;
      let skuCount = 0;
      try {
        skuCount = JSON.parse(item?.itemList)?.length;
      } catch (error) {
        console.log(error);
      }
      return {
        sNo: sNo,
        orderedDate: item?.order_date
          ? moment(item?.order_date).format('DD-MM-YYYY')
          : '-',
        orderNo: {
          title: item?.refOrderNumber || '<Not Available>',
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: {
          companyName: item?.CompanyName || item?.customerName || '-',
          profilePic: '',
          name: item?.customerName || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 25,
        },
        skuCount: skuCount,
        netOrderValue: item?.totalOrderValue
          ? getFormattedAmount(item?.totalOrderValue)
          : '-',
        tags: item?.tag
          ? item?.tag === 'AM' || item?.tag?.toLocaleLowerCase() === 'morning'
            ? 'Morning'
            : item?.tag === 'PM' || item?.tag?.toLocaleLowerCase() === 'evening'
              ? 'Evening'
              : item?.tag
          : '-',
        taskStatus: item?.upload_status ? getTaskTag(item?.upload_status) : '',
      };
    });
  };

  const calculateWarningInfo = () => {
    let foundCount = 0;
    let newCreatedCount = 0;
    let notFoundCount = 0;
    getOrdersPreviewAPIResponse?.data?.records?.forEach((item) => {
      let isEdited = editedRecords?.[item?.id];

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
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getOrdersPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  const isBatchEditable = useMemo(() => {
    if (
      getOrdersPreviewAPIResponse?.data?.status === BulkImportStatus.ANALYSED
    ) {
      return true;
    }
    return false;
  }, [getOrdersPreviewAPIResponse]);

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
          entity: 'CART_INBOUND',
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
    if (getOrdersPreviewAPIResponse.isSuccess) {
      setTabs([
        'All',
        ...(getOrdersPreviewAPIResponse?.data?.upload_status || []),
      ]);
    }
  }, [getOrdersPreviewAPIResponse]);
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
    tabs,
    selectedTab,
    setSelectedTab,
    getUploadedFileData,
  };
};
