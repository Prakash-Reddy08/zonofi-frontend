import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { BottomSheetModalWrapper, Text } from '../../common';
import { BottomSheetModalHeader } from '../bottomsheet-modal-header';
import { colors, globalStyles } from '../../styles';
import { TextStyle } from 'react-native';
import { ActivityIndicator } from 'react-native';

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
export const WarningModal = React.forwardRef<BottomSheetModal, Props>(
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
    const activeOffsetY = [-300, 300];
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        activeOffsetY={activeOffsetY}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.pH16]}
        >
          <BottomSheetModalHeader headerText={headerText} />
          {icon && icon}
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.m16,
              {
                backgroundColor: isError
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
  },
});
