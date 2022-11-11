import BottomSheet from '@gorhom/bottom-sheet';
import { BlurView } from '@react-native-community/blur';
import { fontConfig } from '@zonofi/zono-money-design-system';
import React, { useCallback, useMemo, useRef } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Button, colors } from '@zonofi/field-collection-design-system';
import { Strings, useCreatePayment } from '@zonofi/zono-money-helpers';
import {
  getAmountPaid,
  useAppSelector,
  getUnpaidInvoiceItemArray,
} from '@zonofi/zono-money-store';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface PaymentCollectionButtonProps {
  navigate: (paymentRequestId: string) => void;
  visible: boolean;
  onPress: () => void;
}

export const PaymentCollectionButton: React.FC<
  PaymentCollectionButtonProps
> = ({ visible, navigate, onPress }) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['35%'], []);
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
  const totalAmount = useAppSelector(getAmountPaid);
  const { onCollectPayment, isLoading, isError } = useCreatePayment(navigate);

  return (
    <Modal transparent visible={visible && !isError}>
      <TouchableOpacity
        onPressOut={onPress}
        activeOpacity={1}
        style={styles.absolute}
      >
        <BlurView style={styles.absolute} />
        <BottomSheet
          ref={bottomSheetRef}
          snapPoints={snapPoints}
          enablePanDownToClose={true}
          backgroundStyle={{
            backgroundColor: colors.charlestonGrey.color,
          }}
          index={0}
        >
          <TouchableOpacity style={styles.container}>
            <View style={styles.center}>
              <Text style={styles.boldText}>{Strings.COLLECT_PAYMENT}</Text>
            </View>
            <View style={styles.center}>
              <Text style={styles.regularText}>
                {`Do you want to collect payment of Rs ${totalAmount} for invoice ${
                  _.first(clearedInvoices)?.docNumber
                }`}
                .
              </Text>
            </View>
            <Button
              variant="gradient"
              text={!isLoading ? Strings.PROCEED_PAYMENT : 'Processing...'}
              disabled={isLoading}
              onPress={() => {
                onCollectPayment(totalAmount, clearedInvoices, true);
              }}
            />
          </TouchableOpacity>
        </BottomSheet>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  container: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
    justifyContent: 'space-between',
    height: hp(30),
  },
  center: { alignItems: 'center' },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
  },
  regularText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 18,
    color: colors.white.color,
    textAlign: 'center',
  },
});

export default PaymentCollectionButton;
