import { StackActions } from '@react-navigation/native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  OrderStackNavProps,
  Strings,
  SVGS,
  ZONOAPPROUTES,
  Text,
  ScreenWrapper,
} from '@zonofi/zono-app';
import { TouchableOpacity, View } from 'react-native';

export const ReorderSuccessScreen: React.FC<
  OrderStackNavProps<'ReorderSuccessScreen'>
> = ({ route, navigation }) => {
  const skuCount = route?.params?.skuCount;

  const navigateToHomeScreen = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  const navigateToCart = () => {
    navigation.dispatch(
      StackActions.replace(ZONOAPPROUTES.CART_STACK, {
        screen: ZONOAPPROUTES.CART_SCREEN,
      })
    );
  };

  return (
    <ScreenWrapper>
      <View
        style={[
          {
            backgroundColor: colors['lightTheme'].white,
            height: ACTUAL_HEIGHT,
            paddingTop: ACTUAL_HEIGHT * 0.25,
          },
          globalStyles.flexColAlCenterJcFlexStart,
        ]}
      >
        <View
          style={[
            { maxWidth: ACTUAL_WIDTH * 0.8 },
            globalStyles.flexColumnAlCenter,
          ]}
        >
          <View>
            <SVGS.NeonGreenCheck />
            <View style={[{ position: 'absolute', top: 40, left: 32 }]}>
              <SVGS.BlackCheckmark />
            </View>
          </View>
          <View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                globalStyles.mT30,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.ADDED_TO_CART}
            </Text>
          </View>
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mT12,
                {
                  color: colors['lightTheme'].deepIndigo,
                  textAlign: 'center',
                  maxWidth: ACTUAL_WIDTH * 0.78,
                },
              ]}
            >
              {Strings.REORDERED_SKU.replace('X', skuCount)}
            </Text>
          </View>
          <View>
            <TouchableOpacity
              onPress={navigateToCart}
              style={[
                {
                  backgroundColor: colors['lightTheme'].black,
                  width: ACTUAL_WIDTH * 0.7,
                },
                globalStyles.p14,
                globalStyles.mT80,
                globalStyles.borderRd10,
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].white, textAlign: 'center' },
                ]}
              >
                {Strings.GO_TO_CART}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={navigateToHomeScreen}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.mT25,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.HOME}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
};
