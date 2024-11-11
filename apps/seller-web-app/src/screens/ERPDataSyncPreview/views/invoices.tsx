import React, { useContext } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './views.scss';
import Footer from './footer';
import { useErpInvoiceView } from '../hooks/use-erp-invoice-view';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';

interface InvoicesProps {
  onContinue: () => any;
  uploadBatchId: string;
  isLastPage: boolean;
}

export const Invoices: React.FC<InvoicesProps> = ({
  uploadBatchId,
  onContinue,
  isLastPage,
}) => {
  const { theme } = useContext(ThemeContext);

  const {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getInvoicesPreviewAPIResponse,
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
    onClickFirstButton
  } = useErpInvoiceView(onContinue, uploadBatchId, isLastPage);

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
          right={['search', 'break', 'pagination']}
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
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.erpCustomerName,
              ListInputItemOptions.erpMappingStatus,
            ],
          }}
          search={{}}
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
          <>
            {getInvoicesPreviewAPIResponse?.data?.records?.length !== 0 ? (
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                overrideCellWidth={true}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
              />
            ) : (
              <div className="erp-error-screen">
                <span style={theme.fontConfig.regular}>No records found</span>
              </div>
            )}
            <Footer
              progressBar={progressBar}
              firstButtonText={firstButtonText}
              onClickFirstButton={onClickFirstButton}
              secondButtonText={secondButtonText}
              onClickSecondButton={onConfirm}
            />
          </>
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
