import { CreateDivision } from '@zonofi/seller-rtk-store';
import {
  colors,
  FloatingLabelInput,
  ThemeContext,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { View, Text, ScrollView } from 'react-native';
import DetailsItem from '../details-item/details-item';
import { ValidationRule } from '@zonofi/common';

/* eslint-disable-next-line */
export interface DivisionDetailsProps {
  editable: boolean;
  divisionId: string;
  details: CreateDivision;
  updateDetails: (val: CreateDivision) => void;
}

export const DivisionDetails: React.FC<DivisionDetailsProps> = ({
  editable,
  divisionId,
  details,
  updateDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data: {
    label: string;
    validationRules: ValidationRule[];
    initialValue: string;
    onChange?: (txt: string) => void;
    editable?: boolean;
  }[] = [
    {
      label: 'Division Name',
      validationRules: [valueRequired],
      initialValue: !_.isEmpty(divisionId) ? details?.name ?? '' : '',
      onChange: (text) => updateDetails({ ...details, name: text }),
      editable: true,
    },
    {
      label: 'Code',
      validationRules: [valueRequired],
      initialValue: !_.isEmpty(divisionId) ? details?.code ?? '' : '',
      onChange: (text) => updateDetails({ ...details, code: text }),
      editable: true,
    },
    // {
    //   label: 'No. Of Customers',
    //   validationRules: [],
    //   initialValue: '',
    // },
    // {
    //   label: 'No. Of Team Members',
    //   validationRules: [],
    //   initialValue: '',
    // },
    // {
    //   label: 'No. Of Products',
    //   validationRules: [],
    //   initialValue: '',
    // },
  ];

  return (
    <View style={{ paddingHorizontal: '2%' }}>
      <Text
        style={{
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 14,
          color: colors.manatee.color,
        }}
      >
        {editable && !_.isEmpty(divisionId) ? 'Division Details' : ''}
      </Text>
      <ScrollView
        scrollEnabled
        // @ts-ignore
        style={{ height: '60vh' }}
      >
        {!editable ? (
          <View style={{ paddingVertical: '1%' }}>
            {data.map((item) =>
              !_.isEmpty(item.initialValue) ? (
                <DetailsItem heading={item.label} value={item.initialValue} />
              ) : (
                <View />
              )
            )}
          </View>
        ) : (
          <>
            {data.map((x) => (
              <FloatingLabelInput
                label={x.label}
                initialValue={x.initialValue}
                validationRules={x.validationRules}
                onChangeText={(text) => x.onChange && x.onChange(text)}
                disabled={!x.editable}
              />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default DivisionDetails;
