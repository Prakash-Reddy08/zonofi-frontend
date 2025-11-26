import React, { useContext, useMemo } from 'react';
import {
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
import Footer from './footer';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { useErpPricelistView } from '../hooks/use-erp-pricelist-view';
import { PriceListAssignedCustomerList } from '@zonofi/commerce-price-list-stack';
import { camelCase, startCase } from 'lodash';

interface PriceListProps {
  onContinue: () => any;
  uploadBatchId: string;
  isLastPage: boolean;
}

export const PriceList: React.FC<PriceListProps> = ({
  uploadBatchId,
  onContinue,
  isLastPage,
}) => {
  const { theme } = useContext(ThemeContext);
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');

  const {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getPriceListsPreviewAPIResponse,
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
    customersListDrawer,
    setCustomersListDrawer,
    searchKey,
    getUploadedFileData,
    selectedTab,
    setSelectedTab,
    tabs,
  } = useErpPricelistView(onContinue, uploadBatchId, isLastPage);

  const tableHeaderRightItems = useMemo(() => {
    const items: HeaderFeatures[] = [
      'search',
      'newDownload',
      'break',
      'pagination',
    ];
    if (erpBatchStatus === 'COMPLETED') {
      items.splice(2, 0, 'filter');
    }
    return items;
  }, [erpBatchStatus]);
  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Price List', fontSize: 16 }}
          subHeading={{
            text: 'Below are the price lists from the file.',
            textColor: '#44546F',
            fontSize: 16,
          }}
          left={['tabs']}
          right={tableHeaderRightItems}
          pagination={{
            startRecord:
              getPriceListsPreviewAPIResponse?.data?.startRecord ?? 0,
            endRecord: getPriceListsPreviewAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getPriceListsPreviewAPIResponse?.data?.totalRecords ?? 0,
            pageNo: pageNo,
            setPageNo: setPageNo,
            lastPage: Math.ceil(
              getPriceListsPreviewAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.erpTaskStatus],
          }}
          search={{}}
          download={{
            onClick: () => {
              getUploadedFileData({
                uploadBatchId: uploadBatchId,
              });
            },
          }}
          tabs={{
            tabContent: tabs?.map((name) => startCase(camelCase(name))) || [],
            selectedTab,
            setSelectedTab: (number) => {
              setSelectedTab(number);
            },
          }}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        {getPriceListsPreviewAPIResponse?.isFetching ||
        getPriceListsPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getPriceListsPreviewAPIResponse?.isSuccess ? (
          <>
            {getPriceListsPreviewAPIResponse?.data?.records?.length !== 0 ? (
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
                isLastColumnFixed={true}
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
                  src={SHARED_SVGS.EmptyState}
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
              onClickSecondButton={onConfirm}
            />
          </>
        ) : getPriceListsPreviewAPIResponse?.isError ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : null}
      </div>
      <PriceListAssignedCustomerList
        open={customersListDrawer?.open}
        onClose={() =>
          setCustomersListDrawer({
            open: false,
            customerList: [],
          })
        }
        customerList={customersListDrawer?.customerList}
        headingText="View Customers"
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
              Price List sync confirmation!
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
