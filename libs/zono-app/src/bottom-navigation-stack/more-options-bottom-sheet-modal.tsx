import BottomSheet, {
  BottomSheetBackdropProps,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef, useState } from 'react';
import { colors, globalStyles } from '../styles';
import { BlurBackground } from '../common';
import { Text, View, TouchableOpacity } from 'react-native';
import { SVGS } from '../assets';
import { Strings } from '../constants';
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
}

const MoreOptionsTypes = {
  INVOICES: Strings.INVOICES,
  SETTINGS: Strings.SETTINGS,
  MYACCOUNT: Strings.MY_ACC,
  HELP: Strings.HELP,
  RAISE_TICKET: Strings.RAISE_TICKET,
  LOG_OUT: Strings.LOGOUT,
};

export const MoreOptionBottomSheetModal = forwardRef(
  (props: MoreOptionBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
    const [logout] = useLogoutMutation();
    const [isBlur, setIsBlur] = useState(true);
    const bottomInsets = React.useMemo(
      () => bottomTabBarHeight,
      [bottomTabBarHeight]
    );
    const { onChange, activeIndex } = props;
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
          activeIndex !== -1 &&
          isBlur && <BlurBackground onPress={() => ref?.current?.close()} />
        );
      },
      [activeIndex, isBlur]
    );

    const logOutHandler = async () => {
      await setIsBlur(false);
      await logOut();
      dispatch(logOut());
    };

    const moreOptionsConfig = Object.values(MoreOptionsTypes).map((val) => {
      return {
        icon: SVGS[val],
        label: val.replace(/([A-Z])/g, ' $1').trim(),
        onPress: () => {
          switch (val) {
            case Strings.LOGOUT: {
              logOutHandler();
              break;
            }
            default:
              break;
          }
        },
      };
    });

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
              {moreOptionsConfig.map((val) => (
                <TouchableOpacity
                  style={[
                    globalStyles.alignItemsCenter,
                    globalStyles.justifyContentCenter,
                  ]}
                  onPress={val.onPress}
                >
                  {<val.icon />}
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
