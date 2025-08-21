import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { camelCase, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../locales';
import { getFormattedAmount } from '@zonofi/common';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { Divider } from '../common/divider';
import { Text } from '../common';
import { SVGS } from '../assets';

interface OrderedProductsListItemProps {
  code: string;
  name: string;
  invoicedAmt: number;
  pts: number;
  qty: number;
  gstPercent: number;
  linePrice?: string;
  lineTax?: string;
  lineDiscount: number;
  invoicedItems?: number;
}

export const OrderedProductsListItem: React.FC<
  OrderedProductsListItemProps
> = ({
  code,
  name,
  pts,
  qty,
  invoicedAmt,
  gstPercent,
  linePrice,
  lineTax,
  lineDiscount,
  invoicedItems,
}) => {
  const [more, setMore] = React.useState(false);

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
                {lineDiscount > 0 && <SVGS.DiscountOfferGreen />}
              </View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {startCase(camelCase(name))}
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
