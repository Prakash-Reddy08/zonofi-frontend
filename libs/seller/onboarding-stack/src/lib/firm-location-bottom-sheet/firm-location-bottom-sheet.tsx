// import BottomSheet, {
//   BottomSheetView,
//   useBottomSheetDynamicSnapPoints,
// } from '@gorhom/bottom-sheet';
// import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Button } from '@zonofi/seller-design-system';
import { getFirmAddress, getFirmName } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  Strings,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { forwardRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ConfirmLocationButton from '../confirm-location-button/confirm-location-button';

/* eslint-disable-next-line */
export interface FirmLocationBottomSheetProps {
  ref?: React.ForwardedRef<any>;
  navigate: () => void;
}

export const FirmLocationBottomSheet: React.FC<FirmLocationBottomSheetProps> =
  forwardRef(({ navigate }, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT', '30%'], []);
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    // const {
    //   animatedHandleHeight,
    //   animatedSnapPoints,
    //   animatedContentHeight,
    //   handleContentLayout,
    // } = useBottomSheetDynamicSnapPoints(snapPoints);
    const firmName = useAppSelector(getFirmName);
    const userAddress = useAppSelector(getFirmAddress);
    return (
      // <BottomSheet
      //   ref={ref}
      //   snapPoints={animatedSnapPoints}
      //   handleHeight={animatedHandleHeight}
      //   contentHeight={animatedContentHeight}
      //   activeOffsetX={activeOffsetX}
      //   activeOffsetY={activeOffsetY}
      //   style={styles.gunMetalBackgroundColor}
      //   handleIndicatorStyle={styles.gunMetalBackgroundColor}
      //   handleStyle={styles.gunMetalBackgroundColor}
      // >
      //   <BottomSheetView
      //     style={styles.bottomSheetViewContainer}
      //     onLayout={handleContentLayout}
      //   >
      <View>
        <Text style={styles.header}>
          {Strings.FIRM_LOCATION.toLocaleUpperCase()}
        </Text>
        <View style={{ paddingVertical: hvp(20), paddingHorizontal: wvp(25) }}>
          <Text style={styles.boldText}>{firmName}</Text>
          <Text style={styles.regularText}>{userAddress}</Text>
        </View>
        <ConfirmLocationButton navigate={navigate} />
        {/* <Button
            variant="plain"
            text={Strings.CHANGE_LOCATION}
            outerStyle={{ marginHorizontal: wvp(25), marginVertical: hvp(15) }}
            style={styles.buttonStyle}
            textStyle={styles.buttonText}
          /> */}
      </View>
      //   </BottomSheetView>
      // </BottomSheet>
    );
  });

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.darkGunmetal.tertiary,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  bottomSheetViewContainer: {
    flex: 1,
    backgroundColor: colors.darkGunmetal.tertiary,
    paddingVertical: hvp(10),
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
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  buttonStyle: {
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 6,
    paddingVertical: hvp(15),
  },
  buttonText: {
    color: colors.manatee.color,
    fontSize: 16,
    ...fontConfig.default.semiBold,
  },
  regularText: {
    ...fontConfig.default.condensedRegular,
    fontSize: 14,
    color: colors.platinum.color,
  },
  boldText: {
    ...fontConfig.default.semiBold,
    fontSize: 20,
    color: colors.white.color,
  },
});

export default FirmLocationBottomSheet;
