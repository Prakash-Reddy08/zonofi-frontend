import {
  WorkspacePostRequest,
  getCustomerInvite,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  fontConfig,
  InputField,
  Strings,
  ThemeContext,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface FirmCreationFormProps {
  editable?: boolean;
  setEditable?: (state: boolean) => void;
  firmData: WorkspacePostRequest;
  setFirmData: (data: WorkspacePostRequest) => void;
  onSubmit: () => void;
}

export const FirmCreationForm: React.FC<FirmCreationFormProps> = ({
  editable = false,
  setEditable,
  firmData,
  setFirmData,
  onSubmit,
}) => {
  const theme = useContext(ThemeContext).theme;
  const inviteData = useAppSelector(getCustomerInvite);
  const firmDetails = inviteData?.inviteDetails;
  const [valid, setValid] = useState(true);

  return (
    <View>
      <View style={styles.rowCenter}>
        <Text style={styles.boldText}>Firm Details</Text>
        {!editable && (
          <Button
            variant="gradient"
            text="EDIT"
            gradientColors={Object.values(theme.gradientButton)}
            onPress={() => setEditable && setEditable(true)}
            style={styles.editButton}
            textStyle={styles.editbuttonText}
          />
        )}
      </View>
      <View style={styles.row}>
        <View style={styles.leftHalf}>
          <InputField
            label={editable ? `${Strings.FIRM_NAME}*` : Strings.FIRM_NAME}
            editable={editable}
            disabled={true}
            initialValue={firmData.companyName}
            validationRules={[valueRequired]}
            onValidate={(isValid, text) => {
              setValid(valid && isValid);
              if (isValid) {
                setFirmData({ ...firmData, companyName: text });
              }
            }}
          />
          <InputField
            label={Strings.GST_NUMBER}
            editable={editable}
            initialValue={inviteData?.inviteDetails?.gstin}
            disabled={true}
          />
        </View>
        <View style={styles.rightHalf}>
          <InputField
            label={Strings.EMAIL_ID}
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
            editable={editable}
            initialValue={firmData.address?.formatted}
            validationRules={[valueRequired]}
            onValidate={(isValid, text) => {
              setValid(valid && isValid);
              if (isValid) {
                setFirmData({
                  ...firmData,
                  address: { ...firmData.address, formatted: text },
                });
              }
            }}
          />
          <View style={styles.row}>
            <View style={styles.leftHalf}>
              <InputField
                label={editable ? `${Strings.STATE}*` : Strings.STATE}
                editable={editable}
                initialValue={firmData.address?.state}
                validationRules={[valueRequired]}
                onValidate={(isValid, text) => {
                  setValid(valid && isValid);
                  if (isValid) {
                    setFirmData({
                      ...firmData,
                      address: { ...firmData.address, state: text },
                    });
                  }
                }}
              />
            </View>
            <View style={styles.rightHalf}>
              <InputField
                label={editable ? `${Strings.COUNTRY}*` : Strings.COUNTRY}
                editable={editable}
                initialValue={firmData.address?.country}
                validationRules={[valueRequired]}
                onValidate={(isValid, text) => {
                  setValid(valid && isValid);
                  if (isValid) {
                    setFirmData({
                      ...firmData,
                      address: { ...firmData.address, country: text },
                    });
                  }
                }}
              />
            </View>
          </View>
        </View>
        <View style={[styles.row, styles.rightHalf]}>
          <View style={styles.leftHalf}>
            <InputField
              label={editable ? `${Strings.PINCODE}*` : Strings.PINCODE}
              editable={editable}
              initialValue={firmData.address?.postcode}
              validationRules={[valueRequired]}
              onValidate={(isValid, text) => {
                setValid(valid && isValid);
                if (isValid) {
                  setFirmData({
                    ...firmData,
                    address: { ...firmData.address, postcode: text },
                  });
                }
              }}
            />
          </View>
          <View style={styles.rightHalf}>
            <InputField
              label={editable ? `${Strings.CITY}*` : Strings.CITY}
              editable={editable}
              initialValue={firmData.address?.city}
              validationRules={[valueRequired]}
              onValidate={(isValid, text) => {
                setValid(valid && isValid);
                if (isValid) {
                  setFirmData({
                    ...firmData,
                    address: { ...firmData.address, city: text },
                  });
                }
              }}
            />
          </View>
        </View>
      </View>
      <Text style={styles.boldText16}>{Strings.LICENSE_DETAILS}</Text>
      <View style={[styles.row, styles.leftHalf]}>
        <View style={styles.leftHalf}>
          <InputField
            label={Strings.DL_NUMBER}
            editable={false}
            initialValue={firmDetails?.dlNumber}
          />
        </View>
        <View style={styles.rightHalf}>
          <InputField
            label={Strings.EXPIRY_DATE}
            editable={false}
            initialValue={
              !_.isEmpty(firmDetails?.dlExpiry)
                ? moment(firmDetails?.dlExpiry).format('DD/MM/YY')
                : ''
            }
          />
        </View>
      </View>
      <Button
        variant={
          (
            !editable
              ? 'gradient'
              : firmData.companyName?.length > 2 &&
                !_.isUndefined(firmData.address?.state) &&
                firmData.address?.state?.length > 1 &&
                !_.isUndefined(firmData.address?.country) &&
                firmData.address?.country?.length > 1 &&
                !_.isUndefined(firmData.address?.postcode) &&
                firmData.address?.postcode?.length > 5 &&
                !_.isUndefined(firmData.address?.city) &&
                firmData.address?.city?.length > 1
          )
            ? 'gradient'
            : 'plain'
        }
        disabled={
          !editable
            ? false
            : !(firmData.companyName?.length > 2 &&
              !_.isUndefined(firmData.address?.state) &&
              firmData.address?.state?.length > 1 &&
              !_.isUndefined(firmData.address?.country) &&
              firmData.address?.country?.length > 1 &&
              !_.isUndefined(firmData.address?.postcode) &&
              firmData.address?.postcode?.length > 5 &&
              !_.isUndefined(firmData.address?.city) &&
              firmData.address?.city?.length > 1)
        }
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text={editable ? 'Save & Continue' : 'Continue'}
        outerStyle={styles.button}
        onPress={onSubmit}
        textStyle={styles.buttonText}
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
    marginHorizontal: wp(25),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  editbuttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 12,
    letterSpacing: 1.2,
    lineHeight: 20,
    color: colors.white.color,
  },
});

export default FirmCreationForm;
