import React, { Ref, forwardRef, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { AnimatedSearchBar, BottomSheetModalWrapper } from '../../common';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { ACTUAL_WIDTH } from '../../constants';

interface PaymentModeModalProps {
  onClose: () => void;
}

export const PaymentModeModal = forwardRef(
  (props: PaymentModeModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = useMemo(() => ['100%'], []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
          borderRadius: 0,
        }}
        onBackdropPress={onClose}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View>
            <View
              style={[
                globalStyles.pH16,
                globalStyles.pV14,
                globalStyles.flexRowAlCenter,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {}}
                hitSlop={globalStyles.hitSlopStyle}
              >
                <SVGS.CrossBlack />
              </TouchableOpacity>
              <AnimatedSearchBar
                placeholder={'Search mode of payment'}
                hideCancel
                showSearchIcon
                iconColor={colors['lightTheme'].secondaryBlack}
                placeholderTextColor={colors['lightTheme'].black}
                placeHolderStyle={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.height40,
                  globalStyles.pV0,
                  { width: ACTUAL_WIDTH * 0.8 },
                ]}
                ICON_SIZE={16}
                autoFocus={false}
                searchParentViewStyle={{
                  backgroundColor: colors['lightTheme'].white,
                }}
                maxWidth={ACTUAL_WIDTH * 0.5}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
