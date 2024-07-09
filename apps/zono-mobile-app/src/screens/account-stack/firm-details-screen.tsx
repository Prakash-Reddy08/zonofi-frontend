import {
  ErrorVariants,
  FirmDetailsFieldErrors,
  FirmDetailsStatus,
  FirmSection,
  SVGS,
  Strings,
  Toast,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView, ScrollView } from 'react-native';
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
}

export const FirmDetailsScreen: React.FC<
  AccountStackNavProps<'FirmDetailsScreen'>
> = ({ navigation }) => {
  const workSpaceDetails = useAppSelector(getWorkspace);

  const [editfirmDetails, setEditfirmDetails] = useState(false);
  const [editfirmAddress, setEditfirmAddress] = useState(false);
  const [editfirmOthers, setEditfirmOthers] = useState(false);

  const [firmDetailsState, setFirmdetails] = useState<FirmDetails>();
  const [firmAddressState, setFirmAddress] = useState<FirmAddress>();
  const [firmOtherState, setFirmOther] = useState<FirmOther>();

  const [updateWorkspaceDetails, updateWorkspaceDetailsResponse] =
    useUpdateWorkspaceDetailsMutation();

  const isValidPostcode = (str: string) => str.match(/^[1-9]{1}[0-9]{5}$/);
  const isValidName = (str: string | any[]) => str.length > 3;

  const [fieldError, setFieldError] = useState({
    address: { isShow: false, msg: '' },
    postcode: { isShow: false, msg: '' },
    city: { isShow: false, msg: '' },
    state: { isShow: false, msg: '' },
    companyName: { isShow: false, msg: '' },
  });

  const setErrorMessage = (key: string, msg: string) => {
    setFieldError({
      ...fieldError,
      [key]: { msg: msg, isShow: true },
    });
    return false;
  };

  const isValidate = (details) => {
    if (isEmpty(details?.companyName)) {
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
      address: getAddress([firm.neighborhood, firm?.formatted, firm?.suburb]),
      postcode: firm?.postcode,
      city: firm?.city,
      state: firm?.state,
      country: 'India',
    };
    setFirmAddress(firmAddress);

    const firmOtherDetails = {
      gstin: workSpaceDetails?.businessDetails?.gstin,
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

  const firmSections = [
    {
      data: firmDetails,
      editMode: editfirmDetails,
      setEditMode: setEditfirmDetails,
      setFieldState: setFirmdetails,
      title: Strings.FIRM_DETAILS,
      buttonTitle: Strings.EDIT_FDETAILS,
      state: firmDetailsState,
    },
    {
      data: firmAddresDetails,
      editMode: editfirmAddress,
      setEditMode: setEditfirmAddress,
      setFieldState: setFirmAddress,
      title: Strings.FIRM_ADRESS,
      buttonTitle: Strings.EDIT_FADDRESS,
      state: firmAddressState,
    },
    {
      data: firmOtherDetails,
      editMode: editfirmOthers,
      setEditMode: setEditfirmOthers,
      setFieldState: setFirmOther,
      title: Strings.OTHER_DETAILS,
      state: firmOtherState,
    },
  ];

  const saveFirmDetails = () => {
    const { companyName = '', companyEmail = '' } = firmDetailsState || {};
    const {
      address = '',
      postcode = '',
      city = '',
      state = '',
    } = firmAddressState || {};
    const { gstin = '' } = firmOtherState || {};

    const {
      businessDetails: { companyRefCode = '' } = {},
      defaultCurrencyCode = '',
      timeZone = '',
    } = workSpaceDetails || {};

    if (
      isValidate({
        ...firmDetailsState,
        ...firmAddressState,
        ...firmOtherState,
      })
    ) {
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
  };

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
        showsVerticalScrollIndicator={false}
      >
        {firmSections.map((section, index) => (
          <FirmSection
            key={index}
            data={section.data}
            editMode={section.editMode}
            setErrorMessage={setErrorMessage}
            setEditMode={section.setEditMode}
            onSave={saveFirmDetails}
            fieldError={fieldError}
            setFieldState={section.setFieldState}
            title={section.title}
            buttonTitle={section.buttonTitle}
            state={section.state}
            condition={[Strings.PIN_CODE, Strings.CITY]}
            nonEditableFields={nonEditableFields}
            isCustomer={false}
          />
        ))}
      </ScrollView>
      <Toast onCrossPress={() => dispatch(hideToast())} />
    </SafeAreaView>
  );
};
