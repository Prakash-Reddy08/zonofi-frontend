import React, { useContext } from 'react';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './views.scss';
import { CustomerListDrawer } from '@zonofi/commerce-customers-stack';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';
import { useErpCustomerView } from '../hooks/use-erp-customer-view';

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

  const {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getCustomersPreviewAPIResponse,
    columns,
    getData,
    mappedValue,
    isSkip,
    onSkip,
    openCustomerListDrawer,
    setOpenCustomerListDrawer,
    openConfirmationModal,
    setOpenConfirmationModal,
    disableConfirmBtn,
    onSelectCustomer,
    ConfirmModalContent,
    isModalBtnDisable,
    onConfirm,
    updateRecordAPIResponse,
  } = useErpCustomerView(onContinue, uploadBatchId, erpBatchStatus);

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
