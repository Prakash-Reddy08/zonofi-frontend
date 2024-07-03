import { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { AnimatedTextInput, InputField } from '../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { CustomEditButton } from '../auth-stack';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface FirmDetails {
  companyName: string | null;
  spaceName: string | null;
  companyEmail: string | null;
  customerCode?: string;
  companyPhone1?: string;
  companyPhone2?: string;
}

interface FirmLicense {
  gstin: string | null;
  dlNumber: string;
  dlExpiry: string;
  cstnumber?: string;
}

export const CustomerFirmDetailsView = () => {
  const inputRef = useRef<AnimatedTextInputRef>();
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);

  const [firmDetailsState, setFirmdetails] = useState<FirmDetails>();
  const [firmLicenseState, setFirmLicense] = useState<FirmLicense>();

  const [editfirmDetails, setEditfirmDetails] = useState(false);
  const [editfirmLicense, setEditfirmLicense] = useState(false);

  const [fieldError, setFieldError] = useState({
    companyName: { isShow: false, msg: '' },
    customerCode: { isShow: false, msg: '' },
    companyEmail: { isShow: false, msg: '' },
    companyPhone1: { isShow: false, msg: '' },
  });

  const setErrorMessage = (key: string, msg: string) => {
    setFieldError({
      ...fieldError,
      [key]: { msg: msg, isShow: true },
    });
    return false;
  };

  useEffect(() => {
    const firmData = {
      companyName: getSellerCustomer?.name || 'N.A',
      spaceName: getSellerCustomer?.name || 'N.A',
      companyEmail: getSellerCustomer?.email || 'N.A',
      customerCode: getSellerCustomer?.distributorCode || 'N.A',
      companyPhone1: getSellerCustomer?.invite?.phone
        ? `+91 ${getSellerCustomer.invite.phone.slice(3)}`
        : 'N.A',
      companyPhone2: getSellerCustomer?.invite?.phone2
        ? `+91 ${getSellerCustomer.invite.phone2.slice(3)}`
        : 'N.A',
    };
    setFirmdetails(firmData);

    const firmOtherDetails = {
      gstin: getSellerCustomer?.gstin || 'N.A',
      cstnumber: getSellerCustomer?.CSTNumber || 'N.A',
      dlNumber: getSellerCustomer?.dlNumber || 'N.A',
      dlExpiry: getSellerCustomer?.dlExpiry
        ? moment(getSellerCustomer.dlExpiry).format('DD/MM/YYYY')
        : 'N.A',
    };
    setFirmLicense(firmOtherDetails);
  }, [getSellerCustomer]);

  const firmDetails = [
    {
      icon: <SVGS.FirmName />,
      label: Strings.FIRM_NAME,
      value: firmDetailsState?.companyName,
      field: Strings.COMPANY_NAME,
    },
    {
      icon: <SVGS.FormCode />,
      label: Strings.CUSTOMER_CODE,
      value: firmDetailsState?.customerCode,
      field: Strings.CUSTOMER_CODE,
    },
    {
      icon: <SVGS.FirmMail />,
      label: Strings.EMAIL_ID,
      value: firmDetailsState?.companyEmail,
      field: Strings.COMPANY_EMAIL,
    },
    {
      icon: <SVGS.FirmCall />,
      label: Strings.PHONE_NUMBER,
      value: firmDetailsState?.companyPhone1,
      field: Strings.COMPANY_PHONE,
    },
    {
      label: `${Strings.PHONE_NUMBER} 2`,
      value: firmDetailsState?.companyPhone2,
      field: `${Strings.COMPANY_PHONE} 2`,
    },
  ];

  const firmLicenseDetails = [
    {
      icon: <SVGS.FirmGST />,
      label: Strings.GST_NO,
      value: firmLicenseState?.gstin,
      field: Strings.GST_NO,
    },
    {
      icon: <SVGS.FirmCST />,
      label: Strings.CST_NUMBER,
      value: firmLicenseState?.cstnumber,
      field: Strings.PIN_CODE,
    },
    {
      icon: <SVGS.FirmDL />,
      label: Strings.DL_NUMBER,
      value: firmLicenseState?.dlNumber,
      field: Strings.DL_NUMBER,
    },
    {
      label: Strings.DL_EXPIRY,
      value: firmLicenseState?.dlExpiry,
      field: Strings.DL_EXPIRY,
    },
  ];

  const onSaveDetails = () => {};

  return (
    <View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        <Text
          style={[
            { color: colors['lightTheme'].charcoal },
            globalStyles.ttHovesDemiBold10,
            globalStyles.mH16,
            globalStyles.mT20,
            globalStyles.mB12,
          ]}
        >
          {Strings.FIRM_DETAILS.toUpperCase()}
        </Text>

        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {firmDetails.map((option, index) =>
            editfirmDetails ? (
              <>
                <View style={[globalStyles.p20, globalStyles.pB10]}>
                  <AnimatedTextInput
                    ref={inputRef}
                    editable={true}
                    value={option.value}
                    label={` ${option.label} `}
                    onChangeText={(text) => {
                      setFirmdetails({
                        ...firmDetailsState,
                        [option.field]: text,
                      });
                      setErrorMessage(option?.field, '');
                    }}
                    maxLength={undefined}
                    containerStyle={[globalStyles.width100]}
                    keyboardType={InputKeyboardType.EMAIL}
                  />
                </View>
                {fieldError[option.field]?.isShow &&
                  fieldError[option.field]?.msg && (
                    <View style={[globalStyles.pH20]}>
                      <Text
                        style={[
                          { color: colors['lightTheme'].danger },
                          globalStyles.ttHovesMedium14,
                        ]}
                      >
                        {fieldError[option.field]?.msg}
                      </Text>
                    </View>
                  )}
              </>
            ) : (
              <InputField
                key={index}
                icon={option.icon}
                label={option.label}
                value={option.value}
                nextHasIcon={firmDetails[index + 1]?.icon != null}
                isLastItem={index === firmDetails.length - 1}
                isCustomer={true}
              />
            )
          )}
          <CustomEditButton
            text={
              editfirmDetails
                ? `${Strings.SAVE} ${Strings.EDIT_FDETAILS}`
                : `${Strings.EDIT} ${Strings.EDIT_FDETAILS}`
            }
            onEditPress={() => {
              setEditfirmDetails(true);
            }}
            edit={editfirmDetails}
            onSavePress={onSaveDetails}
            loader={false}
          />
        </View>

        <Text
          style={[
            { color: colors['lightTheme'].charcoal },
            globalStyles.ttHovesDemiBold10,
            globalStyles.mH16,
            globalStyles.mT20,
            globalStyles.mB12,
          ]}
        >
          {Strings.LICENCSE_DETAILS.toUpperCase()}
        </Text>

        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {firmLicenseDetails.map((option, index) =>
            editfirmLicense ? (
              <>
                <View style={[globalStyles.p20]}>
                  <AnimatedTextInput
                    ref={inputRef}
                    editable={true}
                    value={option.value}
                    label={` ${option.label} `}
                    onChangeText={(text) => {
                      setFirmLicense({
                        ...firmLicenseState,
                        [option.field]: text,
                      });
                      setErrorMessage(option?.field, '');
                    }}
                    maxLength={undefined}
                    containerStyle={[globalStyles.width100]}
                    keyboardType={InputKeyboardType.EMAIL}
                  />
                </View>
                {fieldError[option.field]?.isShow &&
                  fieldError[option.field]?.msg && (
                    <View style={[globalStyles.pH20]}>
                      <Text
                        style={[
                          { color: colors['lightTheme'].danger },
                          globalStyles.ttHovesMedium14,
                        ]}
                      >
                        {fieldError[option.field]?.msg}
                      </Text>
                    </View>
                  )}
              </>
            ) : (
              <InputField
                key={index}
                icon={option.icon}
                label={option.label}
                value={option.value}
                nextHasIcon={firmLicenseDetails[index + 1]?.icon != null}
                isLastItem={index === firmLicenseDetails.length - 1}
              />
            )
          )}
          <CustomEditButton
            text={
              editfirmLicense
                ? `${Strings.SAVE} ${Strings.EDIT_FOTHER}`
                : `${Strings.EDIT} ${Strings.EDIT_FOTHER}`
            }
            onEditPress={() => {
              setEditfirmLicense(true);
            }}
            edit={editfirmLicense}
            onSavePress={onSaveDetails}
            loader={false}
          />
        </View>
      </ScrollView>
    </View>
  );
};
