import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BackHandler, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { MoreOptionsTabBarItem } from './more-options-tab-bar-item';
import { TabBarItem } from './tab-bar-item';
import { MoreOptionBottomSheetModal } from './more-options-bottom-sheet-modal';
import {
  clearAllMessageData,
  dispatch,
  getCustomerHasDefaultCfas,
  getCustomerHasDefaultDivision,
  getIsPrincipalModalState,
  updateBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Shadow } from 'react-native-shadow-2';
import { AddCustomerModal } from '../sales-stack';

interface TabBarProps {
  bottomTabBarProps: BottomTabBarProps;
}

export const TabBar: React.FC<TabBarProps> = ({ bottomTabBarProps }) => {
  const { descriptors, navigation, state } = bottomTabBarProps;
  const bottomSheetModalRef = React.useRef<BottomSheet>(null);
  const addCustomerModalRef = React.useRef<BottomSheetModal>(null);

  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const [backdrop, setBackdrop] = React.useState(false);
  const getPrincipalModalOpen = useAppSelector(getIsPrincipalModalState);
  const hasDefaultCfas = useAppSelector(getCustomerHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getCustomerHasDefaultDivision);

  const [isPrincipalModalOpen, setIsPrincipalModalOpen] = React.useState(false);

  const toggleBottomSheetModal = () => {
    if (bottomSheetIndex === -1) {
      setBackdrop(true);
      bottomSheetModalRef.current?.expand();
    } else {
      setBackdrop(false);
      bottomSheetModalRef.current?.close();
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
        onAddCustomerModal={() => addCustomerModalRef?.current?.present()}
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
          isPrincipalModalOpen && { zIndex: -1 },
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
              if (route.name !== ZONOAPPROUTES.THREAD_SCREEN)
                dispatch(clearAllMessageData());

              hideBottomSheetModal();
            };
            const onTabItemLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
              if (route.name !== ZONOAPPROUTES.THREAD_SCREEN)
                dispatch(clearAllMessageData());
            };

            return route.name === ZONOAPPROUTES.MORE_OPTIONS_SCREEN ? (
              <MoreOptionsTabBarItem
                key={index}
                onPress={() => toggleBottomSheetModal()}
                label={label}
                isFocused={bottomSheetIndex !== -1}
              />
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
      <AddCustomerModal
        ref={addCustomerModalRef}
        onLeftPress={() => addCustomerModalRef.current?.dismiss()}
        hasDefaultCfas={hasDefaultCfas && hasDefaultDivision}
      />
    </React.Fragment>
  );
};
