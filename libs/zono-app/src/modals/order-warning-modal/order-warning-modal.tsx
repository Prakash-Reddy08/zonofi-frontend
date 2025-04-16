import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { BottomSheetModalWrapper, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ActivityIndicator } from 'react-native-paper';

type BtnProp = {
  text: string;
  textStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  onPress: () => void;
};
type Props = {
  headerText: string;
  bodyText: string;
  icon?: React.ReactNode;
  secondaryBtn: BtnProp;
  primaryBtn: BtnProp;
  isLoading?: boolean;
  isError?: boolean;
};
export const OrderWarningModal = React.forwardRef<BottomSheetModal, Props>(
  (
    {
      headerText,
      icon,
      secondaryBtn,
      isLoading = false,
      primaryBtn,
      bodyText,
      isError = false,
    },
    ref
  ) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.pH16, globalStyles.alignItemsCenter]}
        >
          <Text
            style={[
              globalStyles.mB18,
              globalStyles.ttHovesDemiBold18,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {headerText}
          </Text>
          {icon && icon}
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.m16,
              globalStyles.textAlignCenter,
              {
                color: isError
                  ? colors['lightTheme'].red70Opacity
                  : colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {bodyText}
          </Text>
          {!isError && (
            <View
              style={[
                globalStyles.flexRowAlStartJcSpaceBetn,
                globalStyles.mV16,
                globalStyles.gap24,
              ]}
            >
              <TouchableOpacity
                onPress={primaryBtn.onPress}
                disabled={isLoading}
                style={[
                  styles.btn,
                  {
                    backgroundColor: colors['lightTheme'].red70Opacity,
                  },
                  primaryBtn.containerStyle,
                ]}
              >
                {isLoading ? (
                  <ActivityIndicator color={colors['lightTheme'].white} />
                ) : (
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      {
                        color: colors['lightTheme'].white,
                      },
                      primaryBtn.textStyle,
                    ]}
                  >
                    {primaryBtn.text}
                  </Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={secondaryBtn.onPress}
                disabled={isLoading}
                style={[
                  styles.btn,
                  {
                    backgroundColor: colors['lightTheme'].white,
                    borderWidth: 1,
                    borderColor: colors['lightTheme'].black,
                  },
                  secondaryBtn.containerStyle,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    {
                      color: colors['lightTheme'].black,
                    },
                    secondaryBtn.textStyle,
                  ]}
                >
                  {secondaryBtn.text}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

const styles = StyleSheet.create({
  btn: {
    ...globalStyles.borderRd12,
    ...globalStyles.pV16,
    ...globalStyles.pH14,
    ...globalStyles.flex1,
    ...globalStyles.alignItemsCenter,
  },
});
