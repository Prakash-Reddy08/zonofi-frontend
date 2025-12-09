import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  SelectItemTag,
} from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  Tag,
  getTagItem,
  globalStyles,
} from '@zonofi/shared';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import {
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  CategoryFilterItem,
  ProductVariants,
  Product,
} from '@zonofi/seller-rtk-store';
import { ProductSearchFooter } from '../sections/product-search-footer';
import './search-select-products-drawer.scss';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount } from '@zonofi/common';
import { SVGS } from '@zonofi/commerce-design-system';
interface SearchSelectProductsDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  productsListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  assignedProductIds?: string[];
  onChange: (key: string, val: any) => void;
  productIds?: number[];
  searchAddProducts: () => void;
  isMappingLoading: boolean;
  isSearchAndAddProductLoading: boolean;
  onSearchSelectEnter: () => void;
  handleSearchSelectCancelSearch: () => void;
  selectedAllProducts?: boolean;
  onClearSelection?: (onClearSelection: boolean) => void;
  updateIntoSelectedPage?: (id: string) => void;
}

export const SearchSelectProductsDrawer: React.FC<
  SearchSelectProductsDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  productsListResponse,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  assignedProductIds,
  onChange,
  productIds,
  searchAddProducts,
  isMappingLoading,
  onSearchSelectEnter,
  isSearchAndAddProductLoading,
  handleSearchSelectCancelSearch,
  selectedAllProducts,
  onClearSelection,
  updateIntoSelectedPage,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>();

  const renderItems = (
    itemsList: CategoryFilterItem[],
    item: ProductVariants,
    key: string,
    truncate: number,
    maxLimit: number
  ) => {
    let limit = maxLimit;
    if (item?.id === selectedCategoryId) {
      limit = itemsList?.length;
    }
    return (
      <div>
        {itemsList?.length > 0 ? (
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            {itemsList && (
              <div
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: 200,
                }}
              >
                <div
                  style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                    width: 'auto',
                  }}
                >
                  <div
                    style={{
                      flexDirection: 'row',
                      height: 'auto',
                      flexWrap: 'wrap',
                      width: 'auto',
                      maxWidth: 200,
                    }}
                  >
                    {itemsList
                      ?.slice(0, limit)
                      .map(
                        (item: any) =>
                          item &&
                          getTagItem(
                            item[key],
                            truncate,
                            false,
                            false,
                            () => null
                          )
                      )}
                  </div>
                  {itemsList?.length > maxLimit && (
                    <div
                      onClick={() => {
                        setSelectedCategoryId(
                          selectedCategoryId === item?.id ? 0 : item?.id
                        );
                      }}
                      style={{
                        minWidth: 25,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      {selectedCategoryId === item?.id ? (
                        <Icon
                          type={'antdesign'}
                          name={'caretup'}
                          size={14}
                          color={'#A7C7EC'}
                          style={{ marginLeft: -15, zIndex: 58597 }}
                        />
                      ) : (
                        <div
                          style={{
                            borderColor: 'transparent',
                            borderStyle: 'solid',
                            borderWidth: 1,
                            borderRadius: 4,
                            backgroundColor: '#4481B41A',
                            width: 'max-content',
                          }}
                        >
                          <GetString
                            text={`+ ${itemsList?.length - maxLimit}`}
                            fontStyle="regular"
                            fontSize="13px"
                            fontColor="#8C8C8C"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <GetString
            text={'-'}
            fontStyle="regular"
            fontSize="16px"
            fontColor="#8C8C8C"
          />
        )}
      </div>
    );
  };
  const getProductData = (data: Product[]) => {
    return data?.map((item) => {
      const product = item.productVariants?.[0];

      const allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      const additionalOffers = allOffers.slice(2);

      return {
        productTitle: {
          title: (
            <ProductTitleWithImage
              product={product}
              onClick={() => {}}
              noAction={true}
            />
          ),
          image: (
            <div
              onClick={() => {
                if (selectedAllProducts && product?.enabled) {
                  updateIntoSelectedPage &&
                    updateIntoSelectedPage(product?.id?.toString());
                } else {
                  if (
                    !assignedProductIds?.includes(product?.id?.toString()) &&
                    product?.enabled
                  ) {
                    productIds?.some((id) => product.id === id)
                      ? onChange(
                          'draftProductIds',
                          productIds?.filter((x) => x !== product?.id)
                        )
                      : //@ts-ignore
                        onChange('draftProductIds', [
                          ...productIds,
                          product?.id,
                        ]);
                  }
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              <img
                src={
                  !product?.enabled
                    ? SHARED_SVGS.NeutralGrey
                    : selectedAllProducts
                      ? SVGS.Checked
                      : assignedProductIds?.includes(
                            (product?.id ?? '')?.toString()
                          )
                        ? SHARED_SVGS.ChechBoxGreySVG
                        : !product?.enabled
                          ? SHARED_SVGS.NeutralGrey
                          : productIds?.includes(product.id ?? 0)
                            ? SVGS.Checked
                            : SVGS.DefaultCheck
                }
                width={'15px'}
                height={'15px'}
                style={{
                  paddingLeft: '4px',
                  paddingRight: '12px',
                  cursor:
                    assignedProductIds?.includes(
                      (product?.id ?? '')?.toString()
                    ) || !product?.enabled
                      ? 'default'
                      : 'pointer',
                }}
              />
            </div>
          ),
        },

        categories: (
          <div
            style={{
              maxWidth: 200,
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            {renderItems(
              product?.categories ?? [],
              product,
              'categoryName',
              20,
              2
            )}
          </div>
        ),
        status: (
          <Tag
            style={{
              backgroundColor: product?.enabled ? '#CCEFE0' : '#F7CFC5',
              text: product?.enabled ? '#135439' : '#631805',
              borderColor: 'transparent',
              borderRadius: 4,
            }}
            isBold={false}
            label={product?.enabled ? 'Enabled' : 'Disabled'}
            borderless={true}
            letterSpacing={false}
            variant="small"
          />
        ),
        moq: product?.minOrderQty ?? '-',
        scheme: product?.promotions?.[0]?.promotion ?? '-',
        price: product?.price ? getFormattedAmount(product?.price ?? 0) : '-',
      };
    });
  };

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <img
        src={SHARED_SVGS?.CloseCrossIcon}
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-product-drawer">
        <div
          style={{
            height: 60,
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            paddingRight: 16,
            position: 'relative',
          }}
        >
          <CustomHeader
            left={['action', 'heading']}
            right={['search', 'filter', 'break', 'pagination']}
            heading={{ text: 'Select Products', fontSize: 14 }}
            pagination={{
              startRecord: productsListResponse?.data?.startRecord || 0,
              endRecord: productsListResponse?.data?.endRecord || 0,
              totalRecords: productsListResponse?.data?.total || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (productsListResponse?.data?.total || 0) / pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            actionJsxElement={renderColseIcon()}
            search={{
              placeholderText: 'Search by Product Name',
              searchActiveScreen: 'campaignAddProducts',
              handleKeyEnter: onSearchSelectEnter,
              showEnterIcon: true,
              onCancelSearch: handleSearchSelectCancelSearch,
            }}
            filter={{
              stringInputItemOptions: [StringInputItemOptions.skuCode],
              listInputItemOptions: [
                ListInputItemOptions.activeStatus,
                ListInputItemOptions.divisions,
                ListInputItemOptions.categories,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ],
              sales: true,
            }}
            SiftScreenType={SiftScreenEnum.SEARCH_SELECT_PRODCUTS}
          />
        </div>
        <AppliedSmartFilterView />
        {((productIds?.length ?? 0) > 0 || selectedAllProducts) && (
          <SelectItemTag
            totalCount={productsListResponse?.data?.total}
            count={productIds?.length ?? 0}
            text={
              selectedAllProducts
                ? 'products are selected.'
                : 'products on this page are selected.'
            }
            variant={'products'}
            isSelectedAll={selectedAllProducts}
            onClearAction={() => {
              if (selectedAllProducts) {
                onClearSelection && onClearSelection(true);
              } else {
                onClearSelection && onClearSelection(false);
              }
            }}
          />
        )}

        <div
          style={{
            margin: '12px 16px',
            height: '90%',
            backgroundColor: '#FFF',
          }}
        >
          {isSearchAndAddProductLoading ? (
            <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : productsListResponse?.data?.products?.length === 0 ? (
            <EmptyView header={'Product not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getProductData(productsListResponse?.data?.products ?? [])}
              wrapperClassName={'fixActionColumn custom-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          )}
        </div>
      </div>
      <ProductSearchFooter
        selectedIds={productIds ?? []}
        setSelectedIds={(ids) => {
          onChange('draftProductIds', ids);
        }}
        selectedAllProducts={selectedAllProducts}
        onClearSelection={onClearSelection}
        searchAddProducts={searchAddProducts}
        isMappingLoading={isMappingLoading}
        assignedProductIds={assignedProductIds ?? []}
      />
    </DrawerWrapperNew>
  );
};
