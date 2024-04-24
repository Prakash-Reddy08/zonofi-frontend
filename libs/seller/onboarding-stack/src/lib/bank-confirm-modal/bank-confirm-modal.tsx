// import {
//   BottomSheetModal,
//   BottomSheetView,
//   useBottomSheetDynamicSnapPoints,
// } from '@gorhom/bottom-sheet';
// import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
// import { BlurView } from '@react-native-community/blur';
import { Button } from '@zonofi/seller-design-system';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import React, { forwardRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface BankConfirmModalProps {
  ref: React.ForwardedRef<any>;
  onConfirm: () => void;
  onCancel: () => void;
}

export const BankConfirmModal: React.FC<BankConfirmModalProps> = forwardRef(
  ({ onCancel, onConfirm }, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    // const {
    //   animatedHandleHeight,
    //   animatedSnapPoints,
    //   animatedContentHeight,
    //   handleContentLayout,
    // } = useBottomSheetDynamicSnapPoints(snapPoints);

    const blurBackground = () => {
      return null;
      // return (
      //   <BlurView
      //     style={styles.absolute}
      //     blurType="dark"
      //     blurAmount={10}
      //     reducedTransparencyFallbackColor="white"
      //   />
      // );
    };

    return (
      // <BottomSheetModal
      //   ref={ref}
      //   snapPoints={animatedSnapPoints}
      //   handleHeight={animatedHandleHeight}
      //   contentHeight={animatedContentHeight}
      //   activeOffsetX={activeOffsetX}
      //   activeOffsetY={activeOffsetY}
      //   style={styles.gunMetalBackgroundColor}
      //   handleIndicatorStyle={styles.quartzBackgroundColor}
      //   handleStyle={styles.gunMetalBackgroundColor}
      //   backdropComponent={blurBackground}
      // >
      //   <BottomSheetView
      //     style={styles.bottomSheetViewContainer}
      //     onLayout={handleContentLayout}
      //   >
      <View>
        <Text style={styles.header}>{Strings.CONFIRM_BANK_ACCOUNT}</Text>
        <Text style={styles.content}>{Strings.CONFIRM_BANK_ACCOUNT_INFO}</Text>
        <Button variant="gradient" text={Strings.CONFIRM} onPress={onConfirm} />
        <TouchableOpacity onPress={onCancel} style={styles.buttonStyle}>
          <Text style={styles.buttonText}>{Strings.CANCEL}</Text>
        </TouchableOpacity>
      </View>
      //   </BottomSheetView>
      // </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.darkGunmetal.tertiary,
  },
  bottomSheetViewContainer: {
    flex: 1,
    backgroundColor: colors.darkGunmetal.tertiary,
    paddingHorizontal: wp(8),
    height: hp(35),
    justifyContent: 'space-evenly',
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
