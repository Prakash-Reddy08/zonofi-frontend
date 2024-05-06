// import { BottomSheetFlatList, BottomSheetModal } from '@gorhom/bottom-sheet';
// import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  getLinkedWorkspaces,
  getSelectedPrincipal,
  selectPrincipal,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { AnimatedIcon, Avatar } from '@zonofi/shared';
import _ from 'lodash';
import React, { forwardRef } from 'react';
import { BlurView } from '@react-native-community/blur';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface LinkedWorkspaceBottomModalSheetProps {
  ref?: React.ForwardedRef<BottomSheetModalMethods>;
  closeModal: () => void;
}

export const LinkedWorkspaceBottomModalSheet: React.FC<LinkedWorkspaceBottomModalSheetProps> =
  forwardRef(({ closeModal }, ref) => {
    const selectedPrincipal = useAppSelector(getSelectedPrincipal);
    const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
    const dispatch = useDispatch();

    const dismissModal = React.useCallback(() => {
      ref.current?.dismiss();
    }, []);
    const snapPoints = React.useMemo(() => ['25%', '50%'], []);
    const blurBackground = () => {
      return (
        <TouchableOpacity
          style={styles.absolute}
          onPress={closeModal}
          activeOpacity={1}
        >
          <BlurView
            style={styles.absolute}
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
        snapPoints={snapPoints}
        style={styles.gunMetalBackgroundColor}
        handleIndicatorStyle={styles.quartzBackgroundColor}
        handleStyle={styles.gunMetalBackgroundColor}
        backgroundStyle={styles.gunMetalBackgroundColor}
        backdropComponent={blurBackground}
      >
        <BottomSheetFlatList
          data={linkedWorkspaces}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                style={styles.itemContainer}
                onPress={() => {
                  dispatch(selectPrincipal(item));
                  dismissModal();
                }}
                key={item.id}
              >
                <View style={styles.rowCenter}>
                  <Avatar
                    title={item.spaceName ? item.spaceName : ''}
                    profileUrl={item.profilePic}
                  />

                  <Text style={styles.spaceName}>
                    {_.startCase(_.camelCase(item.spaceName))}
                  </Text>
                </View>
                <AnimatedIcon visible={selectedPrincipal?.id === item.id} />
              </TouchableOpacity>
            );
          }}
        />
      </BottomSheetModal>
    );
  });

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.darkGunmetal.tertiary,
  },

  quartzBackgroundColor: {
    backgroundColor: colors.quartz.color,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  spaceName: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 18,
    paddingLeft: 10,
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
