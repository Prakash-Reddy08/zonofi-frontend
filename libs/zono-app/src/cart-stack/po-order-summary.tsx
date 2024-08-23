import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { getFormattedAmount } from '@zonofi/common';
import { ImportSourceEnum, InviteUserType } from '../types';
import { CartActionButton } from './cart-action-button';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { Text } from '../common';

interface POOrderSummaryProps {
  orderedAmt?: number;
  pts: number;
  lineStatus?: string;
  selectedOrder?: any;
  freshDeskTicketId?: number;
  onInfoModalOpenPress?: () => void;
  onOpenDiscountModal: () => void;
  showAddDiscount?: boolean;
  isMapped: boolean;
  loggedInUserType?: string;
}

export const POOrderSummary: React.FC<POOrderSummaryProps> = ({
  orderedAmt,
  pts,
  lineStatus,
  selectedOrder,
  freshDeskTicketId,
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
                ? ACTUAL_WIDTH / 3.4
                : ACTUAL_WIDTH / 3.8,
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
              selectedOrder?.modeOfOrder === ImportSourceEnum.MANUAL
                ? ACTUAL_WIDTH / 3.7
                : ACTUAL_WIDTH / 4.2,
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
              selectedOrder?.modeOfOrder === ImportSourceEnum.MANUAL
                ? ACTUAL_WIDTH / 3.6
                : ACTUAL_WIDTH / 4,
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
      {loggedInUserType?.toLowerCase() !== InviteUserType.DISTRIBUTOR &&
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
