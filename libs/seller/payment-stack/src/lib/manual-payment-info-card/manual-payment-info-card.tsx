import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  getCustomerInvoiceItemData,
  getSelectedInvoicesItems,
  updatePaymentDate,
} from '@zonofi/seller-rtk-store';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  getFormattedAmount,
  getFormattedDate,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import { Strings } from '@zonofi/zono-money-helpers';
import Icon from 'react-native-easy-icon';
import { DatePickerModal } from 'react-native-paper-dates';
import { useDispatch } from 'react-redux';
import { widthPercentageToDP } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ManualPaymentInfoCardProps {}

export const ManualPaymentInfoCard: React.FC<
  ManualPaymentInfoCardProps
> = () => {
  const selectedInvoice = useAppSelector(getSelectedInvoicesItems)[0];
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const formattedInvoiceNumber = Strings.INVOICE_NUM.replace(
    'X',
    selectedInvoice.docNumber
  );

  const dispatch = useDispatch();
  const [dateSelection, setDateSelection] = useState(new Date());
  const [openDateRange, setOpenDateRange] = useState(false);

  // Date Range Modal
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ date }) => {
      setOpenDateRange(false);
      setDateSelection(date);
      dispatch(updatePaymentDate(date));
    },
    [setOpenDateRange, setDateSelection]
  );

  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.regularText18}>{customer.companyName}</Text>
        <Divider style={styles.divider} />
        <View>
          <Text style={styles.regularText14}>
            {getFormattedDate(selectedInvoice.invoiceDate, 'short-with-year')}
          </Text>
          <View style={styles.row}>
            <View style={{ width: widthPercentageToDP(55) }}>
              <Text style={styles.boldText20}>{formattedInvoiceNumber}</Text>
            </View>
            <View style={{ width: widthPercentageToDP(30), paddingLeft: 20 }}>
              <Text style={styles.boldText24}>
                {getFormattedAmount(
                  selectedInvoice.invoiceAmount -
                    (selectedInvoice.paidAmount ?? 0)
                )}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => setOpenDateRange(true)}
        style={styles.dateContainer}
      >
        <Text style={styles.boldText14}>
          {getFormattedDate(dateSelection.toString(), 'short-with-year')}
        </Text>
        <Icon
          name="calendar"
          type="font-awesome"
          size={20}
          color={colors.manatee.color}
        />
      </TouchableOpacity>

      <DatePickerModal
        locale="en"
        mode="single"
        visible={openDateRange}
        onDismiss={onDismiss}
        date={dateSelection}
        onConfirm={onConfirm}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.eerieBlack.color,
    borderRadius: 10,
    borderColor: colors.mediumAquamarine.color,
    borderWidth: 1,
    paddingVertical: hvp(16),
    paddingHorizontal: wvp(15),
    marginVertical: hvp(10),
  },
  regularText18: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: hvp(15),
  },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.mediumAquamarine.color,
  },
  row: {
    flexDirection: 'row',
    // justifyContent: 'space-between'
  },
  boldText20: {
    ...fontConfig.default.bold,
    color: colors.mediumAquamarine.color,
    fontSize: 20,
  },
  boldText24: {
    ...fontConfig.default.bold,
    color: colors.mediumAquamarine.color,
    fontSize: 24,
  },
  dateContainer: {
    marginVertical: hvp(10),
    backgroundColor: colors.darkGunmetal.secondary,
    paddingVertical: hvp(12),
    paddingHorizontal: wvp(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  boldText14: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    color: colors.white.color,
  },
});
export default ManualPaymentInfoCard;
