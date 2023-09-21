import React from 'react';
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import {
  BottomSheetModal,
  BottomSheetView,
  TouchableOpacity,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { SVGS } from '../assets';

interface TabBarXProps {
  bottomTabBarProps: BottomTabBarProps;
}

export const TabBarX: React.FC<TabBarXProps> = ({ bottomTabBarProps }) => {
  const { descriptors, insets, navigation, state } = bottomTabBarProps;
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  const foucsedIcons = {
    [ZONOAPPROUTES.HOME_SCREEN]: SVGS['Home'],
    [ZONOAPPROUTES.CART_SCREEN]: SVGS['Cart'],
    [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['Orders'],
    [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['Returns'],
    [ZONOAPPROUTES.MORE_OPTIONS_SCREEN]: SVGS['MoreOptions'],
  };
  const inactiveIcons = {
    [ZONOAPPROUTES.HOME_SCREEN]: SVGS['HomeInActive'],
    [ZONOAPPROUTES.CART_SCREEN]: SVGS['CartInActive'],
    [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['OrderInActive'],
    [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['ReturnInActive'],
    [ZONOAPPROUTES.MORE_OPTIONS_SCREEN]: SVGS['MoreOptions'],
  };

  return (
    <View>
      <View style={[globalStyles.flexRowAlCenter]}>
        {state.routes.map((route, index) => {
          console.log(route.name, 'ROUTE.NAME');
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;
          const onTabItemPress = () => {
            switch (route.name) {
              case ZONOAPPROUTES.MORE_OPTIONS_SCREEN:
                bottomSheetModalRef?.current?.present();
                break;

              default:
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
                break;
            }
          };
          const onTabItemLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const TabIcon = ({ focused }) => {
            const SVG = focused
              ? foucsedIcons[route.name]
              : inactiveIcons[route.name];
            return <SVG />;
          };

          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onTabItemPress}
              onLongPress={onTabItemLongPress}
              style={[globalStyles.flex1]}
            >
              <TabIcon focused={isFocused} />
              <SVGS.Home />
              <Text style={[globalStyles.poppinMedium10]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        style={[globalStyles.shadowEffect]}
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <TouchableOpacity
            onPress={() => {
              bottomSheetModalRef?.current?.dismiss();
            }}
          >
            <Text style={[globalStyles.poppinSemiBold14]}>More Options</Text>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};
