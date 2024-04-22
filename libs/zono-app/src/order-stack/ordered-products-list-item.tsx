import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { getFormattedAmount } from '../helpers';
import {
  LineData,
  POLines,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { PromotionTag } from '../cart-stack';
import { NewTag } from '../common';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { ProductPromotionApplied } from './product-promotion-applied';
import Divider from '../common/divider';

interface OrderedProductsListItemProps {
  code: string;
  tag: string;
  promotionId?: string[];
  name: string;
  promotionPrice?: number;
  invoicedAmt: number;
  pts: number;
  qty: number;
  variant?: string;
  gstPercent: number;
  gstPrice: number;
  invoicedItems?: number;
  orderedAmt?: number;
  showDivider?: boolean;
  orderNumber?: string;
  coNumber?: string;
  orderSavings?: number;
  navigateToProduct?: () => void;
  item?: LineData | POLines;
  index?: number;
}

export const OrderedProductsListItem: React.FC<
  OrderedProductsListItemProps
> = ({
  code,
  item,
  tag,
  name,
  promotionPrice,
  invoicedAmt,
  pts,
  qty,
  variant,
  gstPercent,
  gstPrice,
  promotionId,
  invoicedItems,
  orderedAmt,
  showDivider,
  orderNumber,
  coNumber,
  orderSavings,
  navigateToProduct,
  index,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();
  const [more, setMore] = React.useState(false);

  useEffect(() => {
    if (promotionId && !_.isEmpty(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: Number(promotionId[0]),
      });
    }
  }, [promotionId, sellerWorkspaceId]);

  const orderDetails = `${Strings.SKU_X.replace('X', '')} ${code} ${
    orderNumber
      ? `${Strings.LINE_SEPARATOR} ${Strings.ORDER_X.replace(
          'X',
          orderNumber.toString()
        )}`
      : ''
  }`;

  const backgroundColors = ['#FEE2BE', '#C8FAF9', '#F9D5FE', '#FDF7BC'];

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.pV2,
        globalStyles.mV6,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.pH12]}>
        <ThreeVerticalSectionsCard
          border={true}
          isShowDefaultContainerStyle={false}
          firstSection={
            <View style={[globalStyles.flexColumn]}>
              <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
                <Text
                  style={[
                    globalStyles.textSecondaryGreyHmedium14,
                    { fontSize: 12 },
                  ]}
                >
                  {Strings.SKU_X.replace('X', '')}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].textPrimaryGrey },
                    ]}
                  >
                    {item?.sku?.toString()}
                  </Text>
                </Text>
                {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
                  <NewTag
                    containerStyle={globalStyles.mL12}
                    textFontStyle={globalStyles.segoeUIBold8}
                  />
                )}
                {item?.uploadedProductName && (
                  <View
                    style={[
                      globalStyles.pH4,
                      globalStyles.pV1,
                      globalStyles.borderRd4,
                      globalStyles.mL4,
                      {
                        backgroundColor:
                          backgroundColors[index % backgroundColors?.length],
                      },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium10,
                        { color: colors['lightTheme'].textPrimary },
                      ]}
                    >
                      {item?.uploadedProductName}
                    </Text>
                  </View>
                )}
                <PromotionTag
                  promotionType={schemeResponse?.data?.promotionType}
                  baseQty={Number(schemeResponse?.data?.minimumQty)}
                  freeQty={Number(schemeResponse?.data?.qtyY)}
                  discount={Number(schemeResponse?.data?.discountPercentage)}
                  containerStyle={[globalStyles.mL4]}
                />
              </View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {_.startCase(_.camelCase(item?.translations?.[0]?.name))}
              </Text>
            </View>
          }
          secondSection={
            <View
              style={[
                globalStyles.flexRowAlCenterJcFlexStart,
                globalStyles.mT4,
              ]}
            >
              <View style={[globalStyles.flexRowAlBaselineJcStart]}>
                <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                  {`${Strings.PTS}:`}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {` ${getFormattedAmount(Number(item?.unitPrice))}`}
                </Text>
              </View>
              <Icon
                name="dot-single"
                type="entypo"
                color="black"
                style={[globalStyles.mH2]}
              />
              <View style={[globalStyles.flexRowAlBaselineJcStart]}>
                <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                  {`${Strings.ORDR_QTY}: `}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].grass },
                  ]}
                >
                  {item?.quantity}
                </Text>
              </View>
              <Icon
                name="dot-single"
                type="entypo"
                color="black"
                style={[globalStyles.mH2]}
              />
              <View style={[globalStyles.flexRowAlBaselineJcStart]}>
                <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                  {Strings.GST}
                  <Text>{`${item?.taxLines?.[0]?.taxRate ?? 0}% : `}</Text>
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].danger },
                  ]}
                >
                  {getFormattedAmount(Number(item?.lineTax ?? 0))}
                </Text>
              </View>
            </View>
          }
          thirdSection={
            <>
              <Divider style={[globalStyles.divider, globalStyles.mT10]} />
              <View style={[globalStyles.flexColumn]}>
                <View
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.mT12,
                  ]}
                >
                  <View>
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold18,
                        { color: colors['lightTheme'].textPrimary },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium14,
                          { color: colors['lightTheme'].textSecondary },
                        ]}
                      >
                        {`${Strings.TOTAL}: `}
                      </Text>
                      {`${getFormattedAmount(
                        Number(item?.unitPrice) * Number(item?.quantity)
                      )}`}
                    </Text>
                  </View>

                  <Icon
                    onPress={() => setMore(!more)}
                    name={more ? 'down' : 'up'}
                    type="antdesign"
                    color={colors['lightTheme'].textFour}
                    size={23}
                    style={{ ...globalStyles.pL4, ...globalStyles.mT3 }}
                  />
                </View>
                {more && (
                  <View
                    style={[
                      globalStyles.borderRd10,
                      globalStyles.mT14,
                      globalStyles.p10,
                      { backgroundColor: colors['lightTheme'].background },
                    ]}
                  >
                    {promotionId && schemeResponse?.data && (
                      <Text
                        style={[
                          globalStyles.pV4,
                          { backgroundColor: colors['lightTheme'].background },
                        ]}
                      >
                        <Text
                          style={[
                            globalStyles.ttHovesBold14,
                            { color: colors['lightTheme'].textPrimary },
                          ]}
                        >
                          {`· `}
                        </Text>
                        {item?.quantity >= schemeResponse?.data?.minimumQty && (
                          <ProductPromotionApplied
                            scheme={schemeResponse?.data}
                            savings={Number(item?.discountedLinePrice)}
                            item={item}
                          />
                        )}
                      </Text>
                    )}
                    <Text
                      style={[
                        globalStyles.pV4,
                        { backgroundColor: colors['lightTheme'].background },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        ·
                      </Text>{' '}
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textSecondary },
                        ]}
                      >
                        Invoiced Items:{' '}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        {item?.invoiceLineSummary?.invoicedItem}
                      </Text>
                    </Text>
                    <Text
                      style={[
                        globalStyles.pV4,
                        { backgroundColor: colors['lightTheme'].background },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        ·
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textSecondary },
                        ]}
                      >
                        {' '}
                        Invoiced Amount:{' '}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        {getFormattedAmount(
                          Number(item?.invoiceLineSummary?.totalAmount)
                        )}
                      </Text>
                    </Text>
                  </View>
                )}
              </View>
            </>
          }
        />

        {/* <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {orderDetails}
          </Text>
          {tag && (
            <View
              style={[
                globalStyles.pH4,
                globalStyles.pV1,
                globalStyles.borderRd4,
                globalStyles.mL4,
                { backgroundColor: colors['lightTheme'].paleLavender },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].persianIndigo },
                ]}
              >
                {tag}
              </Text>
            </View>
          )}
          {schemeResponse?.data && (
            <View style={[globalStyles.mH4]}>
              <PromotionTag
                promotionType={schemeResponse?.data?.promotionType}
                baseQty={Number(schemeResponse?.data?.minimumQty)}
                freeQty={Number(schemeResponse?.data?.qtyY)}
                discount={Number(schemeResponse?.data?.discountPercentage)}
              />
            </View>
          )}
        </View>
        <Text
          style={[
            globalStyles.poppinSemiBold16,
            globalStyles.mT2,
            { color: colors['lightTheme'].crayolaBlue },
          ]}
          onPress={navigateToProduct}
        >
          {_.startCase(_.camelCase(name))}
        </Text>
        <View
          style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT4]}
        >
          <View
            style={[globalStyles.flexColumn, { width: ACTUAL_WIDTH * 0.5 }]}
          >
            {promotionId && !_.isEmpty(promotionId) && (
              <View style={[globalStyles.flexRowAlFlexStart]}>
                <Icon name="dot-single" type="entypo" color="black" />
                <PromotionItem
                  scheme={schemeResponse?.data}
                  savings={promotionPrice}
                />
              </View>
            )}
            {variant === OrderVariants.PO && (
              <>
                <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
                  <Icon name="dot-single" type="entypo" color="black" />
                  <Text
                    style={[
                      globalStyles.poppinMedium10,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {Strings.CO_NUMBER}
                    <Text
                      style={[{ color: colors['lightTheme'].textSecondary }]}
                    >
                      {` ${coNumber ? coNumber : '-'}`}
                    </Text>
                  </Text>
                </View>
                <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
                  <Icon name="dot-single" type="entypo" color="black" />
                  <Text
                    style={[
                      globalStyles.poppinMedium10,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {Strings.ORDER_SAVINGS}
                    <Text
                      style={[{ color: colors['lightTheme'].textSecondary }]}
                    >
                      {` ${orderSavings ? orderSavings : 0}`}
                    </Text>
                  </Text>
                </View>
              </>
            )}
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.INVD_ITEMS}
                <Text style={[{ color: colors['lightTheme'].textSecondary }]}>
                  {` ${invoicedItems}`}
                </Text>
              </Text>
            </View>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
              <Icon name="dot-single" type="entypo" color="black" />
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.INVD_AMT}
                <Text style={[{ color: colors['lightTheme'].textSecondary }]}>
                  {` ${getFormattedAmount(invoicedAmt)}`}
                </Text>
              </Text>
            </View>
          </View>
          <View style={[globalStyles.flexColumn]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {UltimateConfig.APP === AppName.PHARMCONNECT
                  ? Strings.PTS
                  : Strings.PRICE}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  globalStyles.mL2,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {getFormattedAmount(pts)}
              </Text>
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {`X ${Strings.QTY}`}
              </Text>
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {qty}
              </Text>
            </View>
            <Text
              style={[
                globalStyles.poppinSemiBold16,
                globalStyles.alignSelfFlexEnd,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {getFormattedAmount(orderedAmt)}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium8,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.GST_X_INC_COST_Y.replace(
                'X',
                gstPercent.toString()
              ).replace('Y', gstPrice.toLocaleString())}
            </Text>
          </View>
        </View> */}
      </View>
    </View>
  );
};
