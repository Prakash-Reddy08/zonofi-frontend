import {
  ActivityIndicator,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import _, { isEmpty } from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useDeleteFromActiveOrderMutation,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { PromotionTag } from '.';
import { CartActionButton } from './cart-action-button';
import { ImportSourceEnum } from '../types';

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
  discountAmount?: string;
  isPercentDiscount?: boolean;
  onInfoModalOpenPress?: () => void;
  lineDiscount?: any;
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
  discountAmount,
  isPercentDiscount,
  onInfoModalOpenPress,
  lineDiscount,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();
  const width = Dimensions.get('window').width;
  const backgroundColors = ['#FEE2BE', '#C8FAF9', '#F9D5FE', '#FDF7BC'];
  const [deleteLine, deleteResponse] = useDeleteFromActiveOrderMutation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (promotionId && !_.isNil(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
      });
    }
  }, [promotionId, sellerWorkspaceId]);

  const deleteRequest = useCallback(() => {
    setLoading(true);
    deleteLine({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      customerId: selectedPrincipal?.inviteId,
      importSource: ImportSourceEnum.MANUAL,
      lines: [
        {
          orderId: selectedOrder?.orderId,
          orderLineId: selectedOrder?.orderLineId,
        },
      ],
    }).then(() => {
      setLoading(false);
    });
  }, [deleteLine, selectedPrincipal]);

  const isMapped = isEmpty(_.startCase(_.camelCase(name)));

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.pV2,
        globalStyles.mV6,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.p12]}>
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.height20,
          ]}
        >
          <View style={[globalStyles.flexRow]}>
            {/* <View
              style={[
                globalStyles.pH4,
                globalStyles.pV2,
                globalStyles.borderRd4,
                globalStyles.mR8,
                {
                  backgroundColor: colors['lightTheme'].apricotCream,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium10,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                  },
                ]}
              >
                {'Powder'}
              </Text>
            </View> */}
            {!isEmpty(schemeResponse?.data?.promotionType) && (
              <PromotionTag
                promotionType={schemeResponse?.data?.promotionType}
                baseQty={Number(schemeResponse?.data?.minimumQty)}
                freeQty={Number(schemeResponse?.data?.qtyY)}
                discount={Number(schemeResponse?.data?.discountPercentage)}
              />
            )}
          </View>
          {loading ? (
            <ActivityIndicator color={colors['lightTheme'].grey} size={20} />
          ) : (
            <TouchableOpacity
              onPress={deleteRequest}
              style={[globalStyles.alCentJcCenter, globalStyles.height100]}
            >
              <Icon
                name="close"
                type="antdesign"
                color={colors['lightTheme'].grey}
                size={22}
              />
            </TouchableOpacity>
          )}
        </View>

        <View>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: isMapped
                  ? colors['lightTheme'].red
                  : colors['lightTheme'].secondaryBlack,
              },
            ]}
          >
            {isMapped ? 'Unmapped' : _.startCase(_.camelCase(name))}
          </Text>
          {uploadedProductName && (
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.mT2,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {`Parsed: ${_.startCase(_.camelCase(uploadedProductName))}`}
            </Text>
          )}
          {!isEmpty(lineDiscount) && (
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT2]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].checkGreen,
                  },
                ]}
              >
                {`${!isPercentDiscount ? '₹' : ''}${
                  Number(lineDiscount?.discount) /
                  (!isPercentDiscount ? 100 : 1)
                }${isPercentDiscount ? '%' : ''} ${Strings.OFFER_APPLY}`}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {` ${Strings.WORTH} `}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].checkGreen,
                  },
                ]}
              >
                {getCalculatedAmount(discountAmount)}
              </Text>
              {selectedOrder.modeOfOrder !== ImportSourceEnum.MANUAL && (
                <>
                  {/* <TouchableOpacity
                    style={[
                      globalStyles.pH4,
                      globalStyles.pV0,
                      globalStyles.borderWidth1,
                      globalStyles.borderRd3,
                      globalStyles.mL8,
                      {
                        borderColor: colors['lightTheme'].textSecondaryGRey,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        {
                          color: colors['lightTheme'].brandiesBlue,
                        },
                      ]}
                    >
                      {Strings.MODIFY}
                    </Text>
                  </TouchableOpacity> */}

                  <TouchableOpacity
                    style={[
                      globalStyles.pH4,
                      globalStyles.pV0,
                      globalStyles.borderWidth1,
                      globalStyles.borderRd3,
                      globalStyles.mL8,
                      {
                        borderColor: colors['lightTheme'].textSecondaryGRey,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        {
                          color: colors['lightTheme'].red70Opacity,
                        },
                      ]}
                    >
                      {Strings.REMOVE}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}
        </View>

        <View style={[globalStyles.flexRow, globalStyles.mT20]}>
          <View style={{ width: width / 3.6 }}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {Strings.AMOUNT_TOTAL}
            </Text>

            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT12]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.mR4,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {`${getFormattedAmount(orderedAmt)}`}
              </Text>
              {!isMapped && (
                <TouchableOpacity onPress={onInfoModalOpenPress}>
                  <Icon
                    name="info"
                    type="feather"
                    color={colors['lightTheme'].black}
                    size={16}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View style={{ width: width / 3.6 }}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {Strings.PTS}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.mT12,
                {
                  color: colors['lightTheme'].black,
                },
              ]}
            >
              {`${getFormattedAmount(Number(pts))}`}
            </Text>
          </View>

          <View style={{ width: width / 3.6 }}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {Strings.QUANTITY}
            </Text>

            {isEmpty(selectedOrder.quantity) ? (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.mT12,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {'0'}
              </Text>
            ) : (
              <View style={[globalStyles.mT4]}>
                <CartActionButton
                  status={lineStatus}
                  selectedOrder={selectedOrder}
                  freshDeskTicketId={freshDeskTicketId}
                />
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};
