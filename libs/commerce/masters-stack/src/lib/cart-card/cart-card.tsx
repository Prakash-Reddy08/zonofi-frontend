import {
  CustomPopUp,
  ThemeContext,
  colors,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { AddToCart } from '@zonofi/seller-utilities';
import { StyleSheet, Text, View } from 'react-native';
import _ from 'lodash';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import { POLineData } from '@zonofi/seller-rtk-store';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';

/* eslint-disable-next-line */
export interface CartCardProps {
  index: number;
  data: POLineData;
}

export const CartCard: React.FC<CartCardProps> = ({ index, data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [productDetailsModalOpen, setProductDetailsModalOpen] = useState(false);
  const [activeProductDetailsId, setActiveProductDetailsId] = useState(0);

  return (
    <>
      <View
        style={{
          backgroundColor:
            index % 2 === 0
              ? colors.transparent.color
              : colors.blueYonder.opacity5,
          paddingVertical: 16,
          paddingHorizontal: 12,
        }}
      >
        <View style={styles.row}>
          <View>
            <View style={styles.rowCenter}>
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.filter.text,
                  fontSize: 14,
                }}
              >
                SKU Code -
              </Text>
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.steelBlue.color,
                  fontSize: 14,
                  textDecorationLine: 'underline',
                  //@ts-ignore
                  cursor: 'pointer',
                }}
                onPress={() => {
                  setProductDetailsModalOpen(true);
                  setActiveProductDetailsId(Number(data?.product?.sku));
                }}
              >
                {data.product.sku}
              </Text>
            </View>
            {data?.product?.description?.length < 30 ? (
              <Text
                style={{
                  ...theme.fontConfig.bold,
                  fontSize: 16,
                  color: theme.text.primary,
                }}
              >
                {data?.product?.description ?? '-'}
              </Text>
            ) : (
              <CustomPopUp
                icon={
                  <Text
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      padding: 0,
                      margin: 0,
                      marginBottom: 3,
                    }}
                  >
                    {titleTruncate(data?.product?.description ?? '-', 30)}
                  </Text>
                }
                arrow={true}
                color={'#9399B0'}
                event={'hover'}
                content={
                  <Text
                    style={{
                      color: colors.white.color,
                      fontSize: 16,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {data?.product?.description}
                  </Text>
                }
                padding={'10px'}
                border={{
                  borderRadius: 3,
                }}
              />
            )}
            {data.promotionId !== 0 && (
              <View style={{ flexDirection: 'row' }}>
                <OfferTooltip
                  offerApplied={true}
                  promotionId={data.promotionId}
                />
              </View>
            )}
          </View>
          <AddToCart
            selectedOrder={{
              id: data.productVariantId,
              orderLineId: data.orderLineId,
              ...data.product,
            }}
            fromCart={true}
            minWidth={150}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.rowCenter}>
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: theme.filter.text,
                fontSize: 14,
              }}
            >
              {`PTS: ${getFormattedAmount(
                Number(data.unitPrice) / 100
              )} | Tax: ${getFormattedAmount(
                (Number(data.linePriceWithTax) - Number(data.linePrice)) / 100
              )} ${
                Number(data?.linePrice) - Number(data.discountedLinePrice) > 0
                  ? '| Savings: '
                  : ''
              }`}
              {Number(data?.linePrice) - Number(data.discountedLinePrice) >
                0 && (
                <Text
                  style={{
                    ...theme.fontConfig.regular,
                    color: colors.middleGreen.color,
                    fontSize: 14,
                  }}
                >
                  {`${getFormattedAmount(
                    (Number(data?.linePrice) -
                      Number(data.discountedLinePrice)) /
                      100
                  )}`}
                </Text>
              )}
            </Text>
          </View>
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 16,
              color: theme.text.primary,
            }}
          >
            {`${getFormattedAmount(
              Number(data?.proratedLinePriceWithTax) / 100
            )}`}
          </Text>
        </View>
      </View>
      <ProductDetailsDrawer
        open={productDetailsModalOpen}
        closeDrawer={() => {
          setProductDetailsModalOpen(false);
          setActiveProductDetailsId(0);
        }}
        selectedId={activeProductDetailsId}
      />
    </>
  );
};

const styles = StyleSheet.create({
  tag: {
    borderRadius: 2,
    borderColor: colors.chineseWhite.primary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
});

export default CartCard;
