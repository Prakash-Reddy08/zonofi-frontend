import React from 'react';
import { View } from 'react-native';
import LocationDetailItem from '../location-detail-item/location-detail-item';

/* eslint-disable-next-line */
export interface LocationDetailsProps {}

const MOCK_DATA = [
  { heading: 'BANK NAME', value: 'HYD_JHAR0001' },
  { heading: 'Address', value: 'REDDY, NEAR MALAKPET, DSNR...' },
  { heading: 'Pan', value: 'GIMPS7486A' },
  { heading: 'GSTNumber', value: '12356897211256' },
  { heading: 'Supplier Name', value: 'MALAKPET' },
  { heading: 'Postal Code', value: '500060' },
  { heading: 'State', value: 'TELANGANA' },
  { heading: 'Country', value: 'INDIA' },
];

export const LocationDetails: React.FC<LocationDetailsProps> = () => {
  return (
    <View style={{ paddingVertical: '1%', paddingHorizontal: '2%' }}>
      {MOCK_DATA.map((item) => (
        <LocationDetailItem heading={item.heading} value={item.value} />
      ))}
    </View>
  );
};

export default LocationDetails;
