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
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { CategoryScreen } from '../../sales-settings-stack';
import {
  dispatch,
  getSearchActive,
  getShowChecklistSidebar,
  getSearchKey,
  getUserId,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  updateChecklistItemCompleted,
  updateChecklistSidebarCompletionStatus,
  useAppSelector,
  updateActiveChecklistTaskItem,
} from '@zonofi/seller-rtk-store';
import { CustomFooter, SVGS } from '@zonofi/commerce-design-system';
import { Text } from 'react-native';
import {
  AppliedSmartFilterView,
  BulkUploadSuccessModal,
  CustomHeader,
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
} from '@zonofi/commerce-products-stack';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useProductScreen } from '../use-products-screen';
import { ExtraComponents } from '../extra-components';
import { ZoToast } from '@zonofi/zo-components';
import LinearGradient from 'react-native-linear-gradient';
import { useLocation, useNavigate } from 'react-router-dom';

export const ProductsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const userId = useAppSelector(getUserId);

  const {
    selectedTab,
    userType,
    loggedInUserType,
    headerRight,
    activeResponse,
    setPageNo,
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
  } = useProductScreen({
    extraComponents: (setIsOpenDownloads) => (
      <ExtraComponents setIsOpenDownloads={setIsOpenDownloads} />
    ),
  });

  const navigate = useNavigate();
  const location = useLocation();
  const locationStates = location?.state;

  const searchActive = useAppSelector(getSearchActive);

  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);

  useEffect(() => {
    isChecklistSidebarRendering &&
      (() => {
        dispatch(updateChecklistItemCompleted('Review Product List'));
        // setTimeout(
        //   () =>
        //     dispatch(updateActiveChecklistTaskItem('View and Edit Products')),
        //   5000
        // );
      })();
  }, [location]);

  useEffect(() => {
    if (
      locationStates &&
      locationStates?.openDrawer &&
      locationStates?.openDrawer === 'add'
    ) {
      setIsOpenDrawer({
        open: true,
        type: 'new',
      });
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST, {
        state: {
          ...locationStates,
          openDrawer: null,
        },
        replace: true,
      });
    }
  }, [location]);

  // useEffect(() => {
  //   const currentChecklistSidebarStatusLocal = localStorage.getItem(
  //     'cachedChecklistItemsSidebar'
  //   );
  //   try {
  //     const currentChecklistSidebarStatus = currentChecklistSidebarStatusLocal
  //       ? JSON.parse(currentChecklistSidebarStatusLocal)
  //       : {};
  //     if (!_.isEmpty(currentChecklistSidebarStatus)) {
  //       const updatedCurrentChecklistSidebarStatus =
  //         currentChecklistSidebarStatus[userId]?.map((item) => {
  //           return item?.name === 'Review Product List'
  //             ? { ...item, isCompleted: true }
  //             : item;
  //         });
  //       console.log(
  //         'Updating sidebar review product list status : ',
  //         updatedCurrentChecklistSidebarStatus
  //       );
  //       localStorage.setItem(
  //         'cachedChecklistItemsSidebar',
  //         JSON.stringify({ [userId]: updatedCurrentChecklistSidebarStatus })
  //       );
  //       dispatch(
  //         updateChecklistSidebarCompletionStatus({
  //           [userId]: updatedCurrentChecklistSidebarStatus,
  //         })
  //       );
  //     }
  //   } catch (e) {
  //     console.error('Error setting the local state: ', e);
  //   }
  // }, []);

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
        pts={(item?.productVariants[0]?.price / 100 ?? 0)?.toFixed(2)}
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

  return (
    <>
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          overflow: 'hidden',
          borderRadius: 6,
          margin: 8,
          borderColor: '#D9D9D9',
          height: '100%',
          justifyContent: 'space-between',
          borderWidth: 1,
          borderStyle: 'solid',
        }}
      >
        {selectedTab === 0 && (
          <div
            style={{
              ...(getProductStatus && getProductStatus.length > 0
                ? {
                    paddingBlock: '8px',
                    paddingInline: '12px',
                    boxSizing: 'border-box',
                  }
                : {
                    paddingLeft: searchActive ? 12 : 0,
                    paddingBlock: '8px',
                    paddingRight: '12px',
                    boxSizing: 'border-box',
                  }),
              // paddingLeft: userType === 'distributor' ? 12 : 0,
            }}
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
                setPageNo: setPageNo,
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
                  // ListInputItemOptions.collections,
                  // ListInputItemOptions.cfaInventory,
                  // ListInputItemOptions.stockLevel,
                  ListInputItemOptions.cfa,
                  ListInputItemOptions.schemeType,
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
              download={{
                onClick: () => setIsOpenDownloads(true),
              }}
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
                        goToUploadProductHistory={goToUploadProductHistory}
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

        <LinearGradientCard
          cardStyle={{
            borderRadius: 4,
            zIndex: -1,
            flex: 1,
          }}
        >
          <div
            style={{
              flex: 1,
              overflow: 'auto',
              position: 'relative',
              flexDirection: 'column',
              zIndex: -1,
              display: 'flex',
            }}
            className="product-screen-list-view"
          >
            {selectedTab === 0 ? (
              isLoading ? (
                <TableSkeleton columnCount={5} />
              ) : productsData?.length > 0 &&
                productsResponse?.data?.total > 0 ? (
                <ProductsList
                  data={productsData ?? []}
                  onOpenDrawer={onOpenDrawer}
                  categoryEdit={categoryEdit}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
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
                  setIsOpenDetailsDrawer={setIsOpenDeatilsDrawer}
                />
              ) : filterEmpty ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoProductsImage}
                  text={
                    'No product added yet, would you like to add products now?'
                  }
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
                      goToUploadProductHistory={goToUploadProductHistory}
                    />
                  }
                />
              ) : (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoProductsImage}
                  text={
                    'No product added yet, would you like to add products now?'
                  }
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
                      goToUploadProductHistory={goToUploadProductHistory}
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
                setSelectedIds={setSelectedIds}
                fetchProducts={getProducts}
                setCategoryEdit={setCategoryEdit}
                setToastMsg={setToastMsg}
                categoryActionType={categoryActionType}
                selectedCategories={productsData
                  ?.filter((x) => selectedIds?.includes(x?.productVariantId))
                  ?.map((y) => y?.categories)
                  ?.flat()}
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
                PrimaryBtnSvgIcon={
                  enableProducts ? undefined : SVGS.BlockWhiteSvg
                }
                primaryBtnIconType={'antdesign'}
                bgColor="#132C45"
                selectedSegments={selectedIds.length}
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
        </LinearGradientCard>
      </LinearGradient>
      <ProductDetailsDrawer
        open={isOpenDeatilsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
        showAddToCart={selectedTab !== 1}
        fetchProducts={getProducts}
        onOpenEditDrawer={() => {
          setEditOpenedFromList(false);
          setIsOpenDeatilsDrawer(false);
          setIsOpenDrawer({ open: true, type: 'edit' });
        }}
        productId={selectedProductId}
      />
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
      <DownloadProductsDrawer
        isOpen={isOpenDownloads}
        onClose={() => setIsOpenDownloads(false)}
      />
      {/* <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({
            ...toastMsg,
            title: '',
            msg: '',
            toast: false,
          })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
        extraComponents={toastMsg.extraComponents}
      /> */}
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
