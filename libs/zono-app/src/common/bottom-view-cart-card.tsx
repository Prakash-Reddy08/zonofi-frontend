import LinearGradient from 'react-native-linear-gradient';
import { colors, fonts, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface CartProps {
  totalSkuCounts?: number;
  totalOrderValue?: number | string;
  schemeSavings?: string;
  selectedCount?: number;
  gradientColors?: any;
  onPress?: () => void;
  disabled: boolean;
  buttonText?: string;
  screen?: string;
}

export const ViewCart: React.FC<CartProps> = ({
  totalSkuCounts = 0,
  totalOrderValue = 0,
  schemeSavings = 0,
  gradientColors = {},
  selectedCount = 0,
  onPress,
  disabled = false,
  buttonText,
  screen = 'products',
}) => {
  return (
    <LinearGradient
      colors={
        screen === 'products'
          ? Object.values(colors['lightTheme'].shadowWhiteGradient)
          : [colors['lightTheme'].white, colors['lightTheme'].white]
      }
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[
        {
          position: 'absolute',
          bottom: 0,
          width: ACTUAL_WIDTH,
          height: ACTUAL_HEIGHT * 0.07,
        },
        globalStyles.alignSelfCenter,
        globalStyles.p12,
        globalStyles.pL16,
        globalStyles.pV14,
        screen === 'cart' && {
          height: ACTUAL_HEIGHT * 0.11,
          borderRadius: 15,
        },
      ]}
    >
      <LinearGradient
        colors={
          gradientColors ??
          Object.values(colors['lightTheme'].shadowGreenGradient)
        }
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
        style={[
          {
            position: 'absolute',
            width: ACTUAL_WIDTH * 0.95,
            maxWidth: ACTUAL_WIDTH * 0.95,
            opacity: disabled ? 0.5 : 1,
          },
          screen === 'products' && {
            bottom: 2,
          },
          screen === 'cart' && {
            top: 12,
          },
          globalStyles.alignSelfCenter,
          globalStyles.p12,
          globalStyles.borderRd12,
          globalStyles.pL16,
          globalStyles.pV14,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          {screen === 'products' ? (
            <View style={[globalStyles.flexColumn]}>
              <Text
                style={[
                  { color: colors['lightTheme'].white, fontSize: 14 },
                  fonts.ttHovesMedium,
                ]}
              >
                {`${totalSkuCounts} SKUs · ₹${totalOrderValue}`}
              </Text>
              <Text
                style={[
                  { color: colors['lightTheme'].white, fontSize: 10 },
                  fonts.ttHovesRegular,
                ]}
              >
                <Text>Savings from scheme</Text>
                <Text style={[globalStyles.ttHovesBold10]}>{` ${
                  schemeSavings ? schemeSavings : `$0`
                }`}</Text>
              </Text>
            </View>
          ) : screen === 'cart' ? (
            <View style={[globalStyles.flexColumn]}>
              <Text
                style={[
                  { color: colors['lightTheme'].white },
                  globalStyles.ttHovesDemiBold16,
                ]}
              >
                {`${totalOrderValue}`}
              </Text>
              <Text
                style={[
                  { color: colors['lightTheme'].white },
                  globalStyles.ttHovesRegular10,
                ]}
              >
                <Text>{` ${selectedCount} Orders selected`}</Text>
              </Text>
            </View>
          ) : null}
          <TouchableOpacity
            style={[globalStyles.flexRowAlCenterJcCenter]}
            onPress={onPress}
            disabled={disabled}
          >
            <Text
              style={[
                { color: colors['lightTheme'].white },
                globalStyles.ttHovesDemiBold16,
              ]}
            >
              {buttonText}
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
        </View>
      </LinearGradient>
    </LinearGradient>
  );
};
