import BottomSheet, {
  BottomSheetBackdropProps,
  BottomSheetView,
  TouchableOpacity,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { globalStyles } from '../styles';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import {
  dispatch,
  getBottomTabBarHeight,
  logOut,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { BlurView } from '@react-native-community/blur';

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

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export const MoreOptionBottomSheetModal = forwardRef(
  (props: MoreOptionBottomSheetModalProps, ref: Ref<BottomSheet>) => {
    const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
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
          activeIndex !== -1 && (
            <AnimatedBlurView
              entering={FadeIn.duration(300)}
              exiting={FadeOut.duration(400)}
              style={[
                styles.absolute,
                { bottom: bottomInsets ? bottomInsets : 0 },
              ]}
              blurType="dark"
              blurAmount={7}
              reducedTransparencyFallbackColor="white"
            />
          )
        );
      },
      [activeIndex]
    );

    const moreOptionsConfig = Object.values(MoreOptionsTypes).map((val) => {
      return {
        icon: SVGS[val],
        label: val.replace(/([A-Z])/g, ' $1').trim(),
        onPress: () => {
          switch (val) {
            case Strings.LOGOUT:
              dispatch(logOut());
              break;

            default:
              break;
          }
        },
      };
    });

    const onAndroidBackPress = () => {
      if (activeIndex !== -1) {
        ref?.current?.close();

        return true;
      }

      return false;
    };

    React.useEffect(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onAndroidBackPress
      );

      return () => backHandler.remove();
    }, [activeIndex]);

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
                  <Text style={[globalStyles.poppinMedium10]}>{val.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
