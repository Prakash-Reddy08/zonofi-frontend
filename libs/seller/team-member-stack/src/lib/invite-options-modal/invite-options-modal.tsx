import React, { forwardRef } from 'react';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
// import {
//   BottomSheetModal,
//   BottomSheetView,
//   useBottomSheetDynamicSnapPoints,
// } from '@gorhom/bottom-sheet';
// import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { BlurView } from '@react-native-community/blur';
import { Strings } from '@zonofi/shared';
import InviteOptions from '../invite-options/invite-options';
import { CustomerGroup } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface InviteOptionsModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  id: string;
  userId: string;
  inviteStatus: string;
  mobile: string;
  name: string;
  closeModal: () => void;
  routes: CustomerGroup[];
}

export const InviteOptionsModal: React.FC<InviteOptionsModalProps> = forwardRef(
  ({ id, userId, inviteStatus, mobile, name, routes, closeModal }, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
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
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={closeModal}
          activeOpacity={1}
        >
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="dark"
            blurAmount={10}
            reducedTransparencyFallbackColor="white"
          />
        </TouchableOpacity>
      );
    };
    return (
      <BottomSheetModal
        ref={ref}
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
          <Text style={styles.header}>{Strings.MORE_OPTIONS}</Text>
          <InviteOptions
            closeModal={closeModal}
            inviteStatus={inviteStatus}
            id={id}
            userId={userId}
            mobile={mobile}
            name={name}
            routes={routes}
          />
        </BottomSheetView>
      </BottomSheetModal>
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
  },
  quartzBackgroundColor: {
    backgroundColor: colors.quartz.color,
  },
  header: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    textAlign: 'center',
    color: colors.manatee.color,
    textTransform: 'uppercase',
    lineHeight: 27,
    letterSpacing: 1.4,
  },
});
