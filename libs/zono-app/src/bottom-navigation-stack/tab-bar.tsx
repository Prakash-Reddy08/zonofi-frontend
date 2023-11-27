import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import BottomSheet from '@gorhom/bottom-sheet';
import { MoreOptionsTabBarItem } from './more-options-tab-bar-item';
import { TabBarItem } from './tab-bar-item';
import { MoreOptionBottomSheetModal } from './more-options-bottom-sheet-modal';
import { dispatch, updateBottomTabBarHeight } from '@zonofi/seller-rtk-store';
import { CartTabBarItem } from './cart-tab-bar-item';

interface TabBarProps {
  bottomTabBarProps: BottomTabBarProps;
}

export const TabBar: React.FC<TabBarProps> = ({ bottomTabBarProps }) => {
  const { descriptors, navigation, state } = bottomTabBarProps;
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);

  const toggleBottomSheetModal = () => {
    if (bottomSheetIndex === -1) {
      bottomSheetModalRef.current.expand();
    } else {
      bottomSheetModalRef.current.close();
    }
  };

  return (
    <React.Fragment>
      <MoreOptionBottomSheetModal
        onChange={(index) => {
          setBottomSheetIndex(index);
        }}
        activeIndex={bottomSheetIndex}
        ref={bottomSheetModalRef}
        navigation={navigation}
      />
      <View
        onLayout={(event) => {
          dispatch(updateBottomTabBarHeight(event.nativeEvent.layout.height));
        }}
        style={[
          globalStyles.flexRowAlCenterJcSpaceAr,

          globalStyles.posAbsolute,
          globalStyles.posBottom0,
          globalStyles.posLeft0,
          globalStyles.posRight0,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;
          const onTabItemPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
              bottomSheetModalRef?.current?.close();
            }
            bottomSheetModalRef?.current?.close();
          };
          const onTabItemLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return route.name === ZONOAPPROUTES.MORE_OPTIONS_SCREEN ? (
            <MoreOptionsTabBarItem
              onPress={toggleBottomSheetModal}
              label={label}
              isFocused={bottomSheetIndex !== -1}
            />
          ) : route.name === ZONOAPPROUTES.CART_SCREEN ? (
            <CartTabBarItem
              isFocused={isFocused && bottomSheetIndex === -1}
              label={label}
              options={options}
              onPress={onTabItemPress}
              onLongPress={onTabItemLongPress}
            />
          ) : (
            <TabBarItem
              isFocused={isFocused && bottomSheetIndex === -1}
              label={label}
              options={options}
              routeName={route.name}
              onLongPress={onTabItemLongPress}
              onPress={onTabItemPress}
            />
          );
        })}
      </View>
    </React.Fragment>
  );
};
