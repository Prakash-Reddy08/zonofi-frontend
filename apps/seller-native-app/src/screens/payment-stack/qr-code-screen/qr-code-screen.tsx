import { PaymentStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors, GradientView, Button } from '@zonofi/seller-design-system';
import { CustomerInfoCard } from '@zonofi/seller-payment-stack';
import { Strings } from '@zonofi/seller-utilities';
import { QrCode } from '@zonofi/shared';

export const QrCodeScreen: React.FC<PaymentStackNavProps<'QrCodeScreen'>> = ({
  navigation,
}) => {
  return (
    <GradientView>
      <CustomerInfoCard />
      <QrCode />
      <View style={styles.buttonContainer}>
        <Button variant={'gradient'} text={Strings.DONE} onPress={() => {}} />
        <Button
          variant={'plain'}
          text={Strings.SHARE_PAYMENT}
          onPress={() => {}}
          style={styles.plainContainer}
        />
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  plainContainer: {
    paddingVertical: 18,
    borderRadius: 4,
    backgroundColor: colors.arsenic.color3,
  },
  buttonContainer: {
    marginTop: hp(4),
    justifyContent: 'space-between',
    height: hp(17),
    marginBottom: hp(1),
  },
});
