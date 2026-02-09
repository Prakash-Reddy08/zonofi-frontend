import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React, { useContext, useState, useEffect } from 'react';
import { useAllProducts } from '../hooks/use-all-products';
import { getFormattedAmount } from '@zonofi/common';
import {
  Chips,
  ChipsListItem,
  ProductImage,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  globalStyles,
  SegmentTag,
  SegmentTagsPopup,
  PriceListDropdown,
} from '@zonofi/shared';
import { SelectedProduct } from '../hooks/interface';
import {
  ListInputItemOptions,
  POLineData,
  SchemeTypes,
  SiftScreenEnum,
  StringInputItemOptions,
  useEditOrderMutation,
} from '@zonofi/seller-rtk-store';
import { AddToCartBtn } from '../components/add-to-cart-btn';
import _ from 'lodash';
import { Tooltip } from '@mui/material';

interface ChatActionCreateOrderAllProductsProps {
  getCategoryStyles: any;
  productsInCart: POLineData[];
  handleAddToCart: (selectedProduct: SelectedProduct) => void;
  handleRemoveFromCart: (selectedProduct: SelectedProduct) => void;
  handleChangeQuantity: (selectedProduct: SelectedProduct) => void;
  editOrderResponse: ReturnType<typeof useEditOrderMutation>[1];
  addToCartAPIResponse: any;
  selectedPriceList: { id: string; name: string };
  setSelectedPriceList: React.Dispatch<
    React.SetStateAction<{ id: string; name: string }>
  >;
}

export const ChatActionCreateOrderAllProducts: React.FC<
  ChatActionCreateOrderAllProductsProps
