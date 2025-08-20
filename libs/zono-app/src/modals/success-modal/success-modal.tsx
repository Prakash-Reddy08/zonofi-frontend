import React from 'react';
import { BottomSheetModalWrapper, Text } from '../../common';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  primaryText: string;
  secondaryText: string;
  primaryBtn?: {
    text: string;
    onPress: () => void;
  };
  secondaryBtn?: {
    text: string;
    onPress: () => void;
  };
};

export const SuccessModal = React.forwardRef<BottomSheetModal, Props>(
  ({ primaryBtn, secondaryBtn, primaryText, secondaryText }, ref) => {
    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const onClose = () => {
      ref?.current?.close();
    };
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        topInset={statusBarHeight}
        activeOffsetY={[-300, 300]}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.gap60,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <View style={globalStyles.alignItemsCenter}>
            <SVGS.VerifiedGreen height={120} width={120} />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.textAlignCenter,
                globalStyles.mT24,
                globalStyles.mB8,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {primaryText}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.lineHeight16,
                globalStyles.textAlignCenter,
                globalStyles.pH32,
                {
                  color: colors['lightTheme'].deepIndigo,
                },
              ]}
            >
              {secondaryText}
            </Text>
          </View>
          <View style={[globalStyles.alignItemsCenter, globalStyles.gap24]}>
            {!!primaryBtn && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  primaryBtn.onPress();
                  onClose();
                }}
                style={[
                  globalStyles.pH60,
                  globalStyles.borderRd12,
                  globalStyles.pV18,
                  {
                    backgroundColor: colors['lightTheme'].black,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    globalStyles.textAlignCenter,
                    {
                      color: colors['lightTheme'].white,
                    },
                  ]}
                >
                  {primaryBtn.text}
                </Text>
              </TouchableOpacity>
            )}
            {!!secondaryBtn && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  secondaryBtn.onPress();
                  onClose();
                }}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    globalStyles.textAlignCenter,
                    {
                      color: colors['lightTheme'].black,
                    },
                  ]}
                >
                  {secondaryBtn.text}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  },
);
