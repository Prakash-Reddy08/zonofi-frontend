import { ScrollView, View, StyleSheet } from 'react-native';
import React from 'react';
import ProductDetailsSection from '../product-details-section/product-details-section';
import ProductDetailsItem from '../product-details-item/product-details-item';
import { CfaUpdateRequest } from '@zonofi/seller-rtk-store';
/* eslint-disable-next-line */
export interface CfaDetailsProps {
  locationId: string;
  details: CfaUpdateRequest;
}

export const CfaDetails: React.FC<CfaDetailsProps> = ({
  locationId,
  details,
}) => {
  const data = [
    {
      heading: 'CFA Details',
      value: (
        <View>
          <ProductDetailsItem
            heading={'Location Name'}
            value={details?.supplierName}
          />
          <ProductDetailsItem
            heading={'Cfa Code'}
            value={details?.fulfillmentLocationCode}
          />
          <ProductDetailsItem heading={'Phone Number'} value={details?.phone} />
          <ProductDetailsItem heading={'Email'} value={'-'} />

          <ProductDetailsItem
            heading={'Address'}
            value={details?.fulfillmentAddress}
          />
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'Pin Code'}
                value={details?.postalCode}
              />
            </View>
            <ProductDetailsItem heading={'City'} value={details?.city?.name} />
          </View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <ProductDetailsItem
                heading={'State'}
                value={details?.state?.name}
              />
            </View>
            <ProductDetailsItem heading={'Country'} value={details?.country} />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Divisions & Customers',
      value: (
        <View style={styles.row}>
          <View style={{ width: '50%' }}>
            <ProductDetailsItem
              heading={'No. Of Divisions'}
              value={details?.numberOfDivisions?.toString()}
            />
          </View>
          <ProductDetailsItem
            heading={'No. Of Customers'}
            value={details?.numberOfCustomers?.toString()}
          />
        </View>
      ),
      divider: false,
    },
  ];
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ height: '80vh' }}
    >
      {data.map((item) => (
        <ProductDetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 25,
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
});

export default CfaDetails;