> = ({
  getCategoryStyles,
  productsInCart,
  handleAddToCart,
  handleRemoveFromCart,
  handleChangeQuantity,
  editOrderResponse,
  addToCartAPIResponse,
  selectedPriceList,
  setSelectedPriceList,
}) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    fetchProductsResponse,
    productVariantIdToEditStateMap,
  } = useAllProducts({
    editOrderResponse,
    addToCartAPIResponse,
    selectedPriceList,
    setSelectedPriceList,
  });

  const [visibleTagsCount, setVisibleTagsCount] = useState(2);

  const updateVisibleTags = () => {
    if (window.innerWidth < 1279) {
      setVisibleTagsCount(1);
    } else if (window.innerWidth >= 1280 && window.innerWidth <= 1479) {
      setVisibleTagsCount(2);
    } else {
      setVisibleTagsCount(3);
    }
  };

  useEffect(() => {
    updateVisibleTags();
    window.addEventListener('resize', updateVisibleTags);
    return () => window.removeEventListener('resize', updateVisibleTags);
  }, []);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <>
      <div className="create-order-product-list-header">
        <CustomHeader
          left={['other']}
          right={['search', 'filter', 'pagination']}
          extraJSXElements={[
            <PriceListDropdown
              onChange={(value) => {
                setSelectedPriceList({
                  id: value.priceListId,
                  name: value.title,
                });
              }}
              value={{
                id: selectedPriceList.id,
                title: selectedPriceList.name,
              }}
              className="create-order-product-list-price-list"
            />,
          ]}
          SiftScreenType={SiftScreenEnum.PRODUCTS_SCREEN}
          filter={{
            stringInputItemOptions: [StringInputItemOptions.skuCode],
            listInputItemOptions: [
              ListInputItemOptions.divisions,
              ListInputItemOptions.categories,
            ],
          }}
          search={{
            handleKeyEnter: () => {},
            showSearchCard: false,
            isLoading: fetchProductsResponse?.isLoading,
            placeholderText: 'Search with product title',
          }}
          pagination={{
            startRecord: fetchProductsResponse?.data?.startRecord || 1,
            endRecord: fetchProductsResponse?.data?.endRecord || 0,
            totalRecords: fetchProductsResponse?.data?.total || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (fetchProductsResponse?.data?.total || 0) / pageSize
            ),
            pageSize: pageSize,
            setPageSize: (pageSize) => {
              setPageSize(pageSize);
              setPageNo(1);
            },
          }}
        />
      </div>
      <AppliedSmartFilterView />
      {fetchProductsResponse?.isLoading ? (
        <div className="create-order-loading">
          <TableSkeleton columnCount={3} />
        </div>
      ) : (
        <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
          <div className="createOrderList">
            <table className="order-table">
              <thead>
                <tr>
                  <th className="primary-font-regular">Product Title</th>
                  <th className="primary-font-regular">Price</th>
                  <th
                    className="primary-font-regular"
                    style={{ paddingLeft: 28 }}
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {fetchProductsResponse?.data?.products?.map((product) => {
                  const productVariant = product?.productVariants?.[0];
                  const productInCart = productsInCart?.find(
                    (i) => i?.productVariantId === productVariant?.id
                  );
                  const isLoading =
                    productVariantIdToEditStateMap[productVariant?.id || 0]
                      ?.isLoading || false;
                  const isAddingToCart =
                    productVariantIdToEditStateMap[productVariant?.id || 0]
                      ?.isAdding || false;
                  const categoryChips: ChipsListItem[] =
                    productVariant?.categories?.map((cat) => {
                      const { backgroundColor, color } = getCategoryStyles(cat);
                      return {
                        backgroundColor,
                        color,
                        text: cat.categoryName,
                      };
                    }) || [];

                  const segments = productVariant?.segments || [];
                  const visibleSegments = segments.slice(0, visibleTagsCount);
                  const moreSegments = segments.slice(visibleTagsCount);

                  const disc = Number(
                    productVariant?.promotions?.[0]?.discount
                  );
                  //@ts-ignore
                  const discType = productVariant?.promotions[0]?.promotionType;
                  const cfaId = productVariant?.cfas
                    ? productVariant?.cfas[0]?.cfaId
                    : '';
                  const isActiveForOrder =
                    productVariant?.isActiveForOrderCfaIds
                      ? productVariant?.isActiveForOrderCfaIds?.includes(cfaId)
                      : true;

                  let discountedPrice;
                  if (disc) {
                    const orgPrice = productVariant?.price;
                    const discAmt = orgPrice * disc;
                    discountedPrice = orgPrice - discAmt;
                  }
                  return (
                    <tr key={product?.id} className="product-row">
                      <td>
                        <div className="product-info">
                          <ProductImage
                            productImage={
                              productVariant?.assets?.[0]?.redirectUrl
                            }
                          />
                          <div className="product-content-section">
                            <div className="product-title primary-font-bold">
                              {product?.productVariants?.[0]?.name}
                            </div>
                            <Tooltip
                              title={(
                                product?.productVariants?.[0]?.facets || []
                              )
                                ?.map(
                                  (item) =>
                                    `${item?.name}: ${item?.values?.[0]?.facetValue}`
                                )
                                .join(' • ')}
                            >
                              <span className="primary-font-regular product-title-with-image-facets">
                                {(
                                  product?.productVariants?.[0]?.facets || []
                                )?.map((item, i, arr) => {
                                  return `${item?.name}: ${
                                    item?.values?.[0]?.facetValue
                                  }${i < arr.length - 1 ? ' • ' : ''}`;
                                })}
                              </span>
                            </Tooltip>

                            <div
                              style={{
                                ...globalStyles.displayFlex,
                                ...globalStyles.flexRowAlCenter,
                                gap: 6,
                              }}
                            >
                              {visibleSegments.map((item, index) =>
                                item ? (
                                  <div
                                    key={index}
                                    style={{
                                      marginBottom: '4px',
                                    }}
                                  >
                                    <SegmentTag
                                      key={index}
                                      mainText={item.segmentName}
                                      style={{
                                        paddingTop: 3,
                                        paddingBottom: 3,
                                      }}
                                    />
                                  </div>
                                ) : null
                              )}

                              {moreSegments.length > 0 && (
                                <SegmentTagsPopup tags={moreSegments} />
                              )}

                              {categoryChips.length > 0 && (
                                <div className="product-category-section">
                                  <Chips tags={categoryChips} />
                                </div>
                              )}
                            </div>

                            <div className="product-promotion primary-font-regular">
                              {productVariant?.promotions &&
                                productVariant?.promotions?.length !== 0 &&
                                productVariant.promotions.map((item) => (
                                  <div
                                    className={`product-promotion-item ${
                                      SchemeTypes.BUYXGETY ===
                                      item?.promotionType
                                        ? 'buy-x-get-y'
                                        : 'buy-x-get-discount'
                                    }`}
                                  >
                                    <img
                                      src={
                                        SchemeTypes.BUYXGETY ===
                                        item?.promotionType
                                          ? SHARED_SVGS.FreeOfferSVG
                                          : SHARED_SVGS.DiscountOfferSVG
                                      }
                                      width="20"
                                      height="20"
                                      alt="discount"
                                    />
                                    <span className="product-promotion-item-text primary-font-regular">
                                      {item?.name}
                                      {/* {item?.promotionType ===
                                      SchemeTypes.BUYXGETY
                                        ? `Buy ${item?.minQtyASC}, get ${item?.freeQtyASC} free`
                                        : `Buy ${item?.minQtyASC}, get ${item?.discount}% Discount`} */}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="product-price primary-font-regular">
                        {/* {getFormattedAmount((productVariant?.price ?? 0) )} */}
                        {productVariant?.MRP &&
                        productVariant?.MRP > 0 &&
                        productVariant?.MRP > productVariant?.price ? (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                              justifyContent: 'flex-start',
                              padding: 0,
                            }}
                          >
                            <span className="primary-font-regular">
                              {getFormattedAmount(productVariant?.price ?? 0)}
                            </span>
                            <span
                              className="primary-font-regular"
                              style={{
                                fontSize: 12,
                                textDecorationLine: 'line-through',
                                opacity: 0.7,
                                textAlign: 'right',
                                color: theme.details.subheader,
                              }}
                            >
                              {getFormattedAmount(productVariant?.MRP ?? 0)}
                            </span>
                          </div>
                        ) : (
                          <span className="primary-font-regular">
                            {getFormattedAmount(productVariant?.price ?? 0)}
                          </span>
                        )}
                      </td>
                      <td className="product-action">
                        <AddToCartBtn
                          isAddingToCart={isAddingToCart}
                          isLoading={isLoading}
                          handleAddToCart={() => {
                            handleAddToCart({
                              productVariantId:
                                product?.productVariants?.[0]?.id,
                              minOrderQty:
                                product?.productVariants?.[0]?.minOrderQty,
                              orderId: productInCart?.orderId,
                              priceListId: selectedPriceList?.id,
                            });
                          }}
                          handleQuantityChange={(value) => {
                            if (value === productInCart?.quantity) return;
                            handleChangeQuantity({
                              productVariantId:
                                product?.productVariants?.[0]?.id,
                              minOrderQty:
                                product?.productVariants?.[0]?.minOrderQty,
                              qty: productInCart?.quantity,
                              newQty: value,
                              orderId: productInCart?.orderId,
                            });
                          }}
                          isAddedToCart={productInCart !== undefined}
                          quantity={productInCart?.quantity}
                          handleDelete={() => {
                            handleRemoveFromCart({
                              productVariantId:
                                product?.productVariants?.[0]?.id,
                              minOrderQty:
                                product?.productVariants?.[0]?.minOrderQty,
                              qty: productInCart?.quantity,
                              orderId: productInCart?.orderId,
                            });
                          }}
                          moq={product?.productVariants?.[0]?.minOrderQty ?? 1}
                          quantityMultiplier={
                            product?.productVariants?.[0]?.qtyMultiplier ?? 1
                          }
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};
