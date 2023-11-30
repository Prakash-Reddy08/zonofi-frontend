import BottomSheet, {
  BottomSheetBackdropProps,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { colors, globalStyles } from '../styles';
import { BlurBackground } from '../common';
import { Text, View, TouchableOpacity } from 'react-native';
import { SVGS } from '../assets';
import { Strings, ZONOAPPROUTES } from '../constants';
import {
  dispatch,
  getBottomTabBarHeight,
  logOut,
  useAppSelector,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';

interface MoreOptionBottomSheetModalProps {
  onChange: (index: number) => void;
  activeIndex: number;
  navigation: any;
  backdrop?: boolean;
  onBackDropClick?: () => void;
}

export const MoreOptionBottomSheetModal = forwardRef(
  (props: MoreOptionBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    const [logout] = useLogoutMutation();
    const bottomInsets = React.useMemo(
      () => bottomTabBarHeight,
      [bottomTabBarHeight]
    );
    const { onChange, activeIndex, navigation, backdrop, onBackDropClick } =
      props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const Blur = React.useCallback(
      (props: BottomSheetBackdropProps) => {
        return (
          backdrop && (
            <BlurBackground
              onPress={() => {
                onBackDropClick();
                ref?.current?.close();
              }}
            />
          )
        );
      },
      [backdrop]
    );

    const MoreOptionsConfig = {
      INVOICES: {
        icon: SVGS.Invoices,
        label: Strings.INVOICES,
        onPress: () =>
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.INVOICE_SCREEN,
          }),
      },
      MYACCOUNT: {
        icon: SVGS.MyAccount,
        label: Strings.MY_ACC,
        onPress: () => {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.ACCOUNT_SCREEN,
          });
        },
      },
      HELP: {
        icon: SVGS.Help,
        label: Strings.HELP,
        onPress: () => {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.HELP_SCREEN,
          });
        },
      },
      LOGOUT: {
        icon: SVGS.LogOut,
        label: Strings.LOGOUT,
        onPress: async () => {
          await logout();
          dispatch(logOut());
        },
      },
    };

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        style={[globalStyles.shadowEffect]}
        bottomInset={bottomInsets}
        onChange={onChange}
        backdropComponent={Blur}
        enablePanDownToClose
      >
        <BottomSheetView onLayout={handleContentLayout}>
          <View style={[globalStyles.pB40, globalStyles.pT16]}>
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                globalStyles.alignSelfCenter,
                globalStyles.pB20,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.MORE_OPTIONS}
            </Text>
            <View style={[globalStyles.flexRowAlCenterJcSpaceAr]}>
              {Object.values(MoreOptionsConfig).map((val) => (
                <TouchableOpacity
                  style={[
                    globalStyles.alignItemsCenter,
                    globalStyles.justifyContentCenter,
                  ]}
                  onPress={async () => {
                    // @ts-ignore
                    await ref?.current?.close();
                    onBackDropClick();
                    val.onPress();
                  }}
                >
                  {<val.icon height={40} width={40} />}
                  <Text
                    style={[
                      globalStyles.poppinMedium10,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {val.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);
