import {
  Button,
  colors,
  LinearGradientCard,
  ThemeContext,
  TableSkeleton,
  highlight,
  KeyboardItemMetaData,
  SHARED_PNGS,
  EmptyViewNew,
  SHARED_SVGS,
} from '@zonofi/shared';
import './product-screen.scss';
import React, { useContext, useEffect, useState } from 'react';
import { CategoryScreen } from '../../sales-settings-stack';
import {
  getSearchActive,
  getShowChecklistSidebar,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  useAppSelector,
  getIsTourActive,
  getActiveTourTooltipIndex,
  clearAppliedFilter,
  getAppliedFilters,
  dispatch,
  getTourDataFromFirbase,
  getCurrentTooltipIndex,
  getCurrentTooltipId,
  getIsJTBDTourActive,
  DeleteStatusEnum,
} from '@zonofi/seller-rtk-store';
import { CustomFooter, SVGS } from '@zonofi/commerce-design-system';
import { Text } from 'react-native';
import {
  AppliedSmartFilterView,
  BulkUploadSuccessModal,
  CustomHeader,
  IndividualProductsDeletions,
  SegmentActionsFooter,
} from '@zonofi/seller-design-system';
import {
  ProductsList,
  ProductDetailsDrawer,
  ProductCategoryMap,
  DownloadProductsDrawer,
  ProductAddDrawerV2,
  CreateProductDropdown,
  ProductSearchCard,
  ProductDetailsParentDrawer,
  SelectTemplateDrawer,
  GeneratingPDFModal,
  GeneratingFailedModal,
  GeneratingSuccessModal,
} from '@zonofi/commerce-products-stack';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useProductScreen } from '../use-products-screen';
import { ExtraComponents } from '../extra-components';
import { ZoButton, ZoToast } from '@zonofi/zo-components';
import LinearGradient from 'react-native-linear-gradient';
import { useLocation, useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { updateTourItemsThroughNormalFlow } from '@zonofi/seller-tour-stack';
import { IndividualProductCustomerDeletionFooter } from 'libs/seller/design-system/src/lib/individual-product-customer-deletion/components/individual-product-customer-deletion.footer';

export const ProductsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const {
    searchKey,
    selectedTab,
    userType,
    loggedInUserType,
    headerRight,
    activeResponse,
    pageNo,
    pageSize,
    onSelectPage,
    salesView,
    cfaView,
    productSearchResponse,
    handleKeyEnter,
    showSearchCard,
    isZonoDigital,
    isUserPermittedToCreateProducts,
    productsResponse,
    isLoading,
    productsData,
    onOpenDrawer,
    categoryEdit,
    selectedIds,
    setSelectedIds,
    selectedRows,
    setSelectedRows,
    setSortBy,
    sortDirection,
    setSortDirection,
    categoryActionType,
    columnConfig,
    onClickEdit,
    onClickDisableEnable,
    filterEmpty,
    getProducts,
    setCategoryEdit,
    setToastMsg,
    toastMsg,
    postAddToCartItems,
    cartResponse,
    isOpenDeatilsDrawer,
    onCloseDrawer,
    selectedId,
    selectedProductId,
    isOpenDrawer,
    setIsOpenDrawer,
    productDetailsAPIResponse,
    editOpenedFromList,
    isOpenDownloads,
    setIsOpenDownloads,
    toast,
    setSelectedTab,
    tabs,
    setEditOpenedFromList,
    setIsOpenDeatilsDrawer,
    popup,
    setPopup,
    popupEmpty,
    setPopupEmpty,
    goToUploadProduct,
    setCategoryActionType,
    downloadProductList,
    onDownloadClick,
    setSelectedId,
    setEnableProducts,
    setDisableProducts,
    disableProducts,
    enableProducts,
    disableOrEnableMultipleProducts,
    disableEnableProductResponse,
    showToastMessage,
    getProductStatus,
    setSelectedProductId,
    goToUploadProductHistory,
    showBulkUploadSuccessModal,
    setShowBulkUploadSuccessModal,
    onViewUploadStatus,
    updatePreferences,
    isOpenParentDrawer,
    setIsOpenParentDrawer,
    onClickParentSKU,
    selectedVariantsIds,
    setSelectedVariantsIds,
    shareCatalogueOpen,
    setShareCatalogueOpen,
    openTemplateDrawer,
    onOpenTemplateDrawer,
    onCloseTemplateDrawer,
    generateCataloguePDF,
    closeTemplateFooter,
    selectedTemplate,
    setSelectedTemplate,
    generatedPdfLink,
    isGeneratingPDF,
    isGenerationSuccess,
    isGenerationFailed,
    setIsGenerationFailed,
    setIsGenerationSuccess,
    deleteProducts,
    setDeleteProducts,
    selectedDeleteIds,
    setSelectedDeleteIds,
    deletionStatus,
    setDeletionStatus,
  } = useProductScreen({
    extraComponents: (setIsOpenDownloads) => (
      <ExtraComponents setIsOpenDownloads={setIsOpenDownloads} />
    ),
  });
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchActive = useAppSelector(getSearchActive);

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const isJTBDTourActive = useAppSelector(getIsJTBDTourActive);

  const [showDeleteDrawer, setShowDeleteDrawer] = React.useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    console.log('isOpenDeatilsDrawer : ', isOpenDeatilsDrawer);
  }, [isOpenDeatilsDrawer]);
  const renderSearchCard = (
    item: any,
    searchKey: string,
    keyboardItemMetaData?: KeyboardItemMetaData
  ) => {
    return (
      <ProductSearchCard
        name={highlight(item?.productVariants[0]?.name, searchKey)}
        sku={highlight(item?.productVariants[0]?.sku, searchKey)}
        item={item?.productVariants[0]}
        pts={(item?.productVariants[0]?.price ?? 0)?.toFixed(2)}
        moq={item?.productVariants[0]?.minOrderQty}
        currentStock={item?.productVariants[0]?.stock}
        collections={[
          ...(item?.productVariants[0]?.promotions ?? []),
          ...(item?.productVariants[0]?.collections ?? []),
        ]}
        setSelectedId={setSelectedId}
        selectedId={item?.productVariants[0]?.id}
        setIsOpen={setIsOpenDeatilsDrawer}
        data={item?.productVariants[0]}
        enableDivider={true}
        keyboardItemMetaData={keyboardItemMetaData}
        isActiveForOrder={item?.isActiveForOrder}
        productId={item?.productVariants[0]?.productId ?? 0}
        setSelectedProductId={setSelectedProductId}
      />
    );
  };

  useEffect(() => {
    if (isTourActive) {
      if (![2, 3, 5]?.includes(activeTourTooltipIndex)) {
        setIsOpenDeatilsDrawer(false);
      }
      if (![4, 6, 9, 10].includes(activeTourTooltipIndex)) {
        setIsOpenDrawer({ open: false, type: 'new' });
      }
    }
  }, [
    activeTourTooltipIndex,
    isTourActive,
    setIsOpenDeatilsDrawer,
    setIsOpenDrawer,
  ]);

  useEffect(() => {
    if (!isTourActive)
      updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 4);
  }, [tourDataFromFirebase, isTourActive]);

  useEffect(() => {
    if (
      isJTBDTourActive &&
      currentTooltipId === 'manage-prices' &&
      currentTooltipIndex === 0
    ) {
      setPopup(true);
    }
  }, [currentTooltipId, currentTooltipIndex, isJTBDTourActive]);

  // const handleDeleteProducts = async (ids: number[]) => {
  //   try {
  //     // call your delete API here
  //     console.log('Deleting products: ', ids);

  //     // ✅ trigger success toast
  //     setShowToastMessage(`${ids.length} product(s) deleted successfully`);

  //     // refresh the list
  //     getProducts();
  //   } catch (error) {
  //     // ❌ trigger error toast
  //     setShowToastMessage('Failed to delete products');
  //   }
  // };

  return (
    <>
      <div className="products-screen">
        {selectedTab === 0 && (
          <div
            className={`products-screen-header ${
              getProductStatus && getProductStatus.length > 0
                ? ''
                : searchActive
                ? 'products-screen-header-padded'
                : ''
            } `}
          >
            <CustomHeader
              left={
                userType === 'distributor' ||
                enableProducts ||
                disableProducts ||
                categoryEdit
                  ? ['heading']
                  : ['heading', 'newTabs']
              }
              right={
                loggedInUserType !== 'principal'
                  ? headerRight?.filter((item) => item !== 'download')
                  : headerRight
              }
              heading={{
                text:
                  userType === 'distributor' ? 'Products' : getProductStatus,
                styles: {
                  ...(getProductStatus &&
                    getProductStatus.length > 0 && { paddingLeft: '8px' }),
                },
              }}
              pagination={{
                startRecord: activeResponse?.startRecord ?? 0,
                endRecord: activeResponse?.endRecord ?? 0,
                totalRecords: activeResponse?.total ?? 0,
                setPageNo: (number) => {
                  updatePreferences({ pageNo: number });
                },
                pageNo: pageNo,
                lastPage: Math.ceil(activeResponse?.total / pageSize),
                setPageSize: onSelectPage,
                pageSize: pageSize,
              }}
              tabs={{
                setSelectedTab: (e) => {
                  setSelectedIds([]);
                  setCategoryEdit(false);
                  setSelectedTab(e);
                },
                selectedTab: selectedTab,
                tabContent: tabs,
                tabButtonContainerStyles: {
                  paddingLeft: 0,
                  marginLeft: 0,
                  paddingBottom: 0,
                },
                tabTextStyle: {
                  fontSize: '16px',
                  lineHeight: '22px',
                },
                tabButtonStyle: {},
                changeHoverState: true,
              }}
              SiftScreenType={SiftScreenEnum.PRODUCTS_SCREEN}
              filter={{
                stringInputItemOptions: [
                  StringInputItemOptions.skuCode,
                  // StringInputItemOptions.composition,
                ],
                listInputItemOptions: [
                  ListInputItemOptions.activeStatus,
                  ListInputItemOptions.divisions,
                  ListInputItemOptions.categories,
                  ListInputItemOptions.ProductSegments,
                  // ListInputItemOptions.collections,
                  // ListInputItemOptions.cfaInventory,
                  // ListInputItemOptions.stockLevel,
                  ListInputItemOptions.cfa,
                  // ListInputItemOptions.schemeType,
                ],
                sales: salesView || cfaView,
              }}
              // toggleEdit={() => {
              //   setCategoryEdit(!categoryEdit);
              // }}
              // editEnable={categoryEdit}
              search={{
                searchData:
                  selectedTab === 0
                    ? productSearchResponse?.data?.products
                    : [],
                handleKeyEnter: selectedTab === 0 ? handleKeyEnter : () => {},
                renderSearchCard: renderSearchCard,
                showSearchCard: selectedTab === 0 ? showSearchCard : false,
                isLoading: productSearchResponse?.isLoading,
                placeholderText: 'Search by Product Name, SKU Code',
                searchKeyboardHandler: true,
              }}
              iconViewColor={theme.table.linearGradient.primary}
              subHeading={{ text: '' }}
              customHeight={50}
              extraJSXElements={
                isZonoDigital &&
                userType !== 'distributor' &&
                isUserPermittedToCreateProducts
                  ? [
                      <CreateProductDropdown
                        popup={popup}
                        setPopup={setPopup}
                        isOpenDrawer={isOpenDrawer}
                        setIsOpenDrawer={setIsOpenDrawer}
                        goToUploadProduct={goToUploadProduct}
                        setCategoryEdit={setCategoryEdit}
                        setCategoryActionType={setCategoryActionType}
                        downloadProductList={downloadProductList}
                        setEnableProducts={setEnableProducts}
                        setDisableProducts={setDisableProducts}
                        setDeleteProducts={setDeleteProducts}
                        goToUploadProductHistory={goToUploadProductHistory}
                        setIsOpenDownloads={setIsOpenDownloads}
                        setShareCatalogueOpen={setShareCatalogueOpen}
                      />,
                    ]
                  : []
              }
            />

            <AppliedSmartFilterView
              extraJSXElements={{
                left:
                  productsResponse?.data?.products?.length === 0
                    ? null
                    : [
                        <span
                          onClick={() => onDownloadClick()}
                          style={{
                            fontSize: 12,
                            color: '#33A7E8',
                            cursor: 'pointer',
                            ...theme.fontConfig.semiBold,
                          }}
                        >
                          Download Products
                        </span>,
                      ],
              }}
            />
          </div>
        )}

        {selectedTab === 0 ? (
          isLoading ? (
            <div className="products-screen-loading">
              <TableSkeleton columnCount={5} />
            </div>
          ) : productsData?.length > 0 && productsResponse?.data?.total > 0 ? (
            <ProductsList
              data={productsData ?? []}
              onOpenDrawer={onOpenDrawer}
              categoryEdit={categoryEdit}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              setSelectedVariantIds={setSelectedVariantsIds}
              selectedVariantsIds={selectedVariantsIds}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              categoryActionType={categoryActionType}
              columnConfig={columnConfig}
              onClickEdit={onClickEdit}
              onClickDisableEnable={onClickDisableEnable}
              enableProducts={enableProducts}
              disableProducts={disableProducts}
              deleteProducts={deleteProducts}
              selectedDeleteIds={selectedDeleteIds}
              setSelectedDeleteIds={setSelectedDeleteIds}
              setIsOpenDetailsDrawer={setIsOpenDeatilsDrawer}
              productsResponse={productsResponse?.data?.products ?? []}
              onClickParentSKU={onClickParentSKU}
              shareCatalogueOpen={shareCatalogueOpen}
            />
          ) : appliedFilters &&
            !isEmpty(
              Object.entries(appliedFilters).filter(
                ([key]) => key !== 'sortField'
              )
            ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant pricelist.'}
              button={
                <ZoButton
                  onClick={() => {
                    dispatch(clearAppliedFilter());
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : searchKey ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any products matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoProductsImage}
              heading={'No Product Added'}
              text="No products added yet would you like to add now?"
              button={
                <CreateProductDropdown
                  popup={popupEmpty}
                  setPopup={setPopupEmpty}
                  isOpenDrawer={isOpenDrawer}
                  setIsOpenDrawer={setIsOpenDrawer}
                  goToUploadProduct={goToUploadProduct}
                  setCategoryEdit={setCategoryEdit}
                  setCategoryActionType={setCategoryActionType}
                  downloadProductList={downloadProductList}
                  setEnableProducts={setEnableProducts}
                  setDisableProducts={setDisableProducts}
                  setDeleteProducts={setDeleteProducts}
                  goToUploadProductHistory={goToUploadProductHistory}
                  setIsOpenDownloads={setIsOpenDownloads}
                />
              }
            />
          )
        ) : selectedTab === 1 ? (
          <CategoryScreen
            setSelectedTab={setSelectedTab}
            selectedTab={selectedTab}
            categoryFilters={productsResponse?.data?.categoryCodes}
          />
        ) : null}
        {selectedTab === 0 && userType === 'principal' && categoryEdit ? (
          <ProductCategoryMap
            selectedIds={selectedIds}
            selectedVariantIds={selectedVariantsIds}
            setSelectedIds={setSelectedIds}
            fetchProducts={getProducts}
            setCategoryEdit={setCategoryEdit}
            setToastMsg={setToastMsg}
            categoryActionType={categoryActionType}
            selectedCategories={productsData
              ?.filter(
                (x) =>
                  selectedIds?.includes(x?.productVariantId) ||
                  selectedIds?.includes(x?.productId)
              )
              ?.map((y) => y?.categories)
              ?.flat()}
            setSelectedVariantsIds={setSelectedVariantsIds}
          />
        ) : enableProducts || disableProducts ? (
          <SegmentActionsFooter
            selectedCountText={`${selectedIds.length} Products Selected`}
            onClearSelection={() => setSelectedIds([])}
            onClose={() => {
              setSelectedIds([]);
              setEnableProducts(false);
              setDisableProducts(false);
            }}
            isLoading={disableEnableProductResponse?.isLoading}
            primaryBtnAction={
              enableProducts
                ? () => {
                    disableOrEnableMultipleProducts();
                  }
                : () => {
                    disableOrEnableMultipleProducts();
                  }
            }
            primaryBtnText={enableProducts ? 'Enable' : 'Disable'}
            primaryBtnIcon={enableProducts ? 'check' : undefined}
            PrimaryBtnSvgIcon={enableProducts ? undefined : SVGS.BlockWhiteSvg}
            primaryBtnIconType={'antdesign'}
            bgColor="#132C45"
            selectedSegments={selectedIds.length}
          />
        ) : deleteProducts ? (
          <>
            {selectedIds.length > 0 && (
              <IndividualProductCustomerDeletionFooter
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                updatePreview={() => {
                  setShowDeleteDrawer(true);
                  setDeletionStatus(DeleteStatusEnum.PREVIEWPRODUCT);
                }}
                deleteCustomers={() => {}}
                type={DeleteStatusEnum.INDIVIDUALPRODUCT}
              />
            )}

            <IndividualProductsDeletions
              drawerOpen={showDeleteDrawer}
              onClose={() => {
                setShowDeleteDrawer(false);
                setDeleteProducts(false);
                setSelectedIds([]);
              }}
              type={deletionStatus}
              // 🔥 Trigger the delete modal from here
              setDeletionStatus={() => {
                setShowDeleteModal(true);
              }}
            />
          </>
        ) : shareCatalogueOpen ? (
          <CustomFooter
            bgColor={'#132C45'}
            left={
              <div className="catalogue-footer-left primary-font-regular">
                <span className="catalogue-footer-left-count">{`${selectedIds.length} Selected`}</span>
                <span
                  className="catalogue-footer-left-text-btn"
                  onClick={() => {
                    setSelectedIds([]);
                  }}
                >
                  Clear Selection
                </span>
              </div>
            }
            right={
              <div className="catalogue-footer-right">
                <ZoButton
                  onClick={onOpenTemplateDrawer}
                  label={'Select Template'}
                  endIcon={<img src={SHARED_SVGS.ArrowRightWhite} alt="" />}
                  className="catalogue-footer-right-btn"
                />
                <ZoButton
                  onClick={closeTemplateFooter}
                  label={''}
                  endIcon={<SHARED_SVGS.CloseRedIcon width={20} height={20} />}
                  className="catalogue-footer-right-close"
                />
              </div>
            }
          />
        ) : (
          selectedTab === 0 &&
          toast && (
            <CustomFooter
              left={
                <Text
                  style={{
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                  }}
                >
                  {`${selectedIds.length} Products Selected`}{' '}
                </Text>
              }
              right={
                <Button
                  variant={'gradient'}
                  text={'Add to Cart'}
                  onPress={postAddToCartItems}
                  gradientColors={Object.values(theme.gradientButton)}
                  textStyle={[
                    styles.buttonText,
                    {
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                    },
                  ]}
                  style={styles.button}
                  icon={
                    <Icon
                      type={'font-awesome'}
                      name={'arrow-circle-right'}
                      color={'white'}
                      size={16}
                      style={{ marginLeft: 8, marginTop: 3 }}
                    />
                  }
                  isLoading={cartResponse?.isLoading}
                />
              }
            />
          )
        )}
      </div>
      <ProductDetailsDrawer
        open={isOpenDeatilsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
        showAddToCart={selectedTab !== 1}
        fetchProducts={getProducts}
        onOpenEditDrawer={() => {
          //   setEditOpenedFromList(false);
          //   setIsOpenDrawer({ open: true, type: 'edit' });
          onClickEdit(selectedId, selectedProductId);
        }}
        productId={selectedProductId}
      />
      {isOpenParentDrawer.open && (
        <ProductDetailsParentDrawer
          open={isOpenParentDrawer?.open}
          closeDrawer={() =>
            setIsOpenParentDrawer({ open: false, productId: undefined })
          }
          productId={isOpenParentDrawer?.productId}
          onSelectVariant={onOpenDrawer}
        />
      )}
      {isOpenDrawer.open && (
        <ProductAddDrawerV2
          setIsOpenDeatilsDrawer={setIsOpenDeatilsDrawer}
          getProducts={getProducts}
          isOpenDrawer={isOpenDrawer}
          setIsOpenDrawer={setIsOpenDrawer}
          productDetailsResponse={productDetailsAPIResponse?.data?.products}
          productDetailsDivisionSummary={
            productDetailsAPIResponse?.data?.divisionSummary[0]
          }
          selectedId={selectedId}
          productDetailsResponseIsLoading={productDetailsAPIResponse?.isLoading}
          editOpenedFromList={editOpenedFromList}
          productId={selectedProductId}
        />
      )}
      <DownloadProductsDrawer
        isOpen={isOpenDownloads}
        onClose={() => setIsOpenDownloads(false)}
      />
      <ZoToast
        displayToast={showToastMessage !== null}
        toastMessage={showToastMessage}
        type="success"
        startAdornment={<SVGS.TickDoneCheck />}
      />
      {showBulkUploadSuccessModal && (
        <BulkUploadSuccessModal
          entityType="products"
          path="Products"
          actionMenuText="action menu"
          uploadHistoryText="Bulk Upload History"
          onClose={() => {
            setShowBulkUploadSuccessModal(false);
          }}
          onViewStatus={onViewUploadStatus}
        />
      )}
      {openTemplateDrawer && (
        <SelectTemplateDrawer
          onClose={onCloseTemplateDrawer}
          onSave={generateCataloguePDF}
          selectedTemplate={selectedTemplate}
          setSelectedTemplate={setSelectedTemplate}
        />
      )}
      <GeneratingPDFModal open={isGeneratingPDF} />
      <GeneratingFailedModal
        open={isGenerationFailed}
        onClose={() => setIsGenerationFailed(false)}
        retry={generateCataloguePDF}
      />
      <GeneratingSuccessModal
        open={isGenerationSuccess}
        onClose={() => setIsGenerationSuccess(false)}
        link={generatedPdfLink}
      />

      {/* {
        showDeleteModal && (
          <ConfirmDeleteModal
            open={showDeleteModal}
            onClose={() => setShowDeleteModal(false)}
            onConfirm={() => {
              // 🔥 Delete logic here
              handleDeleteProducts(selectedIds);
              setShowDeleteModal(false);
              setShowDeleteDrawer(false);
              setDeleteProducts(false);
              setSelectedIds([]);
            }}
            selectedCount={selectedIds.length}
          />
        )
      } */}
    </>
  );
};

const styles = EStyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
  },
});

const ConfirmDeleteModal = ({ open, onClose, onConfirm, selectedCount }) => (
  <div className="confirm-delete-modal">
    <div className="modal-backdrop" onClick={onClose}></div>
    <div className="modal-content">
      <h3>Delete Products</h3>
      <p>
        Are you sure you want to delete <b>{selectedCount}</b> product
        {selectedCount > 1 ? 's' : ''}? This action cannot be undone.
      </p>
      <div className="modal-actions">
        <ZoButton
          label="Cancel"
          onClick={onClose}
          className="cancel-btn primary-font-semibold"
        />
        <ZoButton
          label="Delete"
          onClick={onConfirm}
          className="delete-btn primary-font-semibold"
        />
      </div>
    </div>
  </div>
);
