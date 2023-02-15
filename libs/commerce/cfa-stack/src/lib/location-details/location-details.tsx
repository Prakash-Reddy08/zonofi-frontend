import {
  FloatingLabelInput,
  gstinValidate,
  nameValidate,
  panNumberValidate,
  pincodeValidate,
  ValidationRule,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { View } from 'react-native';
import LocationDetailItem from '../location-detail-item/location-detail-item';

/* eslint-disable-next-line */
export interface LocationDetailsProps {
  editable: boolean;
  locationId: string;
}

const MOCK_DATA = [
  { heading: 'Bank Name', value: 'HYD_JHAR0001' },
  { heading: 'Address', value: 'REDDY, NEAR MALAKPET, DSNR...' },
  { heading: 'Pan', value: 'GIMPS7486A' },
  { heading: 'GSTNumber', value: '12356897211256' },
  { heading: 'Supplier Name', value: 'MALAKPET' },
  { heading: 'Postal Code', value: '500060' },
  { heading: 'State', value: 'TELANGANA' },
  { heading: 'Country', value: 'INDIA' },
];

export const LocationDetails: React.FC<LocationDetailsProps> = ({
  editable,
  locationId,
}) => {
  const inputValues: {
    label: string;
    validationRules: ValidationRule[];
    initialValue?: string;
  }[] = _.isEmpty(locationId)
    ? [
        { label: 'Bank Name', validationRules: [nameValidate] },
        { label: 'Address', validationRules: [] },
        { label: 'Pan', validationRules: [panNumberValidate] },
        { label: 'GSTNumber', validationRules: [gstinValidate] },
        { label: 'Supplier Name', validationRules: [nameValidate] },
        { label: 'Postal Code', validationRules: [pincodeValidate] },
        { label: 'State', validationRules: [nameValidate] },
        { label: 'Country', validationRules: [nameValidate] },
      ]
    : [
        {
          label: 'Bank Name',
          validationRules: [nameValidate],
          initialValue: 'HYD_JHAR0001',
        },
        {
          label: 'Address',
          validationRules: [],
          initialValue: 'REDDY, NEAR MALAKPET, DSNR...',
        },
        {
          label: 'Pan',
          validationRules: [panNumberValidate],
          initialValue: 'GIMPS7486A',
        },
        {
          label: 'GSTNumber',
          validationRules: [gstinValidate],
          initialValue: '12356897211256',
        },
        {
          label: 'Supplier Name',
          validationRules: [nameValidate],
          initialValue: 'MALAKPET',
        },
        {
          label: 'Postal Code',
          validationRules: [pincodeValidate],
          initialValue: '500060',
        },
        {
          label: 'State',
          validationRules: [nameValidate],
          initialValue: 'TELANGANA',
        },
        {
          label: 'Country',
          validationRules: [nameValidate],
          initialValue: 'INDIA',
        },
      ];

  return !editable ? (
    <View style={{ paddingVertical: '1%' }}>
      {MOCK_DATA.map((item) => (
        <LocationDetailItem heading={item.heading} value={item.value} />
      ))}
    </View>
  ) : (
    <>
      {inputValues.map((x) => (
        <FloatingLabelInput
          label={x.label}
          initialValue={x?.initialValue ?? ''}
          validationRules={x.validationRules}
        />
      ))}
    </>
  );
};

export default LocationDetails;
