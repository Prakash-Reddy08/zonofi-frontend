import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import {
  ComOrderDataLine,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { InviteUserType, OrderDiscountLevel } from '../../types';

interface AcceptOrderProps {
  netOrderValue: string;
  onAcceptOrder: () => void;
  onOpenDiscountModal: (
    line: ComOrderDataLine | undefined,
    discountType: OrderDiscountLevel
  ) => void;
  disabled?: boolean;
  showloader?: boolean;
}

export const AcceptOrder: React.FC<AcceptOrderProps> = ({
  netOrderValue,
  onAcceptOrder,
  onOpenDiscountModal,
  disabled = false,
  showloader = false,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;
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
        {/* <TouchableOpacity style={[globalStyles.flexRow]}>
          <Text
            style={[
              globalStyles.ttHovesMedium10,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.VIEW_BREAKUP}
          </Text>
          <Icon
            name={'up'}
            type="antdesign"
            color={colors['lightTheme'].brandiesBlue}
            size={10}
            style={[globalStyles.pL4, globalStyles.mT3]}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.ttHovesMedium10,
            { color: colors['lightTheme'].textSecondaryGRey },
          ]}
        >
          |
        </Text> */}
        {isPrincipalOrIsCfa && (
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
          {showloader ? (
            <ActivityIndicator
              color={colors['lightTheme'].white}
              size={'small'}
            />
          ) : (
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenterJcCenter]}
              onPress={onAcceptOrder}
            >
              <Text
                style={[
                  { color: colors['lightTheme'].white },
                  globalStyles.ttHovesDemiBold16,
                ]}
              >
                {disabled ? Strings.CHECK_OUT : Strings.ACCEPT_ORDER}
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
