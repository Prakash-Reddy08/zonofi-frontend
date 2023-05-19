import {
  getCustomerInvite,
  useAppSelector,
  useCreateWorkspaceMutation,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  fontConfig,
  InputField,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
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
  const [valid, setValid] = useState(true);
  const [data, setData] = useState({
    companyName: firmDetails?.companyName ?? '',
    address:
      !_.isEmpty(firmDetails?.physicalAddress.address1) &&
      !_.isEmpty(firmDetails?.physicalAddress.address2)
        ? `${firmDetails?.physicalAddress.address1}, ${firmDetails?.physicalAddress.address2}`
        : !_.isEmpty(firmDetails?.physicalAddress.address1)
        ? firmDetails?.physicalAddress.address1
        : !_.isEmpty(firmDetails?.physicalAddress.address2)
        ? firmDetails?.physicalAddress.address2
        : '',
    state: '',
    country: 'India',
    postalCode: firmDetails?.postalCode ?? '',
    city: firmDetails?.cityName ?? '',
  });

  const [post, response] = useCreateWorkspaceMutation();
  const onSubmit = () => {
    setEditable && setEditable(false);
    post({
      companyName: data.companyName,
      spaceName: data.companyName,
      companyEmail: inviteData?.buyer.email,
      gstin: firmDetails?.gstin,
      isoCountryCode: 'IN',
      defaultCurrencyCode: 'INR',
      timeZone: 'Asia/Kolkata',
      address: {
        city: data.city,
        country: data.country,
        postcode: data.postalCode,
        state: data.state,
        formatted: data.address,
      },
    });
  };

  const [fetchWorkspace, workspaces] = useLazyGetWorkspaceQuery();

  useEffect(() => {
    if (response.isSuccess && response.data) {
      fetchWorkspace();
    }
  }, [response]);

  useEffect(() => {
    if (workspaces.isSuccess) {
      navigate();
    }
  }, [workspaces]);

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
            editable={editable}
            initialValue={data.companyName}
            validationRules={[valueRequired]}
            onValidate={(isValid, text) => {
              setValid(valid && isValid);
              if (isValid) {
                setData({ ...data, companyName: text });
              }
            }}
          />
          <InputField
            label={Strings.GST_NUMBER}
            editable={editable}
            initialValue={firmDetails?.gstin}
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
            initialValue={data.address}
            validationRules={[valueRequired]}
            onValidate={(isValid, text) => {
              setValid(valid && isValid);
              if (isValid) {
                setData({ ...data, address: text });
              }
            }}
          />
          <View style={styles.row}>
            <View style={styles.leftHalf}>
              <InputField
                label={editable ? `${Strings.STATE}*` : Strings.STATE}
                editable={editable}
                initialValue={data.state}
                validationRules={[valueRequired]}
                onValidate={(isValid, text) => {
                  setValid(valid && isValid);
                  if (isValid) {
                    setData({ ...data, state: text });
                  }
                }}
              />
            </View>
            <View style={styles.rightHalf}>
              <InputField
                label={editable ? `${Strings.COUNTRY}*` : Strings.COUNTRY}
                editable={editable}
                initialValue={data.country}
                validationRules={[valueRequired]}
                onValidate={(isValid, text) => {
                  setValid(valid && isValid);
                  if (isValid) {
                    setData({ ...data, country: text });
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
              initialValue={data.postalCode}
              validationRules={[valueRequired]}
              onValidate={(isValid, text) => {
                setValid(valid && isValid);
                if (isValid) {
                  setData({ ...data, postalCode: text });
                }
              }}
            />
          </View>
          <View style={styles.rightHalf}>
            <InputField
              label={editable ? `${Strings.CITY}*` : Strings.CITY}
              editable={editable}
              initialValue={data.city}
              validationRules={[valueRequired]}
              onValidate={(isValid, text) => {
                setValid(valid && isValid);
                if (isValid) {
                  setData({ ...data, city: text });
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
              firmDetails?.dlExpiry
                ? moment(firmDetails?.dlExpiry).format('DD/MM/YY')
                : ''
            }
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
