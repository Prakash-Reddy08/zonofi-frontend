/* eslint-disable-next-line */
import { View, ScrollView } from 'react-native';
import React from 'react';
import { colors, DetailsItem, PriceLists } from '@zonofi/shared';
import { CustomerDetailsData } from '@zonofi/seller-rtk-store';
import { DetailsSection } from '@zonofi/commerce-common';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';

export interface CustomerDetailsProps {
  customerDetails: CustomerDetailsData;
  enableIcon?: boolean;
}

export const CustomerDetails: React.FC<CustomerDetailsProps> = ({
  customerDetails,
  enableIcon,
}) => {
  const data = [
    {
      heading: 'Customer Details',
      value: (
        <View>
          <View style={styles.row}>
            <DetailsItem
              heading={'Customer Name'}
              value={customerDetails?.name}
            />
            <View style={styles.width}>
              <DetailsItem
                heading={'Customer Code'}
                value={customerDetails?.customerCode}
              />
            </View>
          </View>
          <View style={styles.row}>
            <DetailsItem
              heading={'Phone Number'}
              value={`+91 ${customerDetails?.phoneNumber?.substring(3)}`}
            />
            <DetailsItem
              heading={'Phone Number 2'}
              value={`+91 ${customerDetails?.phoneNumber2?.substring(3)}`}
            />
          </View>
          <View style={styles.row}>
            <DetailsItem
              heading={'Email Id'}
              value={customerDetails?.emailId}
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Price List',
      value: (
        <PriceLists
          title="Price Lists"
          items={[
            {
              title: 'Hyderabad Price list',
              subtitle: 'cfa-Price',
              date: '02/10/2025',
              status: 'Active',
            },
            {
              title: 'Hyderabad Price list',
              subtitle: 'cfa-Price',
              date: '02/10/2025',
              status: 'Expired',
            },
          ]}
        />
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
              value={`+91 ${customerDetails?.telephone?.substring(3)}`}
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
              value={
                customerDetails?.dlExpiryDate
                  ? moment(customerDetails?.dlExpiryDate).format('Do MMM, YYYY')
                  : '-'
              }
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem heading={'Group'} value={customerDetails?.group} />
            </View>
            <DetailsItem
              heading={'Credit Days'}
              value={customerDetails?.creditLimitPeriod || '-'}
            />
          </View>
          <View style={styles.row}>
            <DetailsItem
              heading={'Language'}
              value={customerDetails?.language}
            />
          </View>
        </View>
      ),
      divider: true,
    },
  ];
  return (
    <>
      <ScrollView style={styles.container}>
        {data.map((item) => (
          <DetailsSection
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

const styles = EStyleSheet.create({
  container: {
    height: '85vh',
    paddingHorizontal: 10,
    paddingVertical: 20,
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
