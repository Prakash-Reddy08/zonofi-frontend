import React, { useContext, useMemo } from 'react';
import {
  AppliedSiftFilterView,
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './views.scss';
import { CustomerListDrawer } from '@zonofi/commerce-customers-stack';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';
import { useErpCustomerView } from '../hooks/use-erp-customer-view';
import {
  BulkImportStatus,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';

interface CustomersProps {
  onContinue: () => any;
  uploadBatchId: string;
  isLastPage: boolean;
}

export const Customers: React.FC<CustomersProps> = ({
  onContinue,
  uploadBatchId,
  isLastPage,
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
    selectedTab,
    setSelectedTab,
    tabs,
  } = useErpCustomerView(onContinue, uploadBatchId, erpBatchStatus, isLastPage);

  const tableHeaderRightItems = useMemo(() => {
    const items: HeaderFeatures[] = [
      'search',
      'newDownload',
      'break',
      'pagination',
    ];
    if (
      erpBatchStatus === BulkImportStatus.COMPLETED ||
      erpBatchStatus === BulkImportStatus.FAILED ||
      erpBatchStatus === BulkImportStatus.CONFIRMED ||
      erpBatchStatus === BulkImportStatus.PROCESSING
    ) {
      items.splice(2, 0, 'filter');
    }
    return items;
  }, [erpBatchStatus]);
  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          left={['tabs']}
          right={tableHeaderRightItems}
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
          filter={{
            listInputItemOptions: [ListInputItemOptions.erpTaskStatus],
          }}
          search={{}}
          tabs={{
            tabContent: tabs?.map((name) => startCase(camelCase(name))) || [],
            selectedTab,
            setSelectedTab: (number) => {
              setSelectedTab(number);
            },
          }}
          heading={{
            text: 'Customers',
          }}
          subHeading={{
            text: 'Please map these below customers with the Zotok customers for synchronization and better experience.',
            textColor: '#44546F',
          }}
          download={{
            onClick: () => {
              getUploadedFileData({
                uploadBatchId: uploadBatchId,
              });
            },
          }}
        />
      </div>
      {/* <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div> */}
      {getCustomersPreviewAPIResponse?.isFetching ||
      getCustomersPreviewAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : getCustomersPreviewAPIResponse?.isSuccess ? (
        <>
          {getCustomersPreviewAPIResponse?.data?.records?.length !== 0 ? (
            <AllInclusiveTable
              headerPaddingLeft={32}
              rowPaddingLeft={32}
              columns={columns}
              data={getData() || []}
              wrapperClassName={'fixActionColumn'}
              showFixedColumnShadow={true}
            />
          ) : searchKey?.length > 0 ? (
            <div className="erp-empty-search-screen">
              <img
                className="erp-empty-search-screen-img"
                src={SHARED_SVGS.EmptySearchState}
                alt=""
              />
              <div className="erp-empty-search-screen-title primary-font-regular seller-font-size-medium">
                No results found with{' '}
                <span className="primary-font-semibold">“{searchKey}”</span>
              </div>
            </div>
          ) : (
            <div className="erp-empty-search-screen">
              <img
                className="erp-empty-search-screen-img"
                src={SHARED_SVGS.EmptySearchState}
                alt=""
              />
              <div className="primary-font-regular seller-font-size-medium">
                No Data
              </div>
              <div className="primary-font-semibold seller-font-size-medium">
                Mapping pending. Records will be visible here after mapping is
                done, click on “Done” to start mapping.
              </div>
            </div>
          )}
          <Footer
            progressBar={progressBar}
            firstButtonText={firstButtonText}
            onClickFirstButton={onClickFirstButton}
            secondButtonText={secondButtonText}
            onClickSecondButton={() => setOpenConfirmationModal(true)}
          />
        </>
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
