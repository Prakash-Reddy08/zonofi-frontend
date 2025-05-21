import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  dispatch,
  getCustomerLoaderState,
  getSellerCustomerDetail,
  updateShowLoaderState,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { FirmSection } from '../common';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import {
  mobileNumberValidate,
  valueRequired,
  emailValidate,
  dateValidation,
  nameLenValidation,
} from '@zonofi/common';
import { FirmDetailsErrorKeys, InputKeyboardType } from '../types';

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

interface CustomerFirmDetailsViewProps {
  onFirmSaveDetails: (item: any) => void;
  loading?: {
    saveFirmDetails: boolean;
    remove: boolean;
    save: boolean;
  };
}

export const CustomerFirmDetailsView: React.FC<
  CustomerFirmDetailsViewProps
> = ({ onFirmSaveDetails }) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);

  const [firmDetailsState, setFirmdetails] = useState<FirmDetails>();
  const [firmLicenseState, setFirmLicense] = useState<FirmLicense>();

  const [editfirmDetails, setEditfirmDetails] = useState(false);
  const [editfirmLicense, setEditfirmLicense] = useState(false);
  const showLoaderState = useAppSelector(getCustomerLoaderState);

  const [errors, setErrors] = useState({
    companyName: true,
    spaceName: true,
    customerCode: true,
    companyEmail: true,
    companyPhone1: true,
    companyPhone2: true,
    gstin: true,
    dlExpiry: true,
  });
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const firmDetailsRef = useRef<View>(null);
  const licenseDetailsRef = useRef<View>(null);

  useLayoutEffect(() => {
    if (showLoaderState?.firmLoader) {
      scrollToSection(firmDetailsRef);
    } else if (showLoaderState?.licenseLoader) {
      scrollToSection(licenseDetailsRef);
    }
  }, [showLoaderState]);

  useEffect(() => {
    const firmData = {
      companyName: getSellerCustomer?.companyName || 'N.A.',
      spaceName: getSellerCustomer?.name || 'N.A.',
      companyEmail: getSellerCustomer?.email || 'N.A.',
      customerCode: getSellerCustomer?.distributorCode || 'N.A.',
      companyPhone1:
        !isEmpty(getSellerCustomer?.invite?.phone) &&
        getSellerCustomer?.invite?.phone.length === 13
          ? `${getSellerCustomer.invite.phone.slice(3)}`
          : 'N.A.',
      companyPhone2:
        !isEmpty(getSellerCustomer?.invite?.phone2) &&
        getSellerCustomer?.invite?.phone2.length === 13
          ? `${getSellerCustomer.invite.phone2.slice(3)}`
          : 'N.A.',
    };
    setFirmdetails(firmData);
  }, [getSellerCustomer]);

  useEffect(() => {
    const firmOtherDetails = {
      gstin: getSellerCustomer?.gstin || 'N.A.',
      cstnumber: getSellerCustomer?.CSTNumber || 'N.A.',
      dlNumber: getSellerCustomer?.dlNumber || 'N.A.',
      dlExpiry: getSellerCustomer?.dlExpiry
        ? moment(getSellerCustomer.dlExpiry).format('DD/MM/YYYY')
        : 'N.A.',
    };
    setFirmLicense(firmOtherDetails);
  }, [getSellerCustomer]);

  const scrollToSection = (ref: React.RefObject<View>) => {
    if (isScrolling) return;

    setIsScrolling(true);
    setTimeout(() => {
      ref.current?.measureLayout(
        scrollViewRef.current?.getInnerViewNode(),
        (x, y) => {
          scrollViewRef.current?.scrollTo({ y, animated: true });
          setIsScrolling(false);
        },
        () => {
          setIsScrolling(false);
        }
      );
    }, 0);
  };

  const nonEditableFields = [
    `${Strings.PHONE_NUMBER} *`,
    `${Strings.PHONE_NUMBER} 2`,
    `${Strings.CUSTOMER_CODE} *`,
  ];

  const firmDetails = [
    {
      icon: <SVGS.FirmName />,
      label: editfirmDetails ? `${Strings.FIRM_NAME} *` : Strings.FIRM_NAME,
      value: firmDetailsState?.companyName,
      field: FirmDetailsErrorKeys.COMPANY_NAME,
      validationRules: [valueRequired, nameLenValidation],
    },
    {
      icon: <SVGS.FormCode />,
      label: editfirmDetails
        ? `${Strings.CUSTOMER_NAME} *`
        : Strings.CUSTOMER_NAME,
      value: firmDetailsState?.spaceName,
      field: FirmDetailsErrorKeys.SPACE_NAME,
      validationRules: [valueRequired, nameLenValidation],
    },
    {
      icon: <SVGS.FormCode />,
      label: editfirmDetails
        ? `${Strings.CUSTOMER_CODE} *`
        : Strings.CUSTOMER_CODE,
      value: firmDetailsState?.customerCode,
      field: FirmDetailsErrorKeys.CUSTOMER_DETAILCODE,
      validationRules: [valueRequired],
    },
    {
      icon: <SVGS.FirmMail />,
      label: Strings.EMAIL_ID,
      value: firmDetailsState?.companyEmail,
      field: FirmDetailsErrorKeys.COMPANY_EMAIL,
      keyboardType: InputKeyboardType.EMAIL,
      validationRules: [emailValidate],
    },
    {
      icon: <SVGS.FirmCall />,
      label: editfirmDetails
        ? `${Strings.PHONE_NUMBER} *`
        : Strings.PHONE_NUMBER,
      value: firmDetailsState?.companyPhone1,
      field: FirmDetailsErrorKeys.COMPANY_PHONE1,
      maxLength: 10,
      prefix: '+91',
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [valueRequired, mobileNumberValidate],
    },
    {
      label: `${Strings.PHONE_NUMBER} 2`,
      value: firmDetailsState?.companyPhone2,
      field: FirmDetailsErrorKeys.COMPANY_PHONE2,
      maxLength: 10,
      prefix: '+91',
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [mobileNumberValidate],
    },
  ];

  const firmLicenseDetails = [
    {
      icon: <SVGS.FirmGST />,
      label: Strings.GST_NO,
      value: firmLicenseState?.gstin,
      field: FirmDetailsErrorKeys.GST_IN,
      validationRules: [valueRequired],
    },
    {
      icon: <SVGS.FirmCST />,
      label: Strings.CST_NUMBER,
      value: firmLicenseState?.cstnumber,
      field: FirmDetailsErrorKeys.CSTNUMBER,
    },
    {
      icon: <SVGS.FirmDL />,
      label: Strings.LICENSE_NUMBER,
      value: firmLicenseState?.dlNumber,
      field: FirmDetailsErrorKeys.DLNUMBER,
    },
    {
      label: Strings.LICENSE_DATE,
      value: firmLicenseState?.dlExpiry,
      field: FirmDetailsErrorKeys.DLEXPIRY,
      validationRules: [dateValidation],
    },
  ];

  const firmSections = [
    {
      ref: firmDetailsRef,
      data: firmDetails,
      editMode: editfirmDetails,
      setEditMode: setEditfirmDetails,
      setFieldState: setFirmdetails,
      title: Strings.FIRM_DETAILS,
      buttonTitle: Strings.EDIT_FDETAILS,
      state: firmDetailsState,
      loading: showLoaderState?.firmLoader,
    },
    {
      ref: licenseDetailsRef,
      data: firmLicenseDetails,
      editMode: editfirmLicense,
      setEditMode: setEditfirmLicense,
      setFieldState: setFirmLicense,
      title: Strings.LICENCSE_DETAILS,
      buttonTitle: Strings.EDIT_FLICENSE,
      state: firmLicenseState,
      loading: showLoaderState?.licenseLoader,
    },
  ];

  const onSaveDetails = (updatedData: any, title: string) => {
    if (title === Strings.FIRM_DETAILS) {
      dispatch(
        updateShowLoaderState({
          key: 'firmLoader',
          value: true,
        })
      );
      setFirmdetails((prevState) => ({
        ...prevState,
        companyName: updatedData.companyName,
        spaceName: updatedData.spaceName,
        customerCode: updatedData.customerCode,
        companyEmail: updatedData.companyEmail,
        companyPhone1: updatedData.companyPhone1,
        companyPhone2: updatedData.companyPhone2,
      }));
    } else if (title === Strings.LICENCSE_DETAILS) {
      dispatch(
        updateShowLoaderState({
          key: 'licenseLoader',
          value: true,
        })
      );
      setFirmLicense((prevState) => ({
        ...prevState,
        gstin: updatedData.gstin,
        cstnumber: updatedData.cstnumber,
        dlNumber: updatedData.dlNumber,
        dlExpiry: updatedData.dlExpiry,
      }));
    }
    onFirmSaveDetails?.({ ...firmDetailsState, ...firmLicenseState });
  };

  const onValidateError = (isValid: boolean, key: string) => {
    setErrors((prev) => ({
      ...prev,
      [key]: !isValid,
    }));
  };

  return (
    <View>
      <ScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {firmSections.map((section, index) => (
          <View ref={section.ref} key={index}>
            <FirmSection
              key={index}
              data={section.data}
              editMode={section.editMode}
              setEditMode={section.setEditMode}
              onSave={onSaveDetails}
              setFieldState={section.setFieldState}
              title={section.title}
              buttonTitle={section.buttonTitle}
              state={section.state}
              loading={section.loading}
              onValidateError={onValidateError}
              errors={errors}
              nonEditableFields={nonEditableFields}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
