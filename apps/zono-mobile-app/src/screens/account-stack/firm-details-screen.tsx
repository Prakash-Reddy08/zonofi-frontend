import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  ErrorVariants,
  FirmDetailsFieldErrors,
  FirmDetailsStatus,
  InputField,
  InputKeyboardType,
  RowInputFields,
  SVGS,
  Strings,
  Toast,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import {
  PhysicalAddress,
  dispatch,
  getWorkspace,
  hideToast,
  showToast,
  updateSpaceName,
  updateWorkspaceBusinessDetails,
  useAppSelector,
  useUpdateWorkspaceDetailsMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { lowerCase, isEmpty } from 'lodash';
import moment from 'moment';
import CustomEditButton from 'libs/zono-app/src/auth-stack/custom-edit-button';

interface FirmDetails {
  gstin: string | null;
  companyName: string | null;
  spaceName: string | null;
  companyEmail: string | null;
  address: string | null;
  postcode: string | null;
  city: string | null;
  state: string | null;
  country: string;
  dlNumber: string;
  dlExpiry: string;
  formatted?: string;
  physicalAddress?: PhysicalAddress;
  customerCode?: string;
  companyPhone1?: string;
  companyPhone2?: string;
  cstnumber?: string;
}

export const FirmDetailsScreen: React.FC<
  AccountStackNavProps<'FirmDetailsScreen'>
> = ({ navigation }) => {
  const workSpaceDetails = useAppSelector(getWorkspace);
  const inputRef = React.useRef<AnimatedTextInputRef>();

  const [edit, setEdit] = useState(false);
  const [details, setDetails] = useState<FirmDetails>();
  const [updateWorkspaceDetails, updateWorkspaceDetailsResponse] =
    useUpdateWorkspaceDetailsMutation();

  const isValidPostcode = (str: string) => str.match(/^[1-9]{1}[0-9]{5}$/);

  const isValidName = (str: string | any[]) => str.length > 3;

  const [fieldError, setFieldError] = useState({
    address: { isShow: false, msg: '' },
    postcode: { isShow: false, msg: '' },
    city: { isShow: false, msg: '' },
    companyEmail: { isShow: false, msg: '' },
    state: { isShow: false, msg: '' },
    companyName: { isShow: false, msg: '' },
  });

  const pick = (obj, keys) => {
    return keys.reduce((acc, key) => {
      if (obj?.hasOwnProperty(key)) {
        acc[key] = obj[key];
      }
      return acc;
    }, {});
  };

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const setErrorMessage = (key: string, msg: string) => {
    setFieldError({
      ...fieldError,
      [key]: { msg: msg, isShow: true },
    });
    return false;
  };

  const isValidate = (details) => {
    if (isEmpty(details?.companyEmail)) {
      return setErrorMessage(
        Strings.COMPANY_EMAIL,
        FirmDetailsFieldErrors.EMAIL_EMPTY
      );
    } else if (!validateEmail(details?.companyEmail)) {
      return setErrorMessage(
        Strings.COMPANY_EMAIL,
        FirmDetailsFieldErrors.INVALID_EMAIL
      );
    } else if (isEmpty(details?.companyName)) {
      return setErrorMessage(
        Strings.COMPANY_NAME,
        FirmDetailsFieldErrors.NAME_EMPTY
      );
    } else if (!isValidName(details?.companyName)) {
      return setErrorMessage(
        Strings.COMPANY_NAME,
        FirmDetailsFieldErrors.INVALID_NAME
      );
    } else if (isEmpty(details?.address)) {
      return setErrorMessage(
        lowerCase(Strings.ADDRESS),
        FirmDetailsFieldErrors.ADDRESS_EMPTY
      );
    } else if (details?.address?.length <= 3) {
      return setErrorMessage(
        lowerCase(Strings.ADDRESS),
        FirmDetailsFieldErrors.INVALID_ADDRESS
      );
    } else if (isEmpty(details?.postcode)) {
      return setErrorMessage(
        Strings.POST_CODE,
        FirmDetailsFieldErrors.PINCODE_EMPTY
      );
    } else if (
      !isValidPostcode(details.postcode) ||
      details.postcode?.length < 6
    ) {
      return setErrorMessage(
        Strings.POST_CODE,
        FirmDetailsFieldErrors.INVALID_PINCODE
      );
    } else if (isEmpty(details?.city)) {
      return setErrorMessage(
        lowerCase(Strings.CITY),
        FirmDetailsFieldErrors.CITY_EMPTY
      );
    } else if (!isValidName(details?.city)) {
      return setErrorMessage(
        lowerCase(Strings.CITY),
        FirmDetailsFieldErrors.INVALID_CITY
      );
    } else if (isEmpty(details?.state)) {
      return setErrorMessage(
        lowerCase(Strings.STATE),
        FirmDetailsFieldErrors.STATE_EMPTY
      );
    } else {
      return true;
    }
  };

  const firm = { ...workSpaceDetails?.businessDetails?.physicalAddress };

  const keysToPick = [
    lowerCase(Strings.ADDRESS),
    lowerCase(Strings.CITY),
    lowerCase(Strings.STATE),
    lowerCase(Strings.POST_CODE),
    lowerCase(Strings.COUNTRY),
  ];
  const pickedFirmObject = pick(details, keysToPick);

  const firmAddress = () => {
    return Object.values(pickedFirmObject ?? {})
      .filter((value) => value)
      .join(', ');
  };

  const getAddress = (firm) => {
    return Object.values(firm ?? {})
      .filter((value) => value)
      .join(', ');
  };

  useEffect(() => {
    const firmData = {
      gstin: workSpaceDetails?.businessDetails?.gstin,
      companyName: workSpaceDetails?.businessDetails?.legalName,
      spaceName: workSpaceDetails?.spaceName ? workSpaceDetails?.spaceName : '',
      companyEmail: workSpaceDetails?.businessDetails?.companyEmail,
      address: getAddress([firm.neighborhood, firm?.formatted, firm?.suburb]),
      postcode: firm?.postcode,
      city: firm?.city,
      state: firm?.state,
      country: 'India',
      dlNumber:
        workSpaceDetails?.principal?.length > 0
          ? workSpaceDetails?.principal[0]?.dlNumber
          : 'N.A',
      dlExpiry: workSpaceDetails?.principal?.[0]?.dlExpiry
        ? moment(workSpaceDetails?.principal[0]?.dlExpiry).format('DD/MM/YYYY')
        : 'N.A',
      physicalAddress: workSpaceDetails?.businessDetails?.physicalAddress,
      customerCode: workSpaceDetails?.code,
      companyPhone1: workSpaceDetails?.businessDetails?.mobile || 'N.A',
    };
    setDetails(firmData);
  }, [workSpaceDetails]);

  useEffect(() => {
    if (updateWorkspaceDetailsResponse?.isSuccess) {
      dispatch(
        updateWorkspaceBusinessDetails({
          ...workSpaceDetails.businessDetails,
          companyName: updateWorkspaceDetailsResponse?.data?.legalName,
          companyEmail: updateWorkspaceDetailsResponse?.data?.companyEmail,
          legalName: updateWorkspaceDetailsResponse?.data?.legalName,
          physicalAddress: {
            ...updateWorkspaceDetailsResponse?.data?.physicalAddress,
          },
        })
      );
      dispatch(
        updateSpaceName(updateWorkspaceDetailsResponse?.data?.spaceName)
      );
      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: '',
          message: FirmDetailsStatus.UPDATE_SUCCESS,
          type: ErrorVariants.SUCCESS,
        })
      );
      setTimeout(() => {
        dispatch(hideToast());
      }, 2000);
    } else if (updateWorkspaceDetailsResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: '',
          message: FirmDetailsStatus.UPDATE_FAILED,
          type: ErrorVariants.DANGER,
        })
      );
      setTimeout(() => {
        dispatch(hideToast());
      }, 2000);
    }
  }, [updateWorkspaceDetailsResponse]);

  const workspaceId = workSpaceDetails.id;

  const saveFirmDetails = () => {
    if (isValidate(details)) {
      const detailsData = {
        physicalAddress: {
          postcode: details?.postcode ?? '',
          city: details?.city ?? '',
          state: details?.state ?? '',
          neighborhood: '',
          formatted: details?.address ?? '',
          suburb: '',
        },
        workspaceId,
        legalName: details?.companyName ?? '',
        companyRefCode: workSpaceDetails?.businessDetails?.companyRefCode ?? '',
        defaultCurrencyCode: workSpaceDetails?.defaultCurrencyCode ?? '',
        timeZone: workSpaceDetails?.timeZone ?? '',
        spaceName: details.spaceName,
        companyEmail: details.companyEmail,
        gstin: details.gstin,
      };
      updateWorkspaceDetails(detailsData);
      setEdit(false);
    }
  };

  const nonEditableFields = [Strings.GST_NO, Strings.COUNTRY];

  const firmDetails = [
    {
      icon: <SVGS.FirmName />,
      label: Strings.FIRM_NAME,
      value: details?.companyName || '',
      field: Strings.COMPANY_NAME,
    },
    {
      icon: <SVGS.FormCode />,
      label: Strings.CUSTOMER_CODE,
      value: details?.customerCode || '',
      field: Strings.CUSTOMER_CODE,
    },
    {
      icon: <SVGS.FirmMail />,
      label: Strings.EMAIL_ID,
      value: details?.companyEmail ?? '',
      field: Strings.COMPANY_EMAIL,
    },
    {
      icon: <SVGS.FirmCall />,
      label: Strings.PHONE_NUMBER,
      value: details?.companyPhone1 ?? '',
      field: Strings.COMPANY_PHONE,
    },
  ];

  const firmAddresDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.FIRM_ADRESS,
      value: details?.address || '',
      field: Strings.FIRM_ADRESS,
    },
    {
      label: Strings.PIN_CODE,
      value: details?.postcode || '',
      field: Strings.PIN_CODE,
    },
    {
      label: Strings.CITY,
      value: details?.city ?? '',
      field: Strings.CITY,
    },
    {
      label: Strings.STATE,
      value: details?.state ?? '',
      field: Strings.STATE,
    },
  ];

  const firmOtherDetails = [
    {
      icon: <SVGS.FirmGST />,
      label: Strings.GST_NO,
      value: details?.gstin || '',
      field: Strings.GST_NO,
    },
    {
      icon: <SVGS.FirmCST />,
      label: Strings.CST_NUMBER,
      value: details?.cstnumber || 'N.A',
      field: Strings.PIN_CODE,
    },
    {
      icon: <SVGS.FirmDL />,
      label: Strings.DL_NUMBER,
      value: details?.dlNumber,
      field: Strings.DL_NUMBER,
    },
    {
      label: Strings.DL_EXPIRY,
      value: details?.dlExpiry,
      field: Strings.DL_EXPIRY,
    },
  ];

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <TopHeader
        headerText={Strings.FIRM_DETAILS}
        onGoBack={() => navigation.goBack()}
        showCheckIcon={edit}
        onCheckIconClick={() => saveFirmDetails()}
      />
      <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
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
          {firmDetails.map((option, index) => {
            const nextHasIcon = firmDetails[index + 1]?.icon != null;
            return (
              <InputField
                key={index}
                icon={option.icon}
                label={option.label}
                value={option.value}
                nextHasIcon={nextHasIcon}
                isLastItem={index === firmDetails.length - 1}
              />
            );
          })}
          <CustomEditButton text={Strings.EDIT_FDETAILS} onPress={() => {}} />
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
          {Strings.FIRM_ADRESS.toUpperCase()}
        </Text>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {firmAddresDetails.map((option, index) => {
            if (
              option.label === Strings.PIN_CODE ||
              option.label === Strings.CITY
            ) {
              if (index === 1) {
                return (
                  <RowInputFields
                    key={index}
                    fields={[
                      firmAddresDetails[index],
                      firmAddresDetails[index + 1],
                    ]}
                  />
                );
              }
              return null;
            } else {
              const nextHasIcon = firmAddresDetails[index + 1]?.icon != null;
              return (
                <InputField
                  key={index}
                  icon={option.icon}
                  label={option.label}
                  value={option.value}
                  nextHasIcon={nextHasIcon}
                  isLastItem={index === firmAddresDetails.length - 1}
                />
              );
            }
          })}

          <CustomEditButton text={Strings.EDIT_FADDRESS} onPress={() => {}} />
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
          {Strings.OTHER_DETAILS.toUpperCase()}
        </Text>
        <View
          style={[
            { backgroundColor: colors['lightTheme'].white },
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
          ]}
        >
          {firmOtherDetails.map((option, index) => {
            const nextHasIcon = firmOtherDetails[index + 1]?.icon != null;
            return (
              <InputField
                key={index}
                icon={option.icon}
                label={option.label}
                value={option.value}
                nextHasIcon={nextHasIcon}
                isLastItem={index === firmOtherDetails.length - 1}
              />
            );
          })}
          <CustomEditButton text={Strings.EDIT_FOTHER} onPress={() => {}} />
        </View>
      </ScrollView>
      <Toast position={{ top: 40 }} />
    </SafeAreaView>
  );
};
