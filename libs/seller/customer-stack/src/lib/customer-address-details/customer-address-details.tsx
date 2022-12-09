/* eslint-disable-next-line */
import { DropDownInput } from '@zonofi/seller-design-system';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  Strings,
} from '@zonofi/shared';
import { StyleSheet, View, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export interface CustomerAddressDetailsProps {}

export const CustomerAddressDetails: React.FC<
  CustomerAddressDetailsProps
> = () => {
  const bankList = [
    { mainText: 'HDFC Bank', id: '1' },
    { mainText: 'Axis Bank', id: '2' },
    { mainText: 'Bank Of India', id: '3' },
    { mainText: 'Bank of Maharashtra', id: '4' },
    { mainText: 'AU Small Finance Bank', id: '5' },
  ];
  return (
    <View>
      <View>
        <View style={styles.detailsContainer}>
          <Text style={styles.count}>4</Text>
          <Text style={styles.companyText}>
            {Strings.CUSTOMER_ADDRESS_DETAILS}
          </Text>
        </View>
        <FloatingLabelInput
          label={Strings.ADDRESS_LINE.replace('X', '1')}
          initialValue={''}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
        />
        <FloatingLabelInput
          label={Strings.ADDRESS_LINE.replace('X', '2')}
          initialValue={''}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
        />
        <DropDownInput label={Strings.COUNTRY} optionList={bankList} />
        <DropDownInput label={Strings.STATE} optionList={bankList} />
        <FloatingLabelInput
          label={Strings.CITY}
          initialValue={''}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
        />
        <FloatingLabelInput
          label={Strings.PIN_CODE}
          initialValue={''}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
        />
      </View>
    </View>
  );
};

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
export default CustomerAddressDetails;
