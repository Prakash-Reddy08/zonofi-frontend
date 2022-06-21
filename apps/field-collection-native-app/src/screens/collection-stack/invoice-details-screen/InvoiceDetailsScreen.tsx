import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CollectionStackNavProps } from '../../../navigation';
import LinearGradient from 'react-native-linear-gradient';
import {
  colors,
  Button,
  IconInfoCard,
} from '@zonofi/field-collection-design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import BottomSheet from '@gorhom/bottom-sheet';
import { fontConfig } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import { InvoiceDetailsCard } from '@zonofi/field-collection-collection-stack';

export const InvoiceDetailsScreen: React.FC<
  CollectionStackNavProps<'InvoiceDetailsScreen'>
> = ({ route, navigation }) => {
  const snapPoints = React.useMemo(() => ['16%', '25%'], []);

  return (
    <LinearGradient
      colors={Object.values(colors.backgroundLinearGradient)}
      style={styles.container}
    >
      <View style={styles.infoCardContainer}>
        <IconInfoCard
          header={'₹12,400'}
          subheader={Strings.TOTAL_OUTSTANDING}
          iconName="document-text-outline"
          iconType="ionicon"
          containerStyle={[styles.infoCard, styles.marginR10]}
        />
        <IconInfoCard
          header={'₹3,200'}
          headerColor={colors.frenchRaspberry.color}
          subheader={Strings.OVER_DUE}
          iconName="document-text-outline"
          iconType="ionicon"
          containerStyle={styles.infoCard}
        />
      </View>
      <View style={styles.pastInvoiceContainer}>
        <Text style={styles.lastPaidInvoice}>
          {Strings.LAST_PAID_INVOICE.replace('X', moment().format('Do MMM'))
            .replace('Y', '4000')
            .replace('Z', '112225567')}
        </Text>
        <TouchableOpacity style={styles.viewContainer}>
          <Text style={styles.view}>{Strings.VIEW}</Text>
        </TouchableOpacity>
      </View>
      <InvoiceDetailsCard
        dueDays={5}
        invoiceAmount={'4,000'}
        invoiceDate={moment().format('Do MMM YY')}
        invoiceNumber={'112225567'}
        type="now"
      />
      <InvoiceDetailsCard
        dueDays={5}
        invoiceAmount={'4,000'}
        invoiceDate={moment().format('Do MMM YY')}
        invoiceNumber={'112225567'}
        type="next"
      />
      <BottomSheet
        snapPoints={snapPoints}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        index={0}
      >
        <View style={styles.bottomSheetContainer}>
          <Button text={Strings.COLLECT_PAYMENT} variant="gradient" />
          <Button text={Strings.RECORD_CHECKIN} variant="plain" />
        </View>
      </BottomSheet>
    </LinearGradient>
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
