import {
  getAddCustomerData,
  updateAddCustomerData,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  gstinValidate,
  Strings,
} from '@zonofi/shared';
import { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface CustomerBusinessDetailsProps {}

export const CustomerBusinessDetails: React.FC<
  CustomerBusinessDetailsProps
> = () => {
  const dispatch = useDispatch();
  const customerDetails = useAppSelector(getAddCustomerData);

  const [gstNo, setGstNo] = useState('');
  const [distributorCode, setDistributorCode] = useState('');

  return (
    <View>
      <View>
        <View style={styles.detailsContainer}>
          <Text style={styles.count}>3</Text>
          <Text style={styles.companyText}>
            {Strings.CUSTOMER_BUSINESS_TEXT}
          </Text>
        </View>
        <FloatingLabelInput
          label={Strings.GSTNO}
          initialValue={gstNo}
          validationRules={[gstinValidate]}
          labelStyle={styles.label}
          cursorHidden={false}
          onChangeText={(value) => setGstNo(value)}
          onValidate={(isValid, text) => {
            if (isValid) {
              dispatch(
                updateAddCustomerData({ ...customerDetails, gstin: text })
              );
            }
          }}
        />
        <FloatingLabelInput
          label={Strings.DISTRIBUTOR_CODE}
          initialValue={distributorCode}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
          onChangeText={(value) => setDistributorCode(value)}
          onValidate={(isValid, text) => {
            if (isValid) {
              dispatch(
                updateAddCustomerData({
                  ...customerDetails,
                  distributorCode: text,
                })
              );
            }
          }}
        />
      </View>
    </View>
  );
};

export default CustomerBusinessDetails;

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
    width: wp(65),
  },
});
