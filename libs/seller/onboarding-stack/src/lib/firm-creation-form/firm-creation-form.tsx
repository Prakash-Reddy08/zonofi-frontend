import { getCustomerInvite, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  fontConfig,
  InputField,
  Strings,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface FirmCreationFormProps {
  navigate: () => void;
  editable?: boolean;
  setEditable?: (state: boolean) => void;
}

export const FirmCreationForm: React.FC<FirmCreationFormProps> = ({
  navigate,
  editable = false,
  setEditable,
}) => {
  const inviteData = useAppSelector(getCustomerInvite);
  const firmDetails = inviteData?.inviteDetails;

  const onSubmit = () => {
    setEditable && setEditable(false);
    navigate();
  };
  return (
    <View>
      <View style={styles.rowCenter}>
        <Text style={styles.boldText}>Firm Details</Text>
        {!editable && (
          <Button
            variant="gradient"
            text="EDIT"
            gradientColors={Object.values(colors.darkBlueLinearGradient)}
            onPress={() => setEditable && setEditable(true)}
            style={styles.editButton}
            textStyle={styles.buttonText}
          />
        )}
      </View>
      <View style={styles.row}>
        <View style={styles.leftHalf}>
          <InputField
            label={editable ? `${Strings.FIRM_NAME}*` : Strings.FIRM_NAME}
            validationRules={[]}
            editable={editable}
            initialValue={firmDetails?.companyName}
          />
          <InputField
            label={Strings.GST_NUMBER}
            validationRules={[]}
            editable={editable}
            initialValue={firmDetails?.gstin}
            disabled={true}
          />
        </View>
        <View style={styles.rightHalf}>
          <InputField
            label={Strings.EMAIL_ID}
            validationRules={[]}
            editable={editable}
            initialValue={inviteData?.buyer.email}
            disabled={true}
          />
        </View>
      </View>
      <Text style={styles.boldText16}>{Strings.FIRM_ADDRESS}</Text>
      <View style={styles.row}>
        <View style={styles.leftHalf}>
          <InputField
            label={editable ? `${Strings.ADDRESS}*` : Strings.ADDRESS}
            validationRules={[]}
            editable={editable}
            initialValue={firmDetails?.physicalAddress.Address1}
          />
          <View style={styles.row}>
            <View style={styles.leftHalf}>
              <InputField
                label={editable ? `${Strings.STATE}*` : Strings.STATE}
                validationRules={[]}
                editable={editable}
                initialValue={''}
              />
            </View>
            <View style={styles.rightHalf}>
              <InputField
                label={editable ? `${Strings.COUNTRY}*` : Strings.COUNTRY}
                validationRules={[]}
                editable={editable}
                initialValue="India"
              />
            </View>
          </View>
        </View>
        <View style={[styles.row, styles.rightHalf]}>
          <View style={styles.leftHalf}>
            <InputField
              label={editable ? `${Strings.CITY}*` : Strings.CITY}
              validationRules={[]}
              editable={editable}
              initialValue={firmDetails?.postalCode}
            />
          </View>
          <View style={styles.rightHalf}>
            <InputField
              label={editable ? `${Strings.CITY}*` : Strings.CITY}
              validationRules={[]}
              editable={editable}
              initialValue={firmDetails?.cityName}
            />
          </View>
        </View>
      </View>
      <Text style={styles.boldText16}>{Strings.LICENSE_DETAILS}</Text>
      <View style={[styles.row, styles.leftHalf]}>
        <View style={styles.leftHalf}>
          <InputField
            label={Strings.DL_NUMBER}
            validationRules={[]}
            editable={false}
            initialValue={firmDetails?.dlNumber}
          />
        </View>
        <View style={styles.rightHalf}>
          <InputField
            label={Strings.EXPIRY_DATE}
            validationRules={[]}
            editable={false}
            initialValue={moment(firmDetails?.dlExpiry).format('DD/MM/YY')}
          />
        </View>
      </View>
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text={editable ? 'Save & Continue' : 'Continue'}
        outerStyle={styles.button}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  boldText: {
    ...fontConfig.default.segoeBold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.eerieBlack.teritiary,
  },
  boldText16: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.eerieBlack.teritiary,
  },
  editButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginHorizontal: 5,
    borderRadius: 4,
  },
  editText: {
    color: colors.manatee.color,
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeBold,
  },
  row: {
    flexDirection: 'row',
  },
  leftHalf: { width: '50%', paddingRight: 5 },
  rightHalf: { width: '50%', paddingLeft: 5 },
  button: {
    paddingVertical: hp(2),
    marginHorizontal: wp(20),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 12,
    letterSpacing: 1.2,
    lineHeight: 20,
    color: colors.white.color,
  },
});

export default FirmCreationForm;
