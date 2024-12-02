import {
  AppliedSmartFilterView,
  CustomHeader,
  OfferTooltip,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  getTagItem,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
} from '@zonofi/shared';
import React from 'react';
import { useProductsList } from '../hooks/useProductsList';
import { getFormattedAmount } from '@zonofi/common';
import { EmptyView } from '@zonofi/commerce-design-system';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import {
  StringInputItemOptions,
  ListInputItemOptions,
  SchemeTypes,
  CategoryFilterItem,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { ProductTitleWithImageCommon } from '@zonofi/commerce-common';
import { GetString } from '@zonofi/zo-components';
import Icon from 'react-native-easy-icon';

interface ProductsListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}
export const ProductsList: React.FC<ProductsListProps> = ({
  campaignData,
  onChange,
}) => {
  const { productsIds, assignedProductIds } = campaignData;
  const {
    columns,
    pageNo,
    pageSize,
    productsResponse,
    setPageNo,
    setPageSize,
    selectedCategoryId,
    setSelectedCategoryId,
  } = useProductsList({ campaignData, onChange, assignedProductIds });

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

  const getProductData = () => {
    if (productsResponse.isSuccess) {
      return productsResponse.data.products.map((item) => ({
        sku: {
          title: (
            <ProductTitleWithImageCommon
              product={{
                name: item.productVariants[0].name,
                sku: item.parentSku,
                categories: [],
                redirectUrl: item.productVariants[0]?.assets[0]?.redirectUrl,
              }}
              onClick={() => {}}
            />
          ),
          // <GetString text={item.parentSku} fontColor="#32A7E8" />,
          image: (
            <img
              src={
                assignedProductIds?.includes(
                  item.productVariants?.[0]?.id.toString()
                )
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : productsIds?.includes(
                      item.productVariants[0]?.id?.toString()
                    )
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor: assignedProductIds?.includes(
                  item.productVariants?.[0]?.id.toString()
                )
                  ? 'default'
                  : 'pointer',
              }}
              onClick={() => {
                if (
                  !assignedProductIds?.includes(
                    item.productVariants?.[0]?.id.toString()
                  )
                ) {
                  productsIds?.some(
                    (id) => item.productVariants?.[0]?.id.toString() === id
                  )
                    ? onChange(
                        'productsIds',
                        productsIds?.filter(
                          (x) => x !== item?.productVariants?.[0]?.id.toString()
                        )
                      )
                    : onChange('productsIds', [
                        ...productsIds,
                        item?.productVariants?.[0]?.id.toString(),
                      ]);
                }
              }}
            />
          ),
        },
        productTitle: [
          item?.productVariants?.[0]?.name ? (
            <TexWithTruncate
              title={item?.productVariants?.[0]?.name}
              truncateValue={20}
            />
          ) : (
            '-'
          ),
          item?.productVariants?.[0]?.promotions &&
          !isEmpty(item?.productVariants?.[0]?.promotions) ? (
            <div style={{}}>
              {item?.productVariants?.[0]?.promotions
                .slice(0, 2)
                .map((item) => {
                  return (
                    <OfferTooltip
                      variant={
                        item?.promotionType === SchemeTypes.BUYXGETY
                          ? 'Free Product'
                          : 'Discount'
                      }
                      text={
                        item?.promotionType === SchemeTypes.BUYXGETY
                          ? `Buy ${item?.minQtyASC} Qty, get ${item?.freeQtyASC} free`
                          : `Buy ${item?.minQtyASC} Qty, get ${item?.discount} % off`
                      }
                      promotionId={item?.id}
                    />
                  );
                })}
            </div>
          ) : null,
        ],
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
              item?.productVariants?.[0]?.categories ?? [],
              item.productVariants?.[0],
              'categoryName',
              20,
              2
            )}
          </div>
        ),
        price: getFormattedAmount(Number(item.productVariants[0]?.PTR) / 100),
      }));
    }

    return [];
  };
  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'break', 'pagination']}
        heading={{ text: 'Products List', fontSize: 14 }}
        pagination={{
          startRecord: productsResponse?.data?.startRecord || 0,
          endRecord: productsResponse?.data?.endRecord || 0,
          totalRecords: productsResponse?.data?.total || 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil((productsResponse?.data?.total || 0) / pageSize),
          setPageSize: setPageSize,
          pageSize: pageSize,
        }}
        search={{
          placeholderText: 'Search by Product Name',
          searchActiveScreen: 'campaignAddProducts',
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
      />
      <AppliedSmartFilterView />
      {productsResponse.isLoading ? (
        <div style={{ height: '100vh', display: 'flex' }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : productsResponse.data?.products.length === 0 ? (
        <EmptyView header={'Product not found'} />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getProductData() || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
        />
      )}
    </div>
  );
};
