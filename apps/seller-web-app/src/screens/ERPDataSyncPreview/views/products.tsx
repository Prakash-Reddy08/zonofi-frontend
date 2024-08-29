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
import { ProductListDrawer } from '@zonofi/commerce-products-stack';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';
import { useErpProductView } from '../hooks/use-erp-product-view';

interface ProductsProps {
  onContinue: () => any;
  uploadBatchId: string;
}

export const Products: React.FC<ProductsProps> = ({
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
    getProductsPreviewAPIResponse,
    columns,
    getColumnData,
    mappedValue,
    isSkip,
    onSkip,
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
  } = useErpProductView(onContinue, uploadBatchId, erpBatchStatus);

  return (
    <>
      <div className="erp-sync-preview-custom-header" style={{ zIndex: 0 }}>
        <CustomHeader
          customHeight={50}
          left={['heading']}
          right={['pagination']}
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
          heading={{ text: 'Products' }}
          subHeading={{
            text: 'Please map these below products with the Zotok products for synchronization and better experience.',
            textColor: '#44546F',
          }}
        />
      </div>
      <div className="invoice-table">
        {getProductsPreviewAPIResponse?.isFetching ||
        getProductsPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getProductsPreviewAPIResponse?.isSuccess ? (
          getProductsPreviewAPIResponse?.data?.records?.length !== 0 ? (
            <>
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
                showFixedColumnShadow={true}
              />
              <Footer
                progressBar={{
                  totalValue:
                    getProductsPreviewAPIResponse?.data?.records?.length,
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
