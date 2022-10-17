import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors, GradientView, Button } from '@zonofi/seller-design-system';
import { CustomerInfoCard } from '@zonofi/seller-payment-stack';
import { Strings } from '@zonofi/seller-utilities';
import { QrCode } from '@zonofi/shared';
import { Share } from 'react-native';
import { getQRCodeBase64, sellerStore } from '@zonofi/seller-rtk-store';
import { UserAccountDetails } from '@zonofi/seller-customer-stack';

export const QrCodeScreen: React.FC<PaymentStackNavProps<'QrCodeScreen'>> = ({
  navigation,
}) => {
  const shareMessage = (message: string) => {
    try {
      Share.share({
        message: message,
      });
    } catch (error) {
      alert(error);
    }
  };
  const qrCode = getQRCodeBase64(sellerStore.getState());
  return (
    <GradientView>
      {/* <CustomerInfoCard />
      <QrCode qrImage={qrCode} />
      <View style={styles.buttonContainer}>
        <Button variant={'gradient'} text={Strings.DONE} onPress={() => {}} />
        <Button
          variant={'plain'}
          text={Strings.SHARE_PAYMENT}
          onPress={() => {
            shareMessage('');
          }}
          style={styles.plainContainer}
        />
      </View> */}
      <UserAccountDetails />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  plainContainer: {
    paddingVertical: hp(2.2),
    borderRadius: 4,
    backgroundColor: colors.arsenic.teritiary,
    marginTop: hp(1.5),
  },
  buttonContainer: {
    marginTop: hp(4),
    justifyContent: 'space-between',
    marginBottom: hp(1),
  },
});
