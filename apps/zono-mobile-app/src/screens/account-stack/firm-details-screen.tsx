import {
  ActionsHeader,
  InputField,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import React from 'react';
import moment from 'moment';

export const FirmDetailsScreen: React.FC<
  AccountStackNavProps<'FirmDetailsScreen'>
> = ({ navigation }) => {
  const workSpaceDetails = useAppSelector(getWorkspace);
  const firmAddress = Object.values(
    workSpaceDetails?.businessDetails?.physicalAddress ?? {}
  )
    .filter((value) => value)
    .join(', ');

  const firmDetails = [
    {
      label: Strings.GST_NO,
      value: workSpaceDetails?.businessDetails?.gstin ?? '',
    },
    {
      label: Strings.FIRM_NAME,
      value: workSpaceDetails?.businessDetails?.companyName || '',
    },
    {
      label: Strings.FIRM_SHORT_NAME,
      value: workSpaceDetails?.spaceName || '',
    },
    {
      label: Strings.FIRM_EMAIL_ID,
      value: workSpaceDetails?.businessDetails?.companyEmail ?? '',
    },
    {
      label: Strings.FIRM_ADRESS,
      value: firmAddress,
    },
  ];

  const firmLicenseDetails = [
    {
      label: Strings.DRUG_LICENSE_NO,
      value:
        workSpaceDetails?.principal?.length > 0
          ? workSpaceDetails?.principal[0]?.dlNumber
          : '',
    },
    {
      label: Strings.EXPIRY_DATE,
      value: workSpaceDetails?.principal?.[0]?.dlExpiry
        ? moment(workSpaceDetails?.principal[0]?.dlExpiry).format('DD/MM/YYYY')
        : '',
    },
  ];

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <ActionsHeader
        title={Strings.FIRM_DETAILS}
        goBack={() => navigation.goBack()}
      />
      <ScrollView>
        <Text
          style={[
            { color: colors['lightTheme'].charcoal },
            globalStyles.poppinSemiBold12,
            globalStyles.mH16,
            globalStyles.mV6,
          ]}
        >
          {Strings.FIRM_DETAILS}
        </Text>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {firmDetails.map((option, index) => (
            <InputField key={index} label={option.label} value={option.value} />
          ))}
        </View>
        <Text
          style={[
            { color: colors['lightTheme'].charcoal },
            globalStyles.poppinSemiBold12,
            globalStyles.mH16,
            globalStyles.mB6,
            globalStyles.mT20,
          ]}
        >
          {Strings.FIRM_LICENSE_DETAILS}
        </Text>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.mB10,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {firmLicenseDetails.map((option) => (
            <InputField label={option.label} value={option.value} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
