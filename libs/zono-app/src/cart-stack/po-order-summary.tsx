import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { getFormattedAmount } from '@zonofi/common';
import { ImportSourceEnum } from '../types';
import { CartActionButton } from './cart-action-button';
import { Strings } from '../constants';

interface OrderSummaryProps {
  orderedAmt?: number;
  pts: number;
  lineStatus?: string;
  selectedOrder?: any;
  freshDeskTicketId?: number;
  width: number;
  onInfoModalOpenPress?: () => void;
  onOpenDiscountModal: () => void;
  showAddDiscount?: boolean;
  isMapped: boolean;
  loggedInUserType?: string;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  orderedAmt,
  pts,
  lineStatus,
  selectedOrder,
  freshDeskTicketId,
  width,
  onInfoModalOpenPress,
  onOpenDiscountModal,
  showAddDiscount,
  isMapped,
  loggedInUserType,
}) => {

  return (
    <>
      <View style={[globalStyles.flexRow, globalStyles.mT20]}>
        <View
          style={{
            width:
              selectedOrder?.modeOfOrder == ImportSourceEnum.MANUAL
                ? width / 3.4
                : width / 3.8,
          }}
        >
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

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onInfoModalOpenPress}
            style={[globalStyles.flexRowAlCenter, globalStyles.mT12]}
          >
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
              <Icon
                name="info"
                type="feather"
                color={colors['lightTheme'].black}
                size={16}
              />
            )}
          </TouchableOpacity>
        </View>

        <View
          style={{
            width:
              selectedOrder?.modeOfOrder == ImportSourceEnum.MANUAL
                ? width / 3.7
                : width / 4.2,
          }}
        >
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

        <View
          style={{
            width:
              selectedOrder?.modeOfOrder == ImportSourceEnum.MANUAL
                ? width / 3.6
                : width / 4,
          }}
        >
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

          {isMapped ? (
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
      {loggedInUserType?.toLowerCase() !== 'distributor' &&
        selectedOrder?.modeOfOrder !== ImportSourceEnum.MANUAL &&
        showAddDiscount && (
          <View style={globalStyles.alignSelfFlexEnd}>
            <TouchableOpacity activeOpacity={0.7} onPress={onOpenDiscountModal}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mT14,
                  globalStyles.mR6,
                  globalStyles.textUnderline,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.ADD_DISCOUNT}
              </Text>
            </TouchableOpacity>
          </View>
        )}
    </>
  );
};
