import React, { forwardRef } from 'react';
import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import { StyleSheet, Text, View } from 'react-native';
// import {
//   BottomSheetModal,
//   BottomSheetView,
//   useBottomSheetDynamicSnapPoints,
// } from '@gorhom/bottom-sheet';
// import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
// import { BlurView } fryom '@react-native-community/blur';

interface FiltersBottomModalSheetProps {
  navigate: () => void;
  ref?: React.ForwardedRef<any>;
}
export const FiltersBottomModalSheet: React.FC<FiltersBottomModalSheetProps> =
  forwardRef(({ navigate }, ref) => {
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
      return (
        //TO-DO
        // <BlurView
        //   style={styles.absolute}
        //   blurType="dark"
        //   blurAmount={10}
        //   reducedTransparencyFallbackColor="white"
        // />
        <View></View>
      );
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
      <Text style={styles.header}>{'Strings.FILTERS'}</Text>
      //   </BottomSheetView>
      // </BottomSheetModal>
    );
  });

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.onyx.color,
  },
  bottomSheetViewContainer: {
    flex: 1,
    backgroundColor: colors.onyx.color,
  },
  quartzBackgroundColor: {
    backgroundColor: colors.quartz.color,
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 22,
    textAlign: 'center',
    color: colors.white.color,
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
