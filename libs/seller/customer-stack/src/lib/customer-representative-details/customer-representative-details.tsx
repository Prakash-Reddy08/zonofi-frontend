import {
  colors,
  FloatingLabelInput,
  fontConfig,
  Strings,
} from '@zonofi/shared';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CustomerRepresentativeDetailsProps {}

export const CustomerRepresentativeDetails: React.FC<
  CustomerRepresentativeDetailsProps
> = () => {
  return (
    <View>
      <View style={styles.detailsContainer}>
        <Text style={styles.count}>2</Text>
        <Text style={styles.companyText}>{Strings.BUSINESS_TEXT}</Text>
      </View>
      <FloatingLabelInput
        mode="flat"
        label={Strings.REPRESENTATIVE_NAME}
        prefixText={Strings.MOBILE_PREFIX}
        outlineColor={colors.white.color}
        initialValue={''}
        validationRules={[]}
        labelStyle={styles.label}
        cursorHidden={false}
      />
      <FloatingLabelInput
        label={Strings.REPRESENTATIVE_MOBILE_NUMBER}
        initialValue={''}
        validationRules={[]}
        labelStyle={styles.label}
        cursorHidden={false}
      />
      <FloatingLabelInput
        label={Strings.REPRESENTATIVE_EMAIL_ADDERESS}
        initialValue={''}
        validationRules={[]}
        labelStyle={styles.label}
        cursorHidden={false}
      />
    </View>
  );
};

export default CustomerRepresentativeDetails;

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
