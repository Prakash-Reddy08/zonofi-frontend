import BottomSheet, {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  BottomSheetMethods,
  BottomSheetModalMethods,
} from '@gorhom/bottom-sheet/lib/typescript/types';
import { BlurView } from '@react-native-community/blur';
import { Button, Z_SVGS } from '@zonofi/seller-design-system';
import { colors, fontConfig, GradientView, Strings } from '@zonofi/shared';
import React, { forwardRef } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import StartEkycInfo from '../start-ekyc-info/start-ekyc-info';

/* eslint-disable-next-line */
export interface EkycBottomModalProps {
  navigate: () => void;
  closeModal: () => void;
}

export const EkycBottomModal: React.FC<EkycBottomModalProps> = forwardRef(
  ({ navigate, closeModal }) => {
    const bottomSheetModalRef = React.useRef<BottomSheet>(null);

    const snapPoints = React.useMemo(
      () => ['CONTENT_HEIGHT', 'CONTENT_HEIGHT'],
      []
    );
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const blurBackground = () => {
      return (
        <BlurView
          style={styles.absolute}
          blurType="dark"
          blurAmount={10}
          reducedTransparencyFallbackColor="white"
        />
      );
    };

    return (
      <BottomSheet
        ref={bottomSheetModalRef}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        activeOffsetX={activeOffsetX}
        activeOffsetY={activeOffsetY}
        style={styles.gunMetalBackgroundColor}
        handleIndicatorStyle={styles.quartzBackgroundColor}
        handleStyle={styles.gunMetalBackgroundColor}
        backdropComponent={blurBackground}
      >
        <BottomSheetView
          style={styles.bottomSheetViewContainer}
          onLayout={handleContentLayout}
        >
          <GradientView>
            <TouchableOpacity
              style={{ alignSelf: 'flex-end' }}
              onPress={closeModal}
            >
              <Z_SVGS.Cancel />
            </TouchableOpacity>
            <StartEkycInfo />
            <Button
              variant={'gradient'}
              text={Strings.START_EKYC}
              outerStyle={{ marginVertical: hp(1) }}
              onPress={navigate}
            />
          </GradientView>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.backgroundLinearGradient.firstColor,
  },
  bottomSheetViewContainer: {
    flex: 1,
    height: hp(80),
  },
  quartzBackgroundColor: {
    backgroundColor: colors.quartz.color,
  },
  header: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    textAlign: 'center',
    color: colors.manatee.color,
    letterSpacing: 1.4,
  },
  content: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    textAlign: 'center',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  buttonStyle: {
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
    color: colors.white.color,
  },
});

export default EkycBottomModal;
