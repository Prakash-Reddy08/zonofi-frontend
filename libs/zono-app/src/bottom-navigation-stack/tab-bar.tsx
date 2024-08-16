import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BackHandler, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { TourGuideConfig, ZONOAPPROUTES } from '../constants';
import BottomSheet from '@gorhom/bottom-sheet';
import { MoreOptionsTabBarItem } from './more-options-tab-bar-item';
import { TabBarItem } from './tab-bar-item';
import { MoreOptionBottomSheetModal } from './more-options-bottom-sheet-modal';
import {
  dispatch,
  getIsPrincipalModalState,
  updateBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CartTabBarItem } from './cart-tab-bar-item';
import { CopilotStep } from 'react-native-copilot';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { Shadow } from 'react-native-shadow-2';

interface TabBarProps {
  bottomTabBarProps: BottomTabBarProps;
}

export const TabBar: React.FC<TabBarProps> = ({ bottomTabBarProps }) => {
  const { descriptors, navigation, state } = bottomTabBarProps;
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const [backdrop, setBackdrop] = React.useState(false);
  const getPrincipalModalOpen = useAppSelector(getIsPrincipalModalState);

  const [isPrincipalModalOpen, setIsPrincipalModalOpen] = React.useState(false);

  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;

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

  React.useEffect(() => {
    setIsPrincipalModalOpen(getPrincipalModalOpen);
  }, [getPrincipalModalOpen]);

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
          globalStyles.posAbsolute,
          globalStyles.posBottom0,
          globalStyles.posLeft0,
          globalStyles.posRight0,
          isZonoDigital && isPrincipalModalOpen && { zIndex: -1 },
        ]}
      >
        <Shadow
          style={[
            globalStyles.flexRowAlCenterJcSpaceAr,
            globalStyles.width100,
            globalStyles.borderRdTop12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
          startColor={colors['lightTheme'].lightGray}
          distance={20}
          offset={[0, -2]}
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
                key={index}
                onPress={() => toggleBottomSheetModal()}
                label={label}
                isFocused={bottomSheetIndex !== -1}
              />
            ) : route.name === ZONOAPPROUTES.CART_SCREEN ? (
              <CopilotStep
                key={index}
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
            ) : ZONOAPPROUTES.ORDERS_SCREEN === route.name ? (
              <CopilotStep
                key={index}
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
                key={index}
                isFocused={isFocused && bottomSheetIndex === -1}
                label={label}
                options={options}
                routeName={route.name}
                onLongPress={onTabItemLongPress}
                onPress={onTabItemPress}
              />
            );
          })}
        </Shadow>
      </View>
    </React.Fragment>
  );
};
