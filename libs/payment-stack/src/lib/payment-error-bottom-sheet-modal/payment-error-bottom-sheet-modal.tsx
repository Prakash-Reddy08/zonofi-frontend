import React, { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  Button,
  colors,
  fontConfig,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface PaymentErrorBottomSheetModalProps {
  snapPoints: string[];
  onTryAgainPress: () => void;
  onChangeMethodPress: () => void;
}

export const PaymentErrorBottomSheetModal = forwardRef(
  (props: PaymentErrorBottomSheetModalProps, ref) => {
    const { snapPoints, onChangeMethodPress, onTryAgainPress } = props;

    useImperativeHandle(ref, () => ({
      showBottomSheetModal,
    }));

    const showBottomSheetModal = () => {
      bottomSheetModalRef.current?.present();
    };

    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const snapMemoPoints = useMemo(() => snapPoints, []);

    return (
      <BottomSheetModal ref={bottomSheetModalRef} snapPoints={snapMemoPoints}>
        <View style={styles.container}>
          <SvgAsset SVGComponent={SVGS.ErrorSVG} height={70} width={70} />
          <Text style={styles.transactionInterrupted}>
            {Strings.TRANSACTION_INTERRUPTED}
          </Text>
          <Text style={styles.description}>
            {Strings.TRANSACTION_INTERUPPTED_DESCRP}
          </Text>
        </View>
        <Button
          variant="gradient_filled_action"
          onPress={() => {
            bottomSheetModalRef?.current?.close();
            onTryAgainPress();
          }}
          text={Strings.TRY_AGAIN}
          gradientColors={[
            colors.blackLinearGradient.firstcolor,
            colors.blackLinearGradient.secondcolor,
          ]}
        />
        <Button
          variant="outlined_action"
          onPress={() => {
            bottomSheetModalRef?.current?.close();
            onChangeMethodPress();
          }}
          text={Strings.CHANGE_METHOD}
          style={styles.changeButton}
          textStyle={styles.changeButtonText}
          gradientColors={[
            colors.blackLinearGradient.firstcolor,
            colors.blackLinearGradient.secondcolor,
          ]}
        />
      </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.zonoWhite.color,
    paddingHorizontal: wp(2.2),
  },
  transactionInterrupted: {
    ...fontConfig.default.circularStdBold,
    color: colors.blackLinearGradient.firstcolor,
    fontSize: 25,
    paddingVertical: hp(1.2),
  },
  description: {
    ...fontConfig.default.circularStdMedium,
    color: colors.zonoGrey.opacity80,
    fontSize: 15,
  },
  changeButton: {
    marginHorizontal: wp(2),
    marginVertical: hp(1.6),
    borderColor: colors.blackLinearGradient.firstcolor,
  },
  changeButtonText: { color: colors.blackLinearGradient.firstcolor },
});
