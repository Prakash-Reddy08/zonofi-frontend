import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  ErrorVariants,
  FirmDetailsFieldErrors,
  FirmDetailsStatus,
  InputField,
  InputKeyboardType,
  Strings,
  Toast,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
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
          : '',
      dlExpiry: workSpaceDetails?.principal?.[0]?.dlExpiry
        ? moment(workSpaceDetails?.principal[0]?.dlExpiry).format('DD/MM/YYYY')
        : '',
      physicalAddress: workSpaceDetails?.businessDetails?.physicalAddress,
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

  const firmDetails = edit
    ? [
        {
          label: Strings.GST_NO,
          value: details?.gstin ?? '',
          field: Strings.GST_IN,
        },
        {
          label: Strings.FIRM_NAME,
          value: details?.companyName || '',
          field: Strings.COMPANY_NAME,
        },
        {
          label: Strings.FIRM_SHORT_NAME,
          value: details?.spaceName || '',
          field: Strings.SPACE_NAME,
        },
        {
          label: Strings.FIRM_EMAIL_ID,
          value: details?.companyEmail ?? '',
          field: Strings.COMPANY_EMAIL,
        },
        {
          label: Strings.ADDRESS,
          value: details?.address,
          field: lowerCase(Strings.ADDRESS),
        },
        {
          label: Strings.PIN_CODE,
          value: details?.postcode,
          field: lowerCase(Strings.POST_CODE),
        },
        {
          label: Strings.CITY,
          value: details?.city,
          field: lowerCase(Strings.CITY),
        },
        {
          label: Strings.STATE,
          value: details?.state,
          field: lowerCase(Strings.STATE),
        },
        {
          label: Strings.COUNTRY,
          value: Strings.INDIA,
          field: lowerCase(Strings.COUNTRY),
        },
      ]
    : [
        {
          label: Strings.GST_NO,
          value: details?.gstin ?? '',
          field: Strings.GST_IN,
        },
        {
          label: Strings.FIRM_NAME,
          value: details?.companyName || '',
          field: Strings.COMPANY_NAME,
        },
        {
          label: Strings.FIRM_SHORT_NAME,
          value: details?.spaceName || '',
          field: Strings.SPACE_NAME,
        },
        {
          label: Strings.FIRM_EMAIL_ID,
          value: details?.companyEmail ?? '',
          field: Strings.COMPANY_EMAIL,
        },
        {
          label: Strings.FIRM_ADRESS,
          value: firmAddress(),
          field: lowerCase(Strings.ADDRESS),
        },
      ];

  const firmLicenseDetails = [
    {
      label: Strings.DRUG_LICENSE_NO,
      value:
        workSpaceDetails?.principal?.length > 0
          ? workSpaceDetails?.principal[0]?.dlNumber
          : '',
      field: Strings.DL_NUMBER,
    },
    {
      label: Strings.EXPIRY_DATE,
      value: workSpaceDetails?.principal?.[0]?.dlExpiry
        ? moment(workSpaceDetails?.principal[0]?.dlExpiry).format('DD/MM/YYYY')
        : '',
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
        showEditIcon={!edit}
        onEditClick={() => setEdit(true)}
        showCheckIcon={edit}
        onCheckIconClick={() => saveFirmDetails()}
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
          {firmDetails.map((option, index) =>
            edit ? (
              <>
                {option?.label === Strings?.ADDRESS && (
                  <Text
                    style={[
                      { color: colors['lightTheme'].charcoal },
                      globalStyles.ttHovesDemiBold12,
                      globalStyles.mH16,
                      globalStyles.mT20,
                    ]}
                  >
                    {Strings.FIRM_ADRESS}
                  </Text>
                )}
                <View
                  style={[
                    globalStyles.p20,
                    globalStyles.pB10,
                    index === firmDetails?.length - 1 && globalStyles.pB30,
                  ]}
                >
                  <AnimatedTextInput
                    ref={inputRef}
                    editable={!nonEditableFields?.includes(option.label)}
                    value={option.value}
                    label={option.label}
                    onChangeText={(text) => {
                      setDetails({ ...details, [option.field]: text });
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
                label={option.label}
                value={option.value}
              />
            )
          )}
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
      <Toast position={{ top: 40 }} />
    </SafeAreaView>
  );
};
