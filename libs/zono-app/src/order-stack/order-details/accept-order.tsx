import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { ComOrderDataLine } from '@zonofi/seller-rtk-store';
import { OrderDiscountLevel } from '../../types';
import { useGetIsUserPermitted } from '../../hooks';
import { Text } from '../../common';
import { Divider } from 'react-native-paper';

interface AcceptOrderProps {
  netOrderValue: string;
  onAcceptOrder: () => void;
  onSubmitOrder: () => void;
  onOpenDiscountModal: (
    line: ComOrderDataLine | undefined,
    discountType: OrderDiscountLevel
  ) => void;
  disabled?: boolean;
  isSubmitOrder?: boolean;
  onShowOrderSummary: () => void;
}

export const AcceptOrder: React.FC<AcceptOrderProps> = ({
  netOrderValue,
  onAcceptOrder,
  onSubmitOrder,
  onOpenDiscountModal,
  disabled = false,
  isSubmitOrder,
  onShowOrderSummary,
}) => {
  const isUserPermittedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  return (
    <LinearGradient
      colors={[colors['lightTheme'].white, colors['lightTheme'].white]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[
        {
          width: ACTUAL_WIDTH,
        },
        globalStyles.alignSelfCenter,
        globalStyles.pB14,
        {
          borderRadius: 16,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.gap4,
          globalStyles.pV8,
        ]}
      >
        <TouchableOpacity onPress={onShowOrderSummary}>
          <Text
            style={[
              globalStyles.ttHovesMedium10,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.VIEW_ORDER_SUMMARY}
          </Text>
        </TouchableOpacity>
        <Divider
          style={[
            globalStyles.dividerGray,
            {
              height: 10,
              width: 1,
              backgroundColor: colors['lightTheme'].midGrey,
            },
          ]}
        />
        {isUserPermittedToEditPrice && (
          <TouchableOpacity
            onPress={() => {
              onOpenDiscountModal(undefined, OrderDiscountLevel.ORDER);
            }}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium10,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {`+${Strings.ADD_ORDER_LEVEL_DISC}`}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <LinearGradient
        colors={Object.values(colors['lightTheme'].shadowGreenGradient)}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
        style={[
          {
            width: ACTUAL_WIDTH * 0.95,
            maxWidth: ACTUAL_WIDTH * 0.95,
            opacity: 1,
          },
          globalStyles.alignSelfCenter,
          globalStyles.p12,
          globalStyles.borderRd12,
          globalStyles.pV14,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexColumn]}>
            <Text
              style={[
                { color: colors['lightTheme'].white },
                globalStyles.ttHovesDemiBold16,
              ]}
            >
              {netOrderValue}
            </Text>
            <Text
              style={[
                { color: colors['lightTheme'].white },
                globalStyles.ttHovesRegular10,
              ]}
            >
              {Strings.NET_ORD_VAL}
            </Text>
          </View>
          {!disabled && (
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenterJcCenter]}
              onPress={isSubmitOrder ? onSubmitOrder : onAcceptOrder}
              disabled={disabled}
            >
              <Text
                style={[
                  { color: colors['lightTheme'].white },
                  globalStyles.ttHovesDemiBold16,
                ]}
              >
                {isSubmitOrder ? Strings.SUBMIT_ORDER : Strings.ACCEPT_ORDER}
              </Text>
              <Icon
                type="antdesign"
                name="right"
                size={18}
                style={{
                  color: colors['lightTheme'].white,
                  marginLeft: globalStyles.mL8.marginLeft,
                }}
              />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>
    </LinearGradient>
  );
};
