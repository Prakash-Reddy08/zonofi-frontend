import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { getFormattedAmount } from '@zonofi/common';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { PromotionTag } from '../cart-stack';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { ProductPromotionApplied } from './product-promotion-applied';
import { Divider } from '../common/divider';
import { Text } from '../common';

interface OrderedProductsListItemProps {
  code: string;
  tag?: string;
  promotionId?: string[];
  name: string;
  promotionPrice?: number;
  invoicedAmt: number;
  pts: number;
  qty: number;
  variant?: string;
  gstPercent: number;
  gstPrice: number;
  orderedAmt?: number;
  showDivider?: boolean;
  orderNumber?: string;
  coNumber?: string;
  orderSavings?: number;
  navigateToProduct?: () => void;
  index?: number;
  uploadedProductName?: string;
  linePrice?: string;
  lineTax?: string;
  discountedLinePrice?: string;

  // invoice related details
  invoicedItems?: number;
}

export const OrderedProductsListItem: React.FC<
  OrderedProductsListItemProps
> = ({
  code,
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
  uploadedProductName,
  linePrice,
  lineTax,
  discountedLinePrice,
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
                    {code}
                  </Text>
                </Text>
                {uploadedProductName && (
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
                      {uploadedProductName}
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
                {_.startCase(_.camelCase(name))}
              </Text>
            </View>
          }
          secondSection={
            <View
              style={[
                globalStyles.flexRowAlCenterJcFlexStart,
                globalStyles.mT4,
                globalStyles.flexWrap,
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
                  {` ${getFormattedAmount(Number(pts))}`}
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
                  {qty}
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
                  <Text>{` ${gstPercent}% : `}</Text>
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].danger },
                  ]}
                >
                  {getFormattedAmount(Number(lineTax ?? 0))}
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
                      {`${getFormattedAmount(Number(linePrice))}`}
                    </Text>
                  </View>

                  <Icon
                    onPress={() => setMore(!more)}
                    name={!more ? 'down' : 'up'}
                    type="antdesign"
                    color={colors['lightTheme'].brandiesBlue}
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
                        {qty >= schemeResponse?.data?.minimumQty && (
                          <ProductPromotionApplied
                            scheme={schemeResponse?.data}
                            savings={Number(discountedLinePrice)}
                            unitPrice={String(pts)}
                            linePrice={linePrice}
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
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textSecondary },
                        ]}
                      >
                        {Strings.INVOICED_ITEMS}{' '}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        {invoicedItems}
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
                        {Strings.INVOICED_AMOUNT}{' '}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        {getFormattedAmount(Number(invoicedAmt))}
                      </Text>
                    </Text>
                  </View>
                )}
              </View>
            </>
          }
        />
      </View>
    </View>
  );
};
