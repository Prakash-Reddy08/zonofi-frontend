import React, { forwardRef } from 'react';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Strings } from '@zonofi/zono-money-helpers';
import { FormValue } from '@zonofi/zono-money-helpers';
import BottomSheet, {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
//TO-DO
// import { BlurView } from '@react-native-community/blur';
import { ForwardChat } from '../../lib';
import { ScrollView } from 'react-native-gesture-handler';

interface ForwardChatBottomSheetModalProps {
  ref?: React.ForwardedRef<BottomSheetModalMethods>;
  selectedMessage?: any;
  navigate: () => void;
  handleCloseModal: () => void;
}
export const ForwardChatBottomSheetModal: React.FC<ForwardChatBottomSheetModalProps> =
  forwardRef(({ navigate, selectedMessage, handleCloseModal }, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    // const activeOffsetX = [-999, 999];
    const activeOffsetY = [-50, 50];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const { height } = Dimensions.get('window');

    const blurBackground = () => {
      return (
        // <BlurView
        //   style={styles.absolute}
        //   blurType="dark"
        //   blurAmount={10}
        //   reducedTransparencyFallbackColor="white"
        // />
        <View></View>
      );
    };

    const array = [...Array(40)].map((e) => (Math.random() * 40) | 0);
    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        // activeOffsetX={activeOffsetX}
        // activeOffsetY={activeOffsetY}
        style={styles.gunMetalBackgroundColor}
        handleIndicatorStyle={styles.quartzBackgroundColor}
        handleStyle={styles.gunMetalBackgroundColor}
        backdropComponent={blurBackground}
        activeOffsetY={activeOffsetY}
      >
        {/* <BottomSheetView
          style={styles.bottomSheetViewContainer}
          onLayout={handleContentLayout}
        > */}
        {/* <Text style={styles.header}>{Strings.MODE_OF_PAYMNT}</Text> */}
        {/* <RecordPaymentForms navigate={navigate} /> */}
        {/* <ForwardChat closeForwardModal={() => {}} /> */}
        <ScrollView
          onLayout={handleContentLayout}
          contentContainerStyle={{
            backgroundColor: colors.darkGunmetal.tertiary,
          }}
          style={{
            maxHeight: height * 0.9,
            backgroundColor: colors.darkGunmetal.tertiary,
          }}
        >
          {/* {array.map((val) => (
            <Text style={{ fontSize: 40, color: 'white' }}>{val}</Text>
          ))} */}
          <ForwardChat
            selectedMessage={selectedMessage}
            handleCloseModal={handleCloseModal}
          />
        </ScrollView>
        {/* </BottomSheetView> */}
      </BottomSheetModal>
    );
  });

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.darkGunmetal.tertiary,
  },
  bottomSheetViewContainer: {
    // flex: 1,
    backgroundColor: colors.darkGunmetal.tertiary,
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
