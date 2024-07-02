import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  CustomEditButton,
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
  formatAddress,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import {
  PhysicalAddress,
  dispatch,
  getSellerCustomerDetail,
  getWorkspace,
  hideToast,
  showToast,
  updateSpaceName,
  updateWorkspaceBusinessDetails,
  useAppSelector,
  useCreateCustomerMutation,
  useUpdateWorkspaceDetailsMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { lowerCase, isEmpty } from 'lodash';
import moment from 'moment';
import dayjs from 'dayjs';

interface FirmDetails {
  companyName: string | null;
  spaceName: string | null;
  companyEmail: string | null;
  customerCode?: string;
  companyPhone1?: string;
  companyPhone2?: string;
}

interface FirmAddress {
  address: string | null;
  postcode: string | null;
  city: string | null;
  state: string | null;
  formatted?: string;
  physicalAddress?: PhysicalAddress;
}

interface FirmOther {
  gstin: string | null;
  dlNumber: string;
  dlExpiry: string;
  cstnumber?: string;
}

export const FirmDetailsScreen: React.FC<
  AccountStackNavProps<'FirmDetailsScreen'>
> = ({ navigation, route }) => {
  const workSpaceDetails = useAppSelector(getWorkspace);
  const inputRef = React.useRef<AnimatedTextInputRef>();
  //@ts-ignore
  const isCustomer = route?.params?.type === 'Customer';

  const [editfirmDetails, setEditfirmDetails] = useState(false);
  const [editfirmAddress, setEditfirmAddress] = useState(false);
  const [editfirmOthers, setEditfirmOthers] = useState(false);

  const [firmDetailsState, setFirmdetails] = useState<FirmDetails>();
  const [firmAddressState, setFirmAddress] = useState<FirmAddress>();
  const [firmOtherState, setFirmOther] = useState<FirmOther>();

  const [updateWorkspaceDetails, updateWorkspaceDetailsResponse] =
    useUpdateWorkspaceDetailsMutation();
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);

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

  const validateEmail = (email: string) => {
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

  const getAddress = (firm: string[]) => {
    return Object.values(firm ?? {})
      .filter((value) => value)
      .join(', ');
  };

  useEffect(() => {
    const firmData = {
      companyName: workSpaceDetails?.businessDetails?.legalName ?? 'N.A',
      spaceName: workSpaceDetails?.spaceName ?? 'N.A',
      companyEmail: workSpaceDetails?.businessDetails?.companyEmail ?? 'N.A',
      companyPhone1: `+91 ${workSpaceDetails?.user?.mobile.slice(3)}` ?? 'N.A',
    };
    setFirmdetails(firmData);

    const firmAddress = {
      address: isCustomer
        ? formatAddress(
            getSellerCustomer?.physicalAddress,
            getSellerCustomer?.cityName
          )
        : getAddress([firm.neighborhood, firm?.formatted, firm?.suburb]),
      postcode: isCustomer ? getSellerCustomer?.postalCode : firm?.postcode,
      city: isCustomer ? getSellerCustomer?.cityName : firm?.city,
      state: isCustomer ? getSellerCustomer?.stateDetails.name : firm?.state,
      country: 'India',
    };
    setFirmAddress(firmAddress);

    const firmOtherDetails = {
      gstin: isCustomer
        ? getSellerCustomer?.gstin
        : workSpaceDetails?.businessDetails?.gstin,
      cstnumber: isCustomer ? getSellerCustomer?.CSTNumber ?? 'N.A' : '',
      dlNumber: isCustomer ? getSellerCustomer?.dlNumber ?? 'N.A' : '',
      dlExpiry: isCustomer
        ? moment(getSellerCustomer?.dlExpiry).format('DD/MM/YYYY')
        : '',
    };
    setFirmOther(firmOtherDetails);
  }, [workSpaceDetails]);

  useEffect(() => {
    if (updateWorkspaceDetailsResponse?.isSuccess) {
      setEditfirmAddress(false);
      setEditfirmDetails(false);
      setEditfirmOthers(false);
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
    const {
      companyName = '',
      companyPhone1 = '',
      companyPhone2 = '',
      companyEmail = '',
      customerCode = '',
    } = firmDetailsState || {};

    const {
      address = '',
      postcode = '',
      city = '',
      state = '',
    } = firmAddressState || {};

    const {
      cstnumber = '',
      gstin = '',
      dlNumber = '',
      dlExpiry = '',
    } = firmOtherState || {};

    const {
      businessDetails: { companyRefCode = '' } = {},
      defaultCurrencyCode = '',
      timeZone = '',
    } = workSpaceDetails || {};
    const physicalAddress = address?.split(',');
    const formattedAddress = physicalAddress?.slice(1).join(', ');

    if (
      isValidate({
        ...firmDetailsState,
        ...firmAddressState,
        ...firmOtherState,
      })
    ) {
      if (isCustomer) {
        // const transformedArray =
        //   getSellerCustomer?.cfa?.map((cfa) => ({
        //     divisionCodes:
        //       cfa?.divisions?.map((division) => ({
        //         code: division.code,
        //       })) || [],
        //     cfaCode: cfa.cfaCode,
        //     salesOrg: cfa.salesOrg,
        //   })) || [];
        // const newCustomer = {
        //   senderWorkspaceId: workspaceId,
        //   phone: '091' + companyPhone1.slice(3),
        //   phone2: '091' + companyPhone2.slice(3),
        //   customerDetails: {
        //     name: getSellerCustomer?.name,
        //     companyName: companyName,
        //     telephone: '091' + companyPhone1.slice(3),
        //     email: companyEmail,
        //     CSTNumber: cstnumber,
        //     gstin: gstin,
        //     dlNumber: dlNumber,
        //     dlExpiry: dlExpiry
        //       ? dayjs(dlExpiry, 'DD/MM/YYYY').format('YYYY-MM-DD')
        //       : '',
        //     distributorCode: customerCode,
        //     physicalAddress: {
        //       address1: physicalAddress[0],
        //       address2: formattedAddress,
        //     },
        //     shippingAddress: getSellerCustomer?.shippingAddress,
        //     postalCode: postcode,
        //     stateCode: getSellerCustomer?.stateDetails?.stateCode,
        //     countryCode: 'IN',
        //     cityName: city,
        //     grossCreditLimit: Number(getSellerCustomer?.grossCreditLimit),
        //     creditLimitPeriod: Number(getSellerCustomer?.creditLimitPeriod),
        //   },
        //   cfa: transformedArray,
        // };
        //  createCustomerAPI({ workspaceId, body: newCustomer });
      } else {
        const detailsData = {
          physicalAddress: {
            postcode: postcode ?? '',
            city: city ?? '',
            state: state ?? '',
            neighborhood: '',
            formatted: address ?? '',
            suburb: '',
          },
          workspaceId,
          legalName: companyName ?? '',
          companyRefCode: companyRefCode ?? '',
          defaultCurrencyCode: defaultCurrencyCode ?? '',
          timeZone: timeZone ?? '',
          spaceName: firmDetailsState?.spaceName,
          companyEmail: companyEmail,
          gstin: gstin,
        };

        updateWorkspaceDetails(detailsData);
      }
    }
  };

  const nonEditableFields = [
    Strings.EMAIL_ID,
    Strings.PHONE_NUMBER,
    Strings.GST_NO,
    Strings.COUNTRY,
  ];

  const firmDetails = [
    {
      icon: <SVGS.FirmName />,
      label: Strings.FIRM_NAME,
      value: firmDetailsState?.companyName || '',
      field: Strings.COMPANY_NAME,
    },
    {
      icon: <SVGS.FirmMail />,
      label: Strings.EMAIL_ID,
      value: firmDetailsState?.companyEmail ?? '',
      field: Strings.COMPANY_EMAIL,
    },
    {
      icon: <SVGS.FirmCall />,
      label: Strings.PHONE_NUMBER,
      value: firmDetailsState?.companyPhone1 ?? '',
      field: Strings.COMPANY_PHONE,
    },
  ];

  const firmAddresDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.FIRM_ADRESS,
      value: firmAddressState?.address || '',
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: firmAddressState?.postcode || '',
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: firmAddressState?.city ?? '',
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: firmAddressState?.state ?? '',
      field: Strings.STATE.toLowerCase(),
    },
  ];

  const firmOtherDetails = [
    {
      icon: <SVGS.FirmGST />,
      label: Strings.GST_NO,
      value: firmOtherState?.gstin || '',
      field: Strings.GST_NO,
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
      />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* firmDetails */}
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
                    editable={!nonEditableFields?.includes(option.label)}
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
                isCustomer={isCustomer}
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
            onSavePress={saveFirmDetails}
            loader={editfirmDetails && updateWorkspaceDetailsResponse.isLoading}
          />
        </View>

        {/* firmAddresDetails */}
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
            if (editfirmAddress) {
              return (
                <>
                  <View style={[globalStyles.p20, globalStyles.pB10]}>
                    <AnimatedTextInput
                      ref={inputRef}
                      editable={!nonEditableFields?.includes(option.label)}
                      value={option.value}
                      label={` ${option.label} `}
                      onChangeText={(text) => {
                        setFirmAddress({
                          ...firmAddressState,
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
              );
            } else {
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
            }
          })}

          <CustomEditButton
            text={
              editfirmAddress
                ? `${Strings.SAVE} ${Strings.EDIT_FADDRESS}`
                : `${Strings.EDIT} ${Strings.EDIT_FADDRESS}`
            }
            onEditPress={() => {
              setEditfirmAddress(true);
            }}
            edit={editfirmAddress}
            onSavePress={saveFirmDetails}
            loader={editfirmAddress && updateWorkspaceDetailsResponse.isLoading}
          />
        </View>

        {/* firmOtherDetails */}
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
          {firmOtherDetails.map((option, index) =>
            editfirmOthers ? (
              <>
                <View style={[globalStyles.p20]}>
                  <AnimatedTextInput
                    ref={inputRef}
                    editable={!nonEditableFields?.includes(option.label)}
                    value={option.value}
                    label={` ${option.label} `}
                    onChangeText={(text) => {
                      setFirmOther({
                        ...firmOtherState,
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
                nextHasIcon={firmOtherDetails[index + 1]?.icon != null}
                isLastItem={index === firmOtherDetails.length - 1}
              />
            )
          )}
          {isCustomer && (
            <CustomEditButton
              text={
                editfirmOthers
                  ? `${Strings.SAVE} ${Strings.EDIT_FOTHER}`
                  : `${Strings.EDIT} ${Strings.EDIT_FOTHER}`
              }
              onEditPress={() => {
                setEditfirmOthers(true);
              }}
              edit={editfirmOthers}
              onSavePress={saveFirmDetails}
              loader={
                editfirmOthers && updateWorkspaceDetailsResponse.isLoading
              }
            />
          )}
        </View>
      </ScrollView>
      <Toast position={{ top: 40 }} />
    </SafeAreaView>
  );
};
