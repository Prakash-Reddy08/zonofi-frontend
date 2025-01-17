import LinearGradient from 'react-native-linear-gradient';
import { colors, fonts, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import Icon from 'react-native-easy-icon';
import { StyleProp } from 'react-native';
import { Text } from './text';
import { SVGS } from '../assets';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { TouchableEvent } from './touchable-event';

interface CartProps {
  totalSkuCounts?: number;
  totalOrderValue?: number | string;
  schemeSavings?: string;
  selectedCount?: number;
  gradientColors?: any;
  topGradientColors?: any;
  onPress?: () => void;
  disabled: boolean;
  buttonText?: string;
  screen?: string;
  topGradientStyles?: StyleProp<ViewStyle>;
  gradientStyles?: StyleProp<ViewStyle>;
  eventType?: TrackEventType;
}

export const ViewCart: React.FC<CartProps> = ({
  totalSkuCounts = 0,
  totalOrderValue = 0,
  schemeSavings = 0,
  gradientColors = [],
  topGradientColors = [],
  topGradientStyles = [],
  gradientStyles = [],
  selectedCount = 0,
  onPress,
  disabled = false,
  buttonText,
  screen = 'products',
  eventType,
}) => {
  return (
    <LinearGradient
      colors={
        topGradientColors?.length
          ? topGradientColors
          : Object.values(colors['lightTheme'].shadowWhiteGradient)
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
        topGradientStyles,
      ]}
    >
      <LinearGradient
        colors={
          gradientColors?.length
            ? gradientColors
            : Object.values(colors['lightTheme'].shadowGreenGradient)
        }
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
        style={[
          {
            position: 'absolute',
            width: ACTUAL_WIDTH * 0.95,
            maxWidth: ACTUAL_WIDTH * 0.95,
          },
          globalStyles.alignSelfCenter,
          globalStyles.p12,
          globalStyles.borderRd12,
          globalStyles.pL16,
          globalStyles.pV14,
          gradientStyles,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          {screen === 'products' ? (
            <View style={[globalStyles.flexColumn]}>
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap2]}>
                <Text
                  style={[
                    { color: colors['lightTheme'].white, fontSize: 14 },
                    fonts.ttHovesMedium,
                  ]}
                >
                  {`${totalSkuCounts} SKUs · ₹${totalOrderValue}`}
                </Text>
                <SVGS.InfoWhite />
              </View>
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
          ) : screen === 'reorder' ? (
            <View style={[globalStyles.flexColumn]}>
              <Text
                style={[
                  { color: colors['lightTheme'].white, fontSize: 14 },
                  fonts.ttHovesMedium,
                ]}
              >
                {`${totalSkuCounts} Product${
                  totalSkuCounts === 1 ? '' : 's'
                } Selected`}
              </Text>
            </View>
          ) : null}
          <TouchableEvent
            style={[globalStyles.flexRowAlCenterJcCenter]}
            onPress={onPress}
            disabled={disabled}
            eventType={eventType}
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
          </TouchableEvent>
        </View>
      </LinearGradient>
    </LinearGradient>
  );
};
