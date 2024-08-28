import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  BulkImportDataRecord,
  ErrorVariants,
  dispatch,
  showToast,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { ERPDataSyncInvoiceConfig } from '../configs/invoices';
import { MappingStatusTag } from './mapping-status-tag';
import './views.scss';
import { getFormattedAmount } from '@zonofi/common';
import Footer from './footer';
import TextPair from './text-pair';
import { confirmModalDataCustomer } from './modalData';
import { useSearchParams } from 'react-router-dom';
import { InvoiceStatusTags } from '@zonofi/commerce-common';

interface InvoicesProps {
  onContinue: () => any;
  uploadBatchId: string;
}

export const Invoices: React.FC<InvoicesProps> = ({
  uploadBatchId,
  onContinue,
}) => {
  const { theme } = useContext(ThemeContext);
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [getInvoicesPreviewAPI, getInvoicesPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const columns = useReactTableCell(
    ERPDataSyncInvoiceConfig,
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
    const originalRecord = getInvoicesPreviewAPIResponse?.data?.records?.filter(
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

  const getColumnData = () => {
    return getInvoicesPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      return {
        sNo: getInvoicesPreviewAPIResponse?.data?.startRecord + index,
        updateData: renderCheckbox(item, false),
        invoiceNumber: item?.docNumber || '-',
        invoiceDate: item?.invoiceDate || '-',
        coNumber: '-',
        customerName: item?.customerName || '-',
        customerCode: item?.distributorCode || '-',
        dueDate: item?.dueDate || '-',
        invoiceAmt: getFormattedAmount(item?.invoiceAmount),
        amountPaid: getFormattedAmount(0),
        paymentID: '-',
        invoiceStatus: (
          <InvoiceStatusTags invoiceStatus={item?.invoiceStatus} />
        ),
        mappingStatus: (
          <MappingStatusTag status={item?.mapping_status} entity="INVOICE" />
        ),
      };
    });
  };

  const calculateWarningInfo = () => {
    let foundCount = 0;
    let newCreatedCount = 0;
    let notFoundCount = 0;
    getInvoicesPreviewAPIResponse?.data?.records?.forEach((item) => {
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

  const mappedValue = useMemo(() => {
    return getInvoicesPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getInvoicesPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  useEffect(() => {
    getInvoicesPreviewAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: 'INVOICE_INBOUND',
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  }, [uploadBatchId, pageNo, pageSize]);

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

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Invoices', fontSize: 16 }}
          subHeading={{
            text: 'Below are the invoices from the file.',
            textColor: '#44546F',
            fontSize: 16,
          }}
          left={['heading']}
          right={['pagination']}
          pagination={{
            startRecord: getInvoicesPreviewAPIResponse?.data?.startRecord ?? 0,
            endRecord: getInvoicesPreviewAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getInvoicesPreviewAPIResponse?.data?.totalRecords ?? 0,
            pageNo: pageNo,
            setPageNo: setPageNo,
            lastPage: Math.ceil(
              getInvoicesPreviewAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        {getInvoicesPreviewAPIResponse?.isFetching ||
        getInvoicesPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getInvoicesPreviewAPIResponse?.isSuccess ? (
          getInvoicesPreviewAPIResponse?.data?.records?.length !== 0 ? (
            <>
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                overrideCellWidth={true}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
              />
              <Footer
                progressBar={{
                  totalValue:
                    getInvoicesPreviewAPIResponse?.data?.records?.length,
                  mappedValue: mappedValue,
                }}
                firstButtonText={
                  erpBatchStatus === 'COMPLETED' ? 'Done' : undefined
                }
                onClickFirstButton={onContinue}
                secondButtonText={
                  erpBatchStatus === 'COMPLETED'
                    ? undefined
                    : updateRecordAPIResponse?.isLoading
                    ? 'Please Wait...'
                    : 'Done'
                }
                onClickSecondButton={onConfirm}
              />
            </>
          ) : (
            <>
              <div className="erp-error-screen">
                <span style={theme.fontConfig.regular}>No records found</span>
              </div>
              <Footer
                secondButtonText={
                  erpBatchStatus === 'COMPLETED'
                    ? undefined
                    : 'Confirm & Continue'
                }
                onClickSecondButton={isModalBtnDisable ? null : onConfirm}
              />
            </>
          )
        ) : getInvoicesPreviewAPIResponse?.isError ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : null}
      </div>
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
              Invoice sync confirmation!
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

export default Invoices;
