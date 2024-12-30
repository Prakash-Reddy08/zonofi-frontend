import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { ComOrderDataLine } from '@zonofi/seller-rtk-store';
import { OrderDiscountLevel } from '../../types';
import { useGetIsUserPermitted } from '../../hooks';
import { Text } from '../../common';
import { ActivityIndicator, Divider } from 'react-native-paper';

interface AcceptOrderProps {
  netOrderValue: string;
  onAcceptOrder: () => void;
  onSubmitOrder: () => void;
  onOpenDiscountModal: (
    line: ComOrderDataLine | undefined,
    discountType: OrderDiscountLevel
  ) => void;
  isSubmitOrder?: boolean;
  isCancelOrder: boolean;
  onShowOrderSummary: () => void;
  onShowCancelOrder: () => void;
  isSuccessButtonLoading?: boolean;
}

export const AcceptOrder: React.FC<AcceptOrderProps> = ({
  netOrderValue,
  onAcceptOrder,
  onSubmitOrder,
  onOpenDiscountModal,
  isSubmitOrder,
  isCancelOrder,
  onShowOrderSummary,
  onShowCancelOrder,
  isSuccessButtonLoading,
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
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.gap16,
          globalStyles.pH16,
        ]}
      >
        {isCancelOrder && (
          <TouchableOpacity
            onPress={onShowCancelOrder}
            style={[
              globalStyles.alignItemsCenter,
              globalStyles.borderRd12,
              globalStyles.pV14,
              globalStyles.pH16,
              globalStyles.flex1,
              { backgroundColor: colors['lightTheme'].red70Opacity },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].white },
              ]}
            >
              {Strings.CANCEL_ORDER}
            </Text>
          </TouchableOpacity>
        )}
        <LinearGradient
          colors={Object.values(colors['lightTheme'].shadowGreenGradient)}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 1 }}
          style={[
            {
              maxWidth: ACTUAL_WIDTH * 0.95,
              opacity: 1,
            },
            globalStyles.flex1,
            globalStyles.alignSelfCenter,
            globalStyles.p12,
            globalStyles.borderRd12,
            globalStyles.pV14,
          ]}
        >
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            {!isSuccessButtonLoading && !isCancelOrder && (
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
            )}
            <TouchableOpacity
              style={[
                globalStyles.flexRowAlCenterJcCenter,
                isSuccessButtonLoading && globalStyles.flex1,
              ]}
              onPress={isSubmitOrder ? onSubmitOrder : onAcceptOrder}
              disabled={isSuccessButtonLoading}
            >
              {isSuccessButtonLoading ? (
                <ActivityIndicator color={colors['lightTheme'].white} />
              ) : (
                <>
                  <Text
                    style={[
                      { color: colors['lightTheme'].white },
                      globalStyles.ttHovesDemiBold16,
                    ]}
                  >
                    {isSubmitOrder
                      ? Strings.SUBMIT_ORDER
                      : Strings.ACCEPT_ORDER}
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
                </>
              )}
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
};
