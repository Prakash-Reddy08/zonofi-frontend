// import {
//   BottomSheetModal,
//   BottomSheetView,
//   useBottomSheetDynamicSnapPoints,
// } from '@gorhom/bottom-sheet';
// import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import React, { forwardRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { Divider } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
  CustomerPaymentFilter,
  getCustomerFilterList,
  getCustomerBottomSheetModalState,
  toggleCustomerBottomSheetModal,
  customerFilterList,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import { PaymentFilter } from '@zonofi/seller-payment-stack';
/* eslint-disable-next-line */
export interface CustomerFilterBottomModalProps {
  ref?: React.ForwardedRef<BottomSheetModalMethods>;
}

export const CustomerFilterBottomModal: React.FC<CustomerFilterBottomModalProps> =
  forwardRef(({}, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
    const Customer = useAppSelector(getCustomerFilterList);
    const [filter, setFilter] = useState<CustomerPaymentFilter>(Customer);
    const dispatch = useDispatch();
    const requiredFilters = [
      'Customer Name',
      'Customer Code',
      'Route Name',
      'Invoice Number',
      'Outstanding amount',
    ];
    const [modalVisible, setModalVisible] = React.useState(false);
    const presentModal = React.useCallback(() => {
      bottomSheetModalRef.current?.present();
    }, []);
    const bottomSheetModalState = useAppSelector(
      getCustomerBottomSheetModalState
    );
    React.useEffect(() => {
      if (bottomSheetModalState) {
        presentModal();
      }
    }, [bottomSheetModalState]);
    const blurBackground = () => {
      return (
        <TouchableOpacity
          style={styles.absolute}
          onPress={() => {
            dispatch(toggleCustomerBottomSheetModal(false));
          }}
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
          <Text style={styles.header}>{Strings.FILTERS}</Text>
          <PaymentFilter
            filter={filter}
            setFilter={setFilter}
            requiredFilters={requiredFilters}
            applyFilter={() => {
              dispatch(customerFilterList(filter));
              dispatch(toggleCustomerBottomSheetModal(false));
            }}
          />
          <Divider
            style={{
              backgroundColor: colors.manatee.opacity20,
              height: 0.5,
              marginVertical: hp(2),
            }}
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  });

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.onyx.color,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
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
    fontSize: 20,
    textAlign: 'center',
    color: colors.manatee.color,
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});

export default CustomerFilterBottomModal;
