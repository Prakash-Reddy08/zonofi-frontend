import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
  OfferTooltip,
  SelectItemTag,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  CustomFooter,
  globalStyles,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import React from 'react';
import { useProductsList } from '../hooks/useProductsList';
import { getFormattedAmount } from '@zonofi/common';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  StringInputItemOptions,
  ListInputItemOptions,
  CampaignActionType,
  CampaignDataProps,
  dispatch,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { SearchSelectProductsDrawer } from './search-select-products-drawer';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyProducts } from './create-campaign-empty-products';
import _ from 'lodash';
import { DualButton, GetString } from '@zonofi/zo-components';
import { DetailsDrawerData } from '../../campaign-detail/hooks/useCampaignDetail';
interface ProductsListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenProductsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer: boolean;
  openProductUploadDrawer: boolean;
  setOpenProductUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addProductSuccess: () => void;
  actionType: CampaignActionType;
  draftCampaignId?: string;
  detailsDrawerData?: DetailsDrawerData;
  setDetailsDrawerData?: React.Dispatch<
    React.SetStateAction<DetailsDrawerData>
  >;
  onCloseDrawer?: () => void;
}
export const ProductsList: React.FC<ProductsListProps> = ({
  campaignData,
  onChange,
  setOpenProductsDrawer,
  openProductsDrawer,
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
  addProductSuccess,
  actionType,
  draftCampaignId,
  detailsDrawerData,
  setDetailsDrawerData,
  onCloseDrawer,
}) => {
  const { assignedParsedProductIds, assignedProductIds, draftProductIds } =
    campaignData;

  const closeDetailsDrawer = () => {
    if (detailsDrawerData?.openProductsDrawer) {
      setDetailsDrawerData &&
        setDetailsDrawerData((prevState: any) => ({
          ...prevState,
          openProductsDrawer: false,
        }));
      onCloseDrawer && onCloseDrawer();
    }
  };
  const {
    columns,
    pageNo,
    pageSize,
    productsResponse,
    setPageNo,
    setPageSize,
    selectedCategoryId,
    setSelectedCategoryId,
    productsData,
    campaignProductsResponse,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    actionToastData,
    isMappingLoading,
    searchAddProducts,
    parsedColumns,
    removeProduct,
    isCampaignProductLoading,
    isSearchAndAddProductLoading,
    handleKeyEnter,
    onSearchSelectEnter,
    handleCancelSearch,
    handleSearchSelectCancelSearch,
    selectedAllProducts,
    onClearSelection,
    parsedSelectedProducts,
    updateIntoSelectedPage,
  } = useProductsList({
    campaignData,
    onChange,
    assignedProductIds,
    setOpenProductsDrawer,
    openProductsDrawer,
    openProductUploadDrawer,
    addProductSuccess,
    draftCampaignId,
    closeDetailsDrawer,
  });

  const getProductData = () => {
    return productsData?.map((item) => ({
      productTitle: {
        title: (
          <ProductTitleWithImage
            product={item.productVariants[0]}
            onClick={() => {}}
          />
        ),
        image: (
          <img
            src={
              !item?.enabled
                ? SHARED_SVGS.NeutralGrey
                : parsedSelectedProducts
                  ? SVGS.Checked
                  : assignedParsedProductIds?.includes(
                        item?.productVariants?.[0]?.id ?? 0
                      )
                    ? SVGS.Checked
                    : SVGS.DefaultCheck
            }
            width={'15px'}
            height={'15px'}
            style={{
              paddingLeft: '4px',
              paddingRight: '12px',
              cursor: 'pointer',
            }}
            onClick={() => {
              if (parsedSelectedProducts) {
                updateIntoSelectedPage(
                  (item?.productVariants?.[0]?.id ?? '').toString()
                );
              } else {
                assignedParsedProductIds?.some(
                  (id) => item?.productVariants?.[0]?.id === id
                )
                  ? onChange(
                      'assignedParsedProductIds',
                      assignedParsedProductIds?.filter(
                        (x) => x !== item?.productVariants?.[0]?.id
                      )
                    )
                  : onChange('assignedParsedProductIds', [
                      ...(assignedParsedProductIds
                        ? assignedParsedProductIds
                        : []),
                      item?.productVariants?.[0]?.id,
                    ]);
              }
            }}
          />
        ),
      },
      scheme: item?.productVariants?.[0]?.promotions?.[0]?.promotion ?? '-',
      price: getFormattedAmount(Number(item.productVariants[0]?.price)),
      packSize: item.productVariants[0]?.packSize ?? '1',
      action: (
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => {
            removeProduct([item.productVariants[0]?.id]);
          }}
        >
          <SHARED_SVGS.DeleteIcon color="#DD360C" height={20} width={20} />
        </div>
      ),
    }));
  };
  return (
    <>
      {detailsDrawerData?.openProductsDrawer ||
      detailsDrawerData?.openCustomersDrawer ||
      detailsDrawerData?.openCustomerUploadDrawer ? null : (
        <div className="campaign-products-list">
          <CustomHeader
            left={['heading']}
            right={
              productsData?.length === 0 || _.isUndefined(productsData)
                ? []
                : ['search', 'pagination', 'break', 'other']
            }
            heading={{
              text: `${
                campaignProductsResponse?.data?.data?.total ?? 0
              } Products Added`,
              fontSize: 14,
            }}
            pagination={{
              startRecord:
                campaignProductsResponse?.data?.data?.startRecord || 0,
              endRecord: campaignProductsResponse?.data?.data?.endRecord || 0,
              totalRecords: campaignProductsResponse?.data?.data?.total || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (campaignProductsResponse?.data?.data?.total || 0) / pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            search={{
              placeholderText: 'Search by Product Name',
              searchActiveScreen: 'addCampaignProducts',
              onCancelSearch: handleCancelSearch,
              showEnterIcon: true,
              handleKeyEnter: handleKeyEnter,
            }}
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
              sales: true,
            }}
            extraJSXElements={[
              <div style={{ ...globalStyles.mR16 }}>
                {/* <CreateCampaignDropdown
              setOpenUploadDrawer={setOpenProductUploadDrawer}
              selectAndSearchClick={setOpenProductsDrawer}
              type={'Product'}
            /> */}
                <div
                  style={{
                    maxHeight: 32,
                    borderRadius: 4,
                    border: '1px solid #32A7E8',
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                    padding: '6px 12px',
                    margin: '0px, 4px',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setOpenProductsDrawer(true);
                    onChange('assignedParsedProductIds', []);
                  }}
                >
                  <img
                    alt="add-circle"
                    src={SHARED_SVGS.AddCircle}
                    width="20px"
                    height="20px"
                    style={{ marginTop: '2px' }}
                  />
                  <div
                    style={{
                      color: '#32A7E8',
                      fontSize: 14,
                    }}
                    className="primary-font-bold"
                  >
                    &nbsp;&nbsp;Select&nbsp;&nbsp;
                  </div>
                </div>
              </div>,
            ]}
          />
          <span style={{ marginBottom: '12px' }}>
            {((campaignData?.assignedParsedProductIds?.length ?? 0) > 0 ||
              parsedSelectedProducts) && (
              <SelectItemTag
                totalCount={campaignProductsResponse?.data?.data?.total ?? 0}
                count={campaignData?.assignedParsedProductIds?.length ?? 0}
                text={
                  parsedSelectedProducts
                    ? 'products are selected.'
                    : 'products on this page are selected.'
                }
                variant={'products'}
                isSelectedAll={parsedSelectedProducts}
                onClearAction={() => {
                  if (parsedSelectedProducts) {
                    onClearSelection && onClearSelection(true);
                  } else {
                    onClearSelection && onClearSelection(false);
                  }
                }}
              />
            )}
          </span>
          {/* <AppliedSmartFilterView /> */}
          {isCampaignProductLoading ? (
            <div style={{ height: '100vh', display: 'flex' }}>
              <TableSkeleton columnCount={2} />
            </div>
          ) : campaignProductsResponse.data?.data?.products.length === 0 ? (
            <CreateCampaignEmptyProducts
              setOpenProductUploadDrawer={setOpenProductUploadDrawer}
              selectAndSearchProductsClick={setOpenProductsDrawer}
            />
          ) : !_.isUndefined(productsData) && productsData?.length > 0 ? (
            <AllInclusiveTable
              columns={parsedColumns}
              data={getProductData() || []}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
              wrapperClassName={'fixActionColumn custom-table'}
            />
          ) : null}
          {((campaignData?.assignedParsedProductIds &&
            campaignData?.assignedParsedProductIds?.length > 0) ||
            parsedSelectedProducts) && (
            <CustomFooter
              customInnerStyles={{
                paddingLeft: 16,
                paddingRight: 16,
                paddingTop: 8,
                paddingBottom: 8,
                width: '100%',
              }}
              customStyles={{
                width: '101.5%',
                position: 'relative',
                left: '-1.5%',
              }}
              // position=''
              left={
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <GetString
                    text={`${
                      parsedSelectedProducts
                        ? 'All'
                        : campaignData?.assignedParsedProductIds?.length
                    } Products Selected`}
                    fontColor="#FFFFFF"
                    fontSize="14px"
                    fontStyle="regular"
                    style={{ marginRight: 6 }}
                  />
                  <div
                    onClick={() => {
                      if (parsedSelectedProducts) {
                        onClearSelection && onClearSelection(true);
                      } else {
                        onClearSelection && onClearSelection(false);
                      }
                    }}
                    style={{ cursor: 'ponter' }}
                  >
                    <GetString
                      text={'Clear Selection'}
                      fontColor="#DD360C"
                      fontSize="14px"
                      fontStyle="regular"
                      style={{
                        cursor: 'pointer',
                      }}
                    />
                  </div>
                </div>
              }
              right={
                <div className="custom-footer-container">
                  <DualButton
                    primary={{
                      text: `${
                        campaignData?.assignedParsedProductIds?.length ===
                          productsData?.length || parsedSelectedProducts
                          ? 'Remove All'
                          : 'Remove'
                      }`,
                      styles: { fontWeight: '600' },
                      onClick: () => {
                        removeProduct(
                          campaignData?.assignedParsedProductIds ?? []
                        );
                        onChange('assignedParsedProductIds', []);
                      },
                      disabled: false,
                      backgroundColor: '#DD360C',
                      width: '122px',
                      fontColor: 'white',
                      border: '1px solid #DD360C',
                      borderRadius: '4px',
                      height: '44px',

                      icon: (
                        <SHARED_SVGS.MinusComponent
                          color={'white'}
                          height={20}
                          width={20}
                        />
                      ),
                    }}
                  />
                </div>
              }
            />
          )}
        </div>
      )}

      <SearchSelectProductsDrawer
        drawerOpen={detailsDrawerData?.openProductsDrawer || openProductsDrawer}
        onClose={() => {
          closeDetailsDrawer();
          setOpenProductsDrawer(false);
          onChange('draftProductIds', []);
          dispatch(clearAppliedFilter());
        }}
        columns={columns}
        assignedProductIds={assignedProductIds}
        selectedAllProducts={selectedAllProducts}
        onClearSelection={onClearSelection}
        updateIntoSelectedPage={updateIntoSelectedPage}
        productIds={draftProductIds ?? []}
        onChange={onChange}
        productsListResponse={productsResponse}
        setPageNo={setSearchAddPageNo}
        pageNo={searchAddPageNo}
        pageSize={searchAddPageSize}
        setPageSize={setSearchAddPageSize}
        searchAddProducts={searchAddProducts}
        isMappingLoading={isMappingLoading}
        isSearchAndAddProductLoading={isSearchAndAddProductLoading}
        onSearchSelectEnter={onSearchSelectEnter}
        handleSearchSelectCancelSearch={handleSearchSelectCancelSearch}
      />
    </>
  );
};
