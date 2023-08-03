import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { FlatList } from 'react-native';
import {
  IconInfoBox,
  IconTextBox,
  LatestInvoiceCard,
  LedgerInfoScroll,
  OrdersAndDashboardInfo,
  SVGS,
  SectionSlider,
  colors,
  fonts,
  globalStyles,
} from '@zonofi/zono-app';
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Carousel from 'react-native-reanimated-carousel';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

const SAFE_MARGINS = 32;
const WIDTH = Dimensions.get('screen').width - SAFE_MARGINS;
const BUTTON_WIDTH = WIDTH / 2;

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation }) => {
  return (
    <LinearGradient
      colors={[
        colors['lightTheme'].primary,
        colors['lightTheme'].primaryOpacity80,
        colors['lightTheme'].secondary,
      ]}
      locations={[0, 0.4, 1]}
      style={{ height: Dimensions.get('screen').height - 110 }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ marginTop: 12 }}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
              styles.scrollHeader,
            ]}
          >
            Ledger
          </Text>
          <LedgerInfoScroll />
        </View>
        <View style={{ marginTop: 12 }}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
              styles.scrollHeader,
            ]}
          >
            Quick Links
          </Text>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenterJcSpaceEve,
              globalStyles.mL4,
              globalStyles.mR8,
            ]}
          >
            <IconTextBox
              Icon={<SVGS.ShoppingBag />}
              text="Products"
              onPress={() => {
                navigation.navigate('QuickLinksStack', {
                  screen: 'ProductsScreen',
                });
              }}
            />
            <IconTextBox Icon={<SVGS.ShoppingBag />} text="Zono Money" />
            <IconTextBox Icon={<SVGS.LedgerBook />} text="Ledger" />
            <IconTextBox Icon={<SVGS.Chat />} text="Channels" />
          </View>
        </View>
        <OrdersAndDashboardInfo />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
