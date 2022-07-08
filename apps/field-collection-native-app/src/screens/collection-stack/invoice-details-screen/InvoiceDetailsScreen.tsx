import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CollectionStackNavProps } from '../../../navigation';
import {
  colors,
  Button,
  IconInfoCard,
  GradientView,
} from '@zonofi/field-collection-design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import BottomSheet from '@gorhom/bottom-sheet';
import { fontConfig } from '@zonofi/design-system';
import {
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { UnpaidInvoiceCardList } from '@zonofi/field-collection-collection-stack';
import { getSelectedCustomerInfo } from '@zonofi/store';
import _ from 'lodash';

export const InvoiceDetailsScreen: React.FC<
  CollectionStackNavProps<'InvoiceDetailsScreen'>
> = ({ route, navigation }) => {
  const snapPoints = React.useMemo(() => ['16%', '25%'], []);
  const customerInfo = useAppSelector(getSelectedCustomerInfo);
  const navigateToPaymentScreen = (id: string) => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.QR_PAYMENT_SCREEN,
      params: { paymentRequestId: id },
    });
  };

  const navigateToPaymentInputScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_INPUT_SCREEN,
    });
  };

  return (
    <GradientView>
      <View style={styles.infoCardContainer}>
        <IconInfoCard
          header={Strings.AMOUNT_RUPPES.replace(
            'X',
            customerInfo
              ? customerInfo.outStandingBalance.toLocaleString()
              : '0'
          )}
          subheader={Strings.TOTAL_OUTSTANDING}
          iconName="document-text-outline"
          iconType="ionicon"
          containerStyle={[styles.infoCard, styles.marginR10]}
        />
        <IconInfoCard
          header={Strings.AMOUNT_RUPPES.replace(
            'X',
            customerInfo ? customerInfo.overdueAmount.toLocaleString() : '0'
          )}
          headerColor={colors.frenchRaspberry.color}
          subheader={Strings.OVER_DUE}
          iconName="document-text-outline"
          iconType="ionicon"
          containerStyle={styles.infoCard}
        />
      </View>
      {customerInfo?.lastPayment?.paymentDate && (
        <View style={styles.pastInvoiceContainer}>
          <Text style={styles.lastPaidInvoice}>
            {Strings.LAST_PAID_INVOICE.replace(
              'X',
              moment(customerInfo?.lastPayment?.paymentDate).format('Do MMM')
            )
              .replace(
                'Y',
                customerInfo?.lastPayment?.amountPaid.toLocaleString()
              )
              .replace('Z', customerInfo?.dueInvoice?.referenceInvoiceNumber)}
          </Text>
          <TouchableOpacity style={styles.viewContainer}>
            <Text style={styles.view}>{Strings.VIEW}</Text>
          </TouchableOpacity>
        </View>
      )}
      <UnpaidInvoiceCardList
        customerInfo={customerInfo}
        navigate={navigateToPaymentScreen}
      />
      <BottomSheet
        snapPoints={snapPoints}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        index={0}
      >
        <View style={styles.bottomSheetContainer}>
          <Button
            text={Strings.COLLECT_PAYMENT}
            variant="gradient"
            onPress={navigateToPaymentInputScreen}
          />
          <Button text={Strings.RECORD_CHECKIN} variant="plain" />
        </View>
      </BottomSheet>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', padding: wp(3) },
  bottomSheetContainer: {
    backgroundColor: colors.darkTintedGrey.color,
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'space-evenly',
    paddingHorizontal: wp(3),
  },
  bottomSheetBackground: {
    backgroundColor: colors.darkTintedGrey.color,
    borderRadius: 0,
  },
  infoCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lastPaidInvoice: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    flexShrink: 1,
  },
  viewContainer: {
    backgroundColor: colors.arsenic.color,
    paddingHorizontal: wp(8),
    paddingVertical: hp(1.2),
    borderRadius: 6,
  },
  view: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  pastInvoiceContainer: {
    flexDirection: 'row',
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderRadius: 10,
    marginTop: hp(1.5),
  },
  infoCard: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    borderRadius: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  marginR10: { marginRight: wp(2) },
  handleIndicator: { backgroundColor: colors.white.color },
});
