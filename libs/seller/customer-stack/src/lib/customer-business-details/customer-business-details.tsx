import {
  colors,
  FloatingLabelInput,
  fontConfig,
  Strings,
} from '@zonofi/shared';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CustomerBusinessDetailsProps {}

export const CustomerBusinessDetails: React.FC<
  CustomerBusinessDetailsProps
> = () => {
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
          label={Strings.BUSINESS_PAN}
          initialValue={''}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
        />
        <FloatingLabelInput
          label={Strings.DISTRIBUTOR_CODE}
          initialValue={''}
          validationRules={[]}
          labelStyle={styles.label}
          cursorHidden={false}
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
