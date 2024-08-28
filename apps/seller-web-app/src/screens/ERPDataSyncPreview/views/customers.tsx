import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { MappingStatusTag } from './mapping-status-tag';
import { DropDown } from './drop-down';
import { confirmModalDataCustomer } from './modalData';
import './views.scss';
import TextPair from './text-pair';
import {
  BulkImportDataRecord,
  CustomerData,
  ERPMappingSuggested,
  ErrorVariants,
  dispatch,
  showToast,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { CustomerListDrawer } from '@zonofi/commerce-customers-stack';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';

interface CustomersProps {
  onContinue: () => any;
  uploadBatchId: string;
}

export const Customers: React.FC<CustomersProps> = ({
  onContinue,
  uploadBatchId,
}) => {
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const { theme } = useContext(ThemeContext);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [openCustomerListDrawer, setOpenCustomerListDrawer] = useState<{
    open: boolean;
    editingRecord: BulkImportDataRecord;
  }>({
    open: false,
    editingRecord: null,
  });
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [isSkip, setIsSkip] = useState(false);
  const [getCustomersPreviewAPI, getCustomersPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const columns = useReactTableCell(
    ERPDataSyncCustomersConfig,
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

  const onSkip = () => {
    if (erpBatchStatus === 'COMPLETED') {
      onContinue();
    } else {
      setIsSkip(true);
      updateRecordAPI({
        uploadBatchId,
        body: [],
        params: {
          isConfirmed: false,
        },
      });
    }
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
          disabled={
            erpBatchStatus === 'COMPLETED' ||
            item?.mapping_status === 'EXISTING'
          }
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
                  text2:
                    '+91 ' + option?.phone?.slice(3, option?.phone?.length),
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
    if (erpBatchStatus !== 'COMPLETED' && item?.mapping_status !== 'EXISTING') {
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

  const onSelectCreateNew = (recordToUpdate: BulkImportDataRecord) => {
    let temp = recordToUpdate;
    temp = {
      ...temp,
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
      mapping_selected: selectedCustomerInviteId,
      mapping_criteria: {
        criteria: null,
      },
      mapping_status: null,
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
            firstText={
              item?.phone
                ? '+91 ' + item?.phone?.slice(3, item?.phone?.length)
                : 'N/A'
            }
            secondText={
              isMapped
                ? '+91 ' + mappedTo?.phone?.slice(3, mappedTo?.phone?.length)
                : 'N/A'
            }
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
      };
    });
  }, [getCustomersPreviewAPIResponse, editedRecords]);

  const calculateWarningInfo = () => {
    let updateRecordCount = 0;
    let foundCount = 0;
    let newCreatedCount = 0;
    let partialCount = 0;
    getCustomersPreviewAPIResponse?.data?.records?.forEach((item) => {
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }
      if (item?.toBeProcessed) {
        if (item?.mapping_status === 'EXISTING') {
          foundCount += 1;
        } else if (item?.mapping_status === 'MAPPING_FOUND') {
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

  const disableConfirmBtn = useMemo(() => {
    // let processedAnyRecord = true;
    // for (let item of getCustomersPreviewAPIResponse?.data?.records || []) {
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
  }, [editedRecords, getCustomersPreviewAPIResponse]);

  useEffect(() => {
    if (uploadBatchId) {
      getCustomersPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'CUSTOMER_MASTER',
          pageNo: pageNo,
          pageSize: pageSize,
        },
      });
    }
  }, [uploadBatchId, pageNo, pageSize]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      setOpenConfirmationModal(false);
      setIsSkip(false);
      onContinue();
    } else if (updateRecordAPIResponse?.isError) {
      setIsSkip(false);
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

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          left={['heading']}
          right={['pagination']}
          pagination={{
            startRecord: getCustomersPreviewAPIResponse?.data?.startRecord ?? 0,
            endRecord: getCustomersPreviewAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getCustomersPreviewAPIResponse?.data?.totalRecords ?? 0,
            pageNo: pageNo,
            setPageNo: setPageNo,
            lastPage: Math.ceil(
              getCustomersPreviewAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          heading={{
            text: 'Customers',
          }}
          subHeading={{
            text: 'Please map these below customers with the Zotok customers for synchronization and better experience.',
            textColor: '#44546F',
          }}
        />
      </div>
      {getCustomersPreviewAPIResponse?.isFetching ||
      getCustomersPreviewAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : getCustomersPreviewAPIResponse?.isSuccess ? (
        getCustomersPreviewAPIResponse?.data?.records?.length !== 0 ? (
          <>
            <AllInclusiveTable
              headerPaddingLeft={32}
              rowPaddingLeft={32}
              overrideCellWidth={true}
              columns={columns}
              data={getData() || []}
              wrapperClassName={'fixActionColumn'}
              showFixedColumnShadow={true}
            />
            <Footer
              progressBar={{
                totalValue:
                  getCustomersPreviewAPIResponse?.data?.records?.length,
                mappedValue: mappedValue,
              }}
              firstButtonText={
                erpBatchStatus === 'COMPLETED'
                  ? 'Next'
                  : isSkip
                  ? 'Please wait...'
                  : 'Skip'
              }
              onClickFirstButton={() => onSkip()}
              secondButtonText={
                erpBatchStatus === 'COMPLETED'
                  ? undefined
                  : 'Confirm & Continue'
              }
              onClickSecondButton={() => setOpenConfirmationModal(true)}
              isBtnsDisabled={isSkip}
              secondButtonDisabled={disableConfirmBtn}
            />
          </>
        ) : (
          <>
            <div className="erp-error-screen">
              <span style={theme.fontConfig.regular}>No records found</span>
            </div>
            <Footer
              firstButtonText={
                erpBatchStatus === 'COMPLETED'
                  ? 'Next'
                  : isSkip
                  ? 'Please wait...'
                  : 'Skip'
              }
              onClickFirstButton={() => onSkip()}
              isBtnsDisabled={isSkip}
              secondButtonDisabled={disableConfirmBtn}
            />
          </>
        )
      ) : getCustomersPreviewAPIResponse?.isError ? (
        <div className="erp-error-screen">
          <span style={theme.fontConfig.regular}>Something went wrong!</span>
        </div>
      ) : null}
      <CustomerListDrawer
        open={openCustomerListDrawer?.open}
        onClose={() =>
          setOpenCustomerListDrawer({
            open: false,
            editingRecord: null,
          })
        }
        headingText="View All Customers"
        onSelect={(selectedCustomer) => onSelectCustomer(selectedCustomer)}
      />
      <Modal
        open={openConfirmationModal}
        onClickClose={() => setOpenConfirmationModal(false)}
        type={ModalType.MUI}
        customModalStyle={{
          paddingVertical: 40,
          paddingHorizontal: 50,
        }}
        customModalCloseButtonStyle={{ display: 'none' }}
        modalContent={
          <div className="erp-confirmation-modal">
            <div>
              <img src={Z_SVGS.InfoIcon2} />
            </div>
            <span
              className="erp-confirmation-modal-title"
              style={theme.fontConfig.semiBold}
            >
              Customer sync confirmation!
            </span>
            <ConfirmModalContent />
            <div
              className="erp-confirmation-modal-btns"
              style={theme.fontConfig.semiBold}
            >
              <div
                className="erp-footer-btn-secondary"
                onClick={() =>
                  isModalBtnDisable ? {} : setOpenConfirmationModal(false)
                }
                aria-disabled={isModalBtnDisable}
              >
                Cancel
              </div>
              <div
                className="erp-footer-btn-primary"
                onClick={isModalBtnDisable ? null : onConfirm}
              >
                {updateRecordAPIResponse?.isLoading
                  ? 'Please Wait...'
                  : `Confirm`}
              </div>
            </div>
          </div>
        }
      />
    </>
  );
};
