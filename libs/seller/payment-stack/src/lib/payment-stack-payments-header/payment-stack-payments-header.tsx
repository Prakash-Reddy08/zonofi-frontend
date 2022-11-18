import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Avatar, FiltersBottomModalSheet, Header } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getWorkspace,
  getBottomSheetModalState,
  toggleBottomSheetModal,
  getCustomerPaymentSearch,
  setCustomerPaymentSearch,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  BottomSheetModal,
  useBottomSheet,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';
import { useDispatch } from 'react-redux';
/* eslint-disable-next-line */
export interface CustomerPaymentStackPaymentsHeaderProps {}

export const CustomerPaymentStackPaymentsHeader: React.FC<
  CustomerPaymentStackPaymentsHeaderProps
> = ({}) => {
  const workspace = useAppSelector(getWorkspace);
  // const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  // const presentModal = React.useCallback(() => {
  //   bottomSheetModalRef.current?.present();
  // }, []);
  const dispatch = useDispatch();
  const bottomSheetModalState = useAppSelector(getBottomSheetModalState);
  const toggleBottomSheet = () => {
    dispatch(toggleBottomSheetModal(true));
    dispatch(setCustomerPaymentSearch(true));
  };
  return (
    <Header
      leftContainer={
        <View style={styles.rowContainer}>
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
          <Text style={styles.spaceName}>
            {_.startCase(_.camelCase(workspace.spaceName))}
          </Text>
        </View>
      }
      rightContainer={
        <TouchableOpacity
          style={[styles.rowContainer, styles.margin]}
          onPress={toggleBottomSheet}
          // onPress={() => presentModal()}
        >
          <View style={styles.padding}>
            <Z_SVGS.Filter
              //@ts-ignore
              height={20}
              width={20}
            />
          </View>
          {/* <FiltersBottomModalSheet
            ref={bottomSheetModalRef}
            navigate={function (): void {
              throw new Error('Function not implemented.');
            }}
          /> */}
        </TouchableOpacity>
      }
    />
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceName: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
    paddingLeft: wvp(10),
  },
  padding: { paddingHorizontal: wvp(5) },
  margin: { marginBottom: hvp(5) },
});
