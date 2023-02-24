import {
  CfaUpdateRequest,
  useGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import {
  DropDownOptions,
  FloatingLabelInput,
  gstinValidate,
  nameValidate,
  panNumberValidate,
  pincodeValidate,
  SelectDropDown,
  ValidationRule,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { View } from 'react-native';
import LocationDetailItem from '../location-detail-item/location-detail-item';

/* eslint-disable-next-line */
export interface LocationDetailsProps {
  editable: boolean;
  locationId: string;
  details: CfaUpdateRequest;
  updateDetails: (val: CfaUpdateRequest) => void;
}

export const LocationDetails: React.FC<LocationDetailsProps> = ({
  editable,
  locationId,
  details,
  updateDetails,
}) => {
  const states = useGetAllStatesQuery();
  const [statesList, setStateList] = useState<DropDownOptions[]>([]);
  const [selectedState, setSelectedState] = useState(
    !_.isEmpty(locationId) ? details?.stateId ?? '' : ''
  );

  React.useEffect(() => {
    if (states.isSuccess && states.data) {
      setStateList(
        states.data?.map((x) => {
          return { id: x.id, mainText: x.name };
        })
      );
    }
  }, [states]);

  const data: {
    label: string;
    validationRules: ValidationRule[];
    initialValue: string;
    onChange: (txt: string) => void;
  }[] = [
    {
      label: 'Location Code',
      validationRules: [],
      initialValue: !_.isEmpty(locationId)
        ? details?.fulfillmentLocationCode ?? ''
        : '',
      onChange: (text) =>
        updateDetails({ ...details, fulfillmentLocationCode: text }),
    },
    {
      label: 'Address',
      validationRules: [],
      initialValue: !_.isEmpty(locationId)
        ? details?.fulfillmentAddress ?? ''
        : '',
      onChange: (text) =>
        updateDetails({ ...details, fulfillmentAddress: text }),
    },
    {
      label: 'Pan',
      validationRules: [panNumberValidate],
      initialValue: !_.isEmpty(locationId) ? details?.businessPan ?? '' : '',
      onChange: (text) => updateDetails({ ...details, businessPan: text }),
    },
    {
      label: 'GSTNumber',
      validationRules: [gstinValidate],
      initialValue: !_.isEmpty(locationId) ? details?.GSTNumber ?? '' : '',
      onChange: (text) => updateDetails({ ...details, GSTNumber: text }),
    },
    {
      label: 'Supplier Name',
      validationRules: [nameValidate],
      initialValue: !_.isEmpty(locationId) ? details?.supplierName ?? '' : '',
      onChange: (text) => updateDetails({ ...details, supplierName: text }),
    },
    {
      label: 'Postal Code',
      validationRules: [pincodeValidate],
      initialValue: !_.isEmpty(locationId) ? details?.postalCode ?? '' : '',
      onChange: (text) => updateDetails({ ...details, postalCode: text }),
    },
    {
      label: 'State',
      validationRules: [],
      initialValue: selectedState,
      onChange: (text) => updateDetails({ ...details, stateId: text }),
    },
    {
      label: 'Country',
      validationRules: [nameValidate],
      initialValue: !_.isEmpty(locationId) ? details?.country ?? '' : '',
      onChange: (text) => updateDetails({ ...details, country: text }),
    },
  ];

  return !editable ? (
    <View style={{ paddingVertical: '1%' }}>
      {data.map((item) =>
        !_.isEmpty(item.initialValue) ? (
          <LocationDetailItem
            heading={item.label}
            value={
              item.label === 'State'
                ? statesList?.find((x) => x.id === item.initialValue)
                    ?.mainText ?? ''
                : item.initialValue
            }
          />
        ) : (
          <></>
        )
      )}
    </View>
  ) : (
    <>
      {data.map((x) =>
        x.label === 'State' ? (
          <SelectDropDown
            optionList={statesList ?? []}
            title={x.label}
            onSelect={(id) => {
              x.onChange(id);
              setSelectedState(id);
            }}
            initialValue={
              !_.isEmpty(locationId)
                ? statesList?.filter((y) => y.id === x.initialValue)
                : statesList?.filter((y) => y.id === selectedState)
            }
          />
        ) : (
          <FloatingLabelInput
            label={x.label}
            initialValue={x.initialValue}
            validationRules={x.validationRules}
            onValidate={(isValid, text) =>
              isValid ? x.onChange(text) : x.onChange('')
            }
          />
        )
      )}
    </>
  );
};

export default LocationDetails;
