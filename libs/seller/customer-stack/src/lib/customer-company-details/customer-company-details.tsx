import {
  colors,
  FloatingLabelInput,
  fontConfig,
  valueRequired,
} from '@zonofi/shared';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { Strings } from '@zonofi/shared';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getAddCustomerData,
  updateAddCustomerData,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface CustomerCompanyDetailsProps {}

export const CustomerCompanyDetails: React.FC<
  CustomerCompanyDetailsProps
> = () => {
  const [companyName, setCompanyName] = useState('');
  const dispatch = useDispatch();
  const customerDetails = useAppSelector(getAddCustomerData);

  return (
    <View>
      <View style={styles.detailsContainer}>
        <Text style={styles.count}>1</Text>
        <Text style={styles.companyText}>{Strings.CUSTOMER_COMPANY_TEXT}</Text>
      </View>
      <FloatingLabelInput
        label={Strings.COMPANY_TRADE_TEXT}
        initialValue={companyName}
        validationRules={[valueRequired]}
        labelStyle={styles.label}
        cursorHidden={false}
        onChangeText={(text) => setCompanyName(text)}
        onValidate={(isValid, text) => {
          if (isValid) {
            dispatch(
              updateAddCustomerData({
                ...customerDetails,
                companyName: text,
              })
            );
          }
        }}
      />
    </View>
  );
};

export default CustomerCompanyDetails;

const styles = StyleSheet.create({
  label: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.manatee.color,
  },
  detailsContainer: {
    flexDirection: 'row',
    width: wp(85),
    marginHorizontal: wp(3),
  },
  count: {
    ...fontConfig.default.semiBold,
    fontSize: 72,
    color: colors.zonoWhite.opacity10,
  },
  companyText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.platinum.color,
    marginTop: wp(11),
    // width: wp(65),
  },
});
