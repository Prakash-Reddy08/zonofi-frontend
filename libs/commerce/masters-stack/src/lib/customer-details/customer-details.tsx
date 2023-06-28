/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import React, { useContext } from 'react';
import { Button, colors, ThemeContext, titleTruncate } from '@zonofi/shared';
import { CustomerDetailsData } from '@zonofi/seller-rtk-store';

import DetailsItem from '../details-item/details-item';
import ProductDetailsSection from '../product-details-section/product-details-section';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SVGS } from '@zonofi/commerce-design-system';
export interface CustomerDetailsProps {
  customerDetails: CustomerDetailsData;
  enableIcon?: boolean;
}

export const CustomerDetails: React.FC<CustomerDetailsProps> = ({
  customerDetails,
  enableIcon,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data = [
    {
      heading: 'Customer Details',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Customer Code'}
                value={customerDetails?.customerCode}
              />
            </View>
            <DetailsItem
              heading={'Phone Number'}
              value={customerDetails?.phoneNumber}
            />
          </View>
          <DetailsItem heading={'Email Id'} value={customerDetails?.emailId} />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Address Details',
      value: (
        <View>
          <DetailsItem heading={'Address'} value={customerDetails?.address} />
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Pincode'}
                value={customerDetails?.pincode}
              />
            </View>
            <DetailsItem heading={'City'} value={customerDetails?.cityName} />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem heading={'State'} value={customerDetails?.state} />
            </View>
            <DetailsItem
              heading={'Telephone Number'}
              value={customerDetails?.phoneNumber}
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Other Details',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'GST Number'}
                value={customerDetails?.gstNumber}
              />
            </View>
            <DetailsItem
              heading={'CST Number'}
              value={customerDetails?.cstNumber}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'DL Number'}
                value={customerDetails?.dlNumber}
              />
            </View>
            <DetailsItem
              heading={'DL Expiry Date'}
              value={customerDetails?.dlExpiryDate}
            />
          </View>
          <DetailsItem heading={'Group'} value={customerDetails?.group} />
        </View>
      ),
      divider: true,
    },
  ];
  return (
    <>
      <ScrollView style={styles.container}>
        {data.map((item) => (
          <ProductDetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))}
      </ScrollView>
      {/* {!enableIcon && (
        <View style={styles.button}>
          <Button
            variant={'gradient'}
            text={'Add to Cart'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              { fontFamily: theme.fontConfig.semiBold.fontFamily },
            ]}
          />
        </View>
      )} */}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '85vh',
    paddingTop: '20px',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: {
    width: '50%',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '2%',
    paddingTop: '1%',
    paddingBottom: '2%',
  },
});
export default CustomerDetails;
