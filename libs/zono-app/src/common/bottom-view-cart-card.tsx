import LinearGradient from 'react-native-linear-gradient';
import { colors, fonts, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface CartProps {
  totalManualSkuCounts?: number;
  totalManualOrderValue?: number;
  gradientColors?: any;
  onPress?: () => void;
  disabled: boolean;
  buttonText?: string;
}

export const ViewCart: React.FC<CartProps> = ({
  totalManualSkuCounts = 0,
  totalManualOrderValue = 0,
  gradientColors = {},
  onPress,
  disabled = false,
  buttonText,
}) => {
  return (
    <LinearGradient
      colors={Object.values(colors['lightTheme'].shadowWhiteGradient)}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[
        {
          position: 'absolute',
          bottom: 0,
          width: ACTUAL_WIDTH,
          height: ACTUAL_HEIGHT * 0.15,
        },
        globalStyles.alignSelfCenter,
        globalStyles.p12,
        globalStyles.pL16,
        globalStyles.pV14,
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
            bottom: 2,
            width: ACTUAL_WIDTH * 0.95,
            maxWidth: ACTUAL_WIDTH * 0.95,
            opacity: disabled ? 0.5 : 1,
          },
          globalStyles.alignSelfCenter,
          globalStyles.p12,
          globalStyles.borderRd10,
          globalStyles.pL16,
          globalStyles.pV14,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexColumn]}>
            <Text
              style={[
                { color: colors['lightTheme'].white, fontSize: 14 },
                fonts.ttHovesMedium,
              ]}
            >
              {`${totalManualSkuCounts} SKUs · ₹${totalManualOrderValue}`}
            </Text>
            <Text
              style={[
                { color: colors['lightTheme'].white, fontSize: 10 },
                fonts.ttHovesRegular,
              ]}
            >
              <Text>Savings from scheme</Text>
              <Text style={[fonts.ttHovesBold]}>{` ₹${'0'}`}</Text>
            </Text>
          </View>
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
