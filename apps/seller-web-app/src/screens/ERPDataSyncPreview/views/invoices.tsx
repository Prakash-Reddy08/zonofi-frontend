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
import { useErpInvoiceView } from '../hooks/use-erp-invoice-view';
import {
  BulkImportStatus,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { camelCase, startCase } from 'lodash';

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
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');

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
    onClickFirstButton,
    searchKey,
    getUploadedFileData,
    selectedTab,
    setSelectedTab,
    tabs,
  } = useErpInvoiceView(onContinue, uploadBatchId, isLastPage);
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
          heading={{ text: 'Invoices', fontSize: 16 }}
          subHeading={{
            text: 'Below are the invoices from the file.',
            textColor: '#44546F',
            fontSize: 16,
          }}
          left={['tabs']}
          right={tableHeaderRightItems}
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
        {getInvoicesPreviewAPIResponse?.isFetching ||
        getInvoicesPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getInvoicesPreviewAPIResponse?.isSuccess ? (
          <>
            {getInvoicesPreviewAPIResponse?.data?.records?.length !== 0 ? (
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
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
