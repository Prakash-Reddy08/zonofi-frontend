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
import { ProductListDrawer } from '@zonofi/commerce-products-stack';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';
import { useErpProductView } from '../hooks/use-erp-product-view';
import {
  BulkImportStatus,
  ListInputItemOptions,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';

interface ProductsProps {
  onContinue: () => any;
  uploadBatchId: string;
  isLastPage: boolean;
}

export const Products: React.FC<ProductsProps> = ({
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
  } = useErpProductView(onContinue, uploadBatchId, erpBatchStatus, isLastPage);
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
      <div className="erp-sync-preview-custom-header" style={{ zIndex: 0 }}>
        <CustomHeader
          customHeight={50}
          left={['tabs']}
          right={tableHeaderRightItems}
          pagination={{
            startRecord: getProductsPreviewAPIResponse?.data?.startRecord ?? 0,
            endRecord: getProductsPreviewAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getProductsPreviewAPIResponse?.data?.totalRecords ?? 0,
            pageNo: pageNo,
            setPageNo: setPageNo,
            lastPage: Math.ceil(
              getProductsPreviewAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.erpTaskStatus],
          }}
          search={{}}
          heading={{ text: 'Products' }}
          subHeading={{
            text: 'Please map these below products with the Zotok products for synchronization and better experience.',
            textColor: '#44546F',
          }}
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
        {getProductsPreviewAPIResponse?.isFetching ||
        getProductsPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getProductsPreviewAPIResponse?.isSuccess ? (
          <>
            {getProductsPreviewAPIResponse?.data?.records?.length !== 0 ? (
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                columns={columns}
                data={getColumnData() || []}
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
              onClickSecondButton={() => setOpenConfirmationModal(true)}
            />
          </>
        ) : getProductsPreviewAPIResponse?.isError ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : null}
      </div>

      <ProductListDrawer
        open={openProductListDrawer?.open}
        onClose={() =>
          setOpenProductListDrawer({
            open: false,
            editingRecord: null,
          })
        }
        headingText="View All Products"
        onSelect={(selectedProduct) => onSelectProduct(selectedProduct)}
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
              Product sync confirmation!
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

export default Products;
