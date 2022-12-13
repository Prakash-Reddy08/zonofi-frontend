/* eslint-disable-next-line */
import { DropDownInput } from '@zonofi/seller-design-system';
import {
  getAddCustomerData,
  updateAddCustomerData,
  useGetCountriesListQuery,
  useGetStatesListQuery,
} from '@zonofi/seller-rtk-store';
import {
  addressValidate,
  colors,
  FloatingLabelInput,
  fontConfig,
  nameValidate,
  pincodeValidate,
  Strings,
} from '@zonofi/shared';
import { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@zonofi/seller-utilities';
export interface CustomerAddressDetailsProps {}

export const CustomerAddressDetails: React.FC<
  CustomerAddressDetailsProps
> = () => {
  const getCountries = useGetCountriesListQuery();
  const getStates = useGetStatesListQuery();
  const dispatch = useDispatch();
  const customerDetails = useAppSelector(getAddCustomerData);
  const [data, setData] = useState({
    address1: '',
    address2: '',
    city: '',
    pincode: '',
  });
  const statesList = getStates?.data?.map((item) => {
    return { mainText: item?.name, id: item?.id };
  });
  const countriesList = getCountries?.data?.map((item) => {
    return { mainText: item?.name, id: item?.id };
  });

  const onPress = (value: string) => {
    {
      dispatch(updateAddCustomerData({ ...customerDetails, countryId: value }));
    }
  };

  const onStatePress = (value: string) => {
    {
      dispatch(updateAddCustomerData({ ...customerDetails, stateId: value }));
    }
  };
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
          initialValue={data.address1}
          validationRules={[addressValidate]}
          labelStyle={styles.label}
          cursorHidden={false}
          onChangeText={(value) => {
            setData({ ...data, address1: value });
          }}
          onValidate={(isValid, text) => {
            if (isValid) {
              dispatch(
                updateAddCustomerData({
                  ...customerDetails,
                  physicalAddress: {
                    ...customerDetails.physicalAddress,
                    address1: text,
                  },
                })
              );
            }
          }}
        />
        <FloatingLabelInput
          label={Strings.ADDRESS_LINE.replace('X', '2')}
          initialValue={data.address2}
          validationRules={[addressValidate]}
          labelStyle={styles.label}
          cursorHidden={false}
          onChangeText={(value) => {
            setData({ ...data, address2: value });
          }}
          onValidate={(isValid, text) => {
            if (isValid) {
              dispatch(
                updateAddCustomerData({
                  ...customerDetails,
                  physicalAddress: {
                    ...customerDetails.physicalAddress,
                    address2: text,
                  },
                })
              );
            }
          }}
        />
        <View style={{ marginVertical: wp(1) }}>
          <DropDownInput
            label={Strings.COUNTRY}
            optionList={countriesList ?? []}
            onPress={onPress}
          />
        </View>
        <View style={{ marginVertical: wp(1) }}>
          <DropDownInput
            label={Strings.STATE}
            optionList={statesList ?? []}
            onPress={onStatePress}
          />
        </View>
        <FloatingLabelInput
          label={Strings.CITY}
          initialValue={data.city}
          validationRules={[nameValidate]}
          labelStyle={styles.label}
          cursorHidden={false}
          onChangeText={(value) => {
            setData({ ...data, city: value });
          }}
          onValidate={(isValid, text) => {
            if (isValid) {
              dispatch(
                updateAddCustomerData({
                  ...customerDetails,
                  cityName: text,
                })
              );
            }
          }}
        />
        <FloatingLabelInput
          label={Strings.PIN_CODE}
          initialValue={data.pincode}
          validationRules={[pincodeValidate]}
          labelStyle={styles.label}
          cursorHidden={false}
          onChangeText={(value) => {
            setData({ ...data, pincode: value });
          }}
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
