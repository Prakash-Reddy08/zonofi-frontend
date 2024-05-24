import { Text, View } from 'react-native';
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
import { useEffect } from 'react';
import { PromotionTag } from '.';
import { CartActionButton } from './cart-action-button';
import { Divider } from 'react-native-paper';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';

interface PoDetailsProductListItemProps {
  code: string | number;
  promotionId?: number;
  name: string;
  promotionPrice?: number;
  pts: number;
  gstPercent: string;
  gstPrice: number;
  orderedAmt?: number;
  freshDeskTicketId?: number;
  lineStatus?: string;
  selectedOrder?: any;
  isLastItem?: boolean;
  uploadedProductName?: string;
  index?: number;
}

export const PoDetailsProductListItem: React.FC<
  PoDetailsProductListItemProps
> = ({
  code,
  name,
  promotionPrice,
  pts,
  gstPercent,
  gstPrice,
  promotionId,
  orderedAmt,
  freshDeskTicketId,
  lineStatus,
  selectedOrder,
  isLastItem = false,
  uploadedProductName,
  index,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  const backgroundColors = ['#FEE2BE', '#C8FAF9', '#F9D5FE', '#FDF7BC'];

  useEffect(() => {
    if (promotionId && !_.isNil(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
      });
    }
  }, [promotionId, sellerWorkspaceId]);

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
                  {Strings.GST}
                  <Text>{`${gstPercent}% : `}</Text>
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].danger },
                  ]}
                >
                  {`₹ ${gstPrice.toLocaleString()}`}
                </Text>
              </View>
            </View>
          }
          thirdSection={
            <>
              <Divider style={[globalStyles.divider, globalStyles.mT10]} />
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.p5,
                ]}
              >
                <View style={[globalStyles.flexColumn]}>
                  <View
                    style={[
                      globalStyles.flexRowAlCenterJcFlexStart,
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
                        {`${getFormattedAmount(orderedAmt)}`}
                      </Text>
                    </View>

                    <Icon
                      name={'down'}
                      type="antdesign"
                      color={colors['lightTheme'].textFour}
                      size={23}
                      style={{ ...globalStyles.pL4, ...globalStyles.mT3 }}
                    />
                  </View>
                </View>
                <View style={[globalStyles.pT10]}>
                  <CartActionButton
                    status={lineStatus}
                    selectedOrder={selectedOrder}
                    freshDeskTicketId={freshDeskTicketId}
                  />
                </View>
              </View>
            </>
          }
        />
      </View>
    </View>
  );
};
