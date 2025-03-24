import { ScrollView, View, StyleSheet } from 'react-native';
import React from 'react';
import { DetailsSection } from '@zonofi/commerce-common';
import { CfaUpdateRequest } from '@zonofi/seller-rtk-store';
import { DetailsItem, PriceLists } from '@zonofi/shared';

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
          <DetailsItem
            heading={'Location Name'}
            value={details?.supplierName}
          />
          <DetailsItem
            heading={'Cfa Code'}
            value={details?.fulfillmentLocationCode}
          />
          <DetailsItem heading={'Phone Number'} value={details?.phone} />
          <DetailsItem heading={'Email'} value={details?.email} />

          <DetailsItem
            heading={'Physical Address'}
            value={details?.physicalAddress?.address1}
          />
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <DetailsItem heading={'Pin Code'} value={details?.postalCode} />
            </View>
            <DetailsItem heading={'City'} value={details?.city?.name} />
          </View>
          <View style={styles.row}>
            <View style={{ width: '50%' }}>
              <DetailsItem heading={'State'} value={details?.state?.name} />
            </View>
            <DetailsItem heading={'Country'} value={details?.country} />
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
      heading: 'Divisions & Customers',
      value: (
        <View style={styles.row}>
          <View style={{ width: '50%' }}>
            <DetailsItem
              heading={'No. Of Divisions'}
              value={details?.numberOfDivisions?.toString()}
            />
          </View>
          <DetailsItem
            heading={'No. Of Customers'}
            value={details?.numberOfCustomers?.toString()}
          />
        </View>
      ),
      divider: false,
    },
  ];
  return (
    <ScrollView style={styles.container}>
      {data.map((item) => (
        <DetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '80vh',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
});

export default CfaDetails;
