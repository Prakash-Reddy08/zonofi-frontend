import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BackHandler, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { TourGuideConfig, ZONOAPPROUTES } from '../constants';
import BottomSheet from '@gorhom/bottom-sheet';
import { MoreOptionsTabBarItem } from './more-options-tab-bar-item';
import { TabBarItem } from './tab-bar-item';
import { MoreOptionBottomSheetModal } from './more-options-bottom-sheet-modal';
import { dispatch, updateBottomTabBarHeight } from '@zonofi/seller-rtk-store';
import { CartTabBarItem } from './cart-tab-bar-item';
import { CopilotStep } from 'react-native-copilot';
import { ReturnTabBarItem } from './return-tab-bar-item';

interface TabBarProps {
  bottomTabBarProps: BottomTabBarProps;
}

export const TabBar: React.FC<TabBarProps> = ({ bottomTabBarProps }) => {
  const { descriptors, navigation, state } = bottomTabBarProps;
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const [backdrop, setBackdrop] = React.useState(false);

  const toggleBottomSheetModal = () => {
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef.current.expand();
    } else {
      setBackdrop(false);
      bottomSheetModalRef.current.close();
    }
  };

  const hideBottomSheetModal = () => {
    setBackdrop(false);
    bottomSheetModalRef?.current?.close();
  };

  React.useEffect(() => {
    const backAction = () => {
      if (bottomSheetIndex !== -1) {
        hideBottomSheetModal();
        return true;
      } else return;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [bottomSheetIndex]);

  return (
    <React.Fragment>
      <MoreOptionBottomSheetModal
        onChange={(index) => {
          setBottomSheetIndex(index);
        }}
        activeIndex={bottomSheetIndex}
        ref={bottomSheetModalRef}
        navigation={navigation}
        backdrop={backdrop}
        onBackDropClick={hideBottomSheetModal}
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
            }
            hideBottomSheetModal();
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
            <CopilotStep
              name={TourGuideConfig.five.name}
              order={TourGuideConfig.five.order}
              text={TourGuideConfig.five.text}
            >
              <CartTabBarItem
                isFocused={isFocused && bottomSheetIndex === -1}
                label={label}
                options={options}
                onPress={onTabItemPress}
                onLongPress={onTabItemLongPress}
              />
            </CopilotStep>
          ) : ZONOAPPROUTES.RETURNS_SCREEN === route.name ? (
            <ReturnTabBarItem
              label={label}
              isFocused={isFocused && bottomSheetIndex === -1}
              options={options}
              onLongPress={onTabItemLongPress}
            />
          ) : ZONOAPPROUTES.ORDERS_SCREEN === route.name ? (
            <CopilotStep
              name={TourGuideConfig.six.name}
              order={TourGuideConfig.six.order}
              text={TourGuideConfig.six.text}
            >
              <TabBarItem
                isFocused={isFocused && bottomSheetIndex === -1}
                label={label}
                options={options}
                routeName={route.name}
                onLongPress={onTabItemLongPress}
                onPress={onTabItemPress}
              />
            </CopilotStep>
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
