import React, { useEffect, useMemo, useState } from 'react';
import './order-details-screen.scss';
import {
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  OrderStatusBadge,
  OrderInfoCard,
  SortDirection,
  PromotionChips,
  AddDiscount,
  LineDiscountCard,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CatalogueView,
  getCatalogConfig,
  useAppSelector,
  useGetTrackPODetailsMutation,
} from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { isEmpty } from 'lodash';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();

  const catalogueConfig = useAppSelector(getCatalogConfig);

  const showImageViaConfig = useMemo(
    () => catalogueConfig === CatalogueView.ListWithImagesView,
    [catalogueConfig]
  );

  const [unitPrices, setUnitPrices] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (orderId) {
      fetchPODetailsApi({
        workspaceId: sellerWorkspaceId,
        body: {
          pofileId: orderId,
          includeInvoice: true,
          includePromotion: true,
          includeTax: true,
          sortBy: 'sequence',
          sortDirection: SortDirection.ASCENDING,
          includePromotionData: true,
        },
      });
    }
  }, [orderId]);

  const poDetailsData = pODetailsApiResponse.data;

  useEffect(() => {
    if (poDetailsData?.lines) {
      const initialPrices: { [key: string]: string } = {};
      poDetailsData.lines.forEach((item, index) => {
        const key = item.productVariantId;
        initialPrices[key] = String(Number(item.unitPrice) / 100);
      });
      setUnitPrices(initialPrices);
    }
  }, [poDetailsData]);

  const orderRelatedInfo = useMemo(() => {
    if (!poDetailsData) return [];

    return [
      {
        id: 0,
        icon: SVGS.OrderIconGray,
        title: 'Order ID',
        value: `${poDetailsData.refOrderNumber ?? 'N/A'} • ${
          poDetailsData.skuCount ?? 0
        } SKU’s • ${getCalculatedAmount(poDetailsData.total ?? 0) ?? 'N/A'}`,
      },
      {
        id: 1,
        icon: SVGS.UserIconGray,
        title: 'Ordered By',
        value: poDetailsData.orderedBy || 'N/A',
      },
      ...(poDetailsData?.tags?.length > 0
        ? [
            {
              id: 2,
              icon: SVGS.TagIconGray,
              title: 'Tags',
              value: poDetailsData.tags,
            },
          ]
        : []),
    ];
  }, [poDetailsData]);

  return (
    <ScreenWrapper>
      <Header
        title="Order Details"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />

      <View className="order-details-container">
        <View className="order-details-summary-card">
          <OrderStatusBadge status={poDetailsData?.orderState ?? ''} />
          <Text className="order-details-summary-card-heading font-semibold">
            {`Order from ${poDetailsData?.customerFirmName ?? 'N/A'}`}
          </Text>

          {orderRelatedInfo.map((item) => (
            <OrderInfoCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              value={item.value}
            />
          ))}
        </View>

        {!isEmpty(poDetailsData?.lines) && (
          <View className="order-details-product-card">
            <Text className="order-details-product-card-title font-semibold">
              {`${poDetailsData?.lines.length} Products`}
            </Text>

            <View className="order-details-products-wrapper">
              {poDetailsData?.lines.map((lineItem, index) => {
                const key = lineItem.productVariantId;
                const source =
                  lineItem.productVariant?.assetUrl ?? SVGS.EmptyProduct;

                return (
                  <View key={key}>
                    <View className="order-details-product-line-card">
                      {showImageViaConfig && (
                        <View className="order-details-image">
                          <img src={source} width={74} height={86} />
                        </View>
                      )}

                      <View className="order-details-product-info">
                        <View>
                          <Text className="order-details-product-info-title font-regular">
                            {lineItem.productVariant?.translations?.[0]?.name}
                          </Text>

                          <View className="order-details-promotions">
                            {lineItem?.promotionNames.length > 0 && (
                              <PromotionChips
                                promotions={lineItem.promotionNames}
                              />
                            )}

                            {!lineItem?.lineDiscount?.discount && (
                              <AddDiscount
                                showDot={
                                  lineItem?.promotionNames.filter(
                                    (name) => name !== 'Inline Discount'
                                  ).length > 0
                                }
                                onPress={() => {}}
                              />
                            )}

                            {lineItem?.lineDiscount?.discount && (
                              <LineDiscountCard
                                discount={Number(
                                  lineItem?.lineDiscount?.discount
                                )}
                                linePrice={Number(lineItem?.linePrice)}
                                discountedLinePrice={Number(
                                  lineItem?.discountedLinePrice
                                )}
                                isPercent={
                                  lineItem?.lineDiscount?.discountType ===
                                  'percent'
                                }
                                onRemove={() => {}}
                              />
                            )}
                          </View>
                        </View>

                        <View className="rupee-input-container">
                          <Text className="rupee-input-container-text font-semibold">
                            ₹
                          </Text>
                          <input
                            type="text"
                            className="rupee-input-view font-semibold"
                            placeholder="Enter"
                            value={unitPrices[key] ?? ''}
                            onChange={(e) =>
                              setUnitPrices((prev) => ({
                                ...prev,
                                [key]: e.target.value,
                              }))
                            }
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};
