import React, { forwardRef, useState } from 'react';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Strings } from '@zonofi/zono-money-helpers';
import BottomSheet, {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { BlurView } from '@react-native-community/blur';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  CustomerPaymentFilter,
  customerPaymentFilterList,
  dispatch,
  getBottomSheetModalState,
  getCustomerNameFilterList,
  toggleBottomSheetModal,
} from '@zonofi/seller-rtk-store';
import { Portal, Modal as RNPModal } from 'react-native-paper';
import { PaymentFilter } from '../payment-filter/payment-filter';
import { useDispatch } from 'react-redux';

interface FiltersBottomModalSheetProps {
  ref?: React.ForwardedRef<BottomSheetModalMethods>;
}
export const FiltersBottomModalSheet: React.FC<FiltersBottomModalSheetProps> =
  forwardRef(({}, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    // const snapPoints = React.useMemo(() => ['25%', '50%'], []);
    const bottomSheetModalState = useAppSelector(getBottomSheetModalState);
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    const Customer = useAppSelector(getCustomerNameFilterList);
    const [filter, setFilter] = useState<CustomerPaymentFilter>(Customer);
    const [modalVisible, setModalVisible] = React.useState(false);
    const dispatch = useDispatch();
    const requiredFilters = [
      'Payment Status',
      'Customer Name',
      'Customer Code',
      'Payment Id',
      'Paid Amount',
    ];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
    const presentModal = React.useCallback(() => {
      bottomSheetModalRef.current?.present();
    }, []);
    const dismissModal = React.useCallback(() => {
      bottomSheetModalRef.current?.dismiss();
    }, []);
    React.useEffect(() => {
      if (bottomSheetModalState) {
        presentModal();
      }
    }, [bottomSheetModalState]);
    const blurBackground = () => {
      return (
        <TouchableOpacity
          onPress={() => dispatch(toggleBottomSheetModal(false))}
          style={styles.absolute}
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
              dispatch(customerPaymentFilterList(filter));
              dispatch(toggleBottomSheetModal(false));
            }}
            includeToggleButton={true}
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
