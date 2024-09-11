import { useEffect, useState } from 'react';
import moment from 'moment';
import {
  dispatch,
  getCustomerLoaderState,
  getSellerCustomerDetail,
  updateShowLoaderState,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  InputKeyboardType,
  FirmDetails,
  FirmLicense,
} from '@zonofi/zono-app';

interface UseCustomerFirmDetailsProps {
  onFirmSaveDetails: (item: any) => void;
}

export const useCustomerFirmDetails = ({
  onFirmSaveDetails,
}: UseCustomerFirmDetailsProps) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const showLoaderState = useAppSelector(getCustomerLoaderState);

  const [firmDetailsState, setFirmdetails] = useState<FirmDetails>();
  const [firmLicenseState, setFirmLicense] = useState<FirmLicense>();

  const [editfirmDetails, setEditfirmDetails] = useState(false);
  const [editfirmLicense, setEditfirmLicense] = useState(false);

  useEffect(() => {
    const firmData = {
      companyName: getSellerCustomer?.companyName || 'N.A.',
      spaceName: getSellerCustomer?.name || 'N.A.',
      companyEmail: getSellerCustomer?.email || 'N.A.',
      customerCode: getSellerCustomer?.distributorCode || 'N.A.',
      companyPhone1: getSellerCustomer?.invite?.phone
        ? `${getSellerCustomer.invite.phone.slice(3)}`
        : 'N.A.',
      companyPhone2: getSellerCustomer?.invite?.phone2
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

  const firmDetails = [
    {
      icon: 'FirmNameIcon',
      label: `${Strings.FIRM_NAME} *`,
      value: firmDetailsState?.companyName,
      field: Strings.COMPANY_NAME,
    },
    {
      icon: 'FormCodeIcon',
      label: `${Strings.CUSTOMER_NAME} *`,
      value: firmDetailsState?.spaceName,
      field: Strings.CUSTOMER_NAME_LABEL,
    },
    {
      icon: 'FormCodeIcon',
      label: `${Strings.CUSTOMER_CODE} *`,
      value: firmDetailsState?.customerCode,
      field: Strings.CUSTOMER_DETAILCODE,
    },
    {
      icon: 'FirmMailIcon',
      label: Strings.EMAIL_ID,
      value: firmDetailsState?.companyEmail,
      field: Strings.COMPANY_EMAIL,
      keyboardType: InputKeyboardType.EMAIL,
    },
    {
      icon: 'FirmCallIcon',
      label: `${Strings.PHONE_NUMBER} *`,
      value: firmDetailsState?.companyPhone1,
      field: Strings.COMPANY_PHONE1,
      maxLength: 10,
      prefix: '+91',
      keyboardType: InputKeyboardType.PHONE,
    },
    {
      label: `${Strings.PHONE_NUMBER} 2`,
      value: firmDetailsState?.companyPhone2,
      field: Strings.COMPANY_PHONE2,
      maxLength: 10,
      prefix: '+91',
      keyboardType: InputKeyboardType.PHONE,
    },
  ];

  const firmLicenseDetails = [
    {
      icon: 'FirmGSTIcon',
      label: `${Strings.GST_NO} *`,
      value: firmLicenseState?.gstin,
      field: Strings.GST_IN,
      maxLength: 16,
    },
    {
      icon: 'FirmCSTIcon',
      label: Strings.CST_NUMBER,
      value: firmLicenseState?.cstnumber,
      field: Strings.CSTNUMBER,
    },
    {
      icon: 'FirmDLIcon',
      label: Strings.LICENSE_NUMBER,
      value: firmLicenseState?.dlNumber,
      field: Strings.DLNUMBER,
    },
    {
      label: Strings.LICENSE_DATE,
      value: firmLicenseState?.dlExpiry,
      field: Strings.DLEXPIRY,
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
      loading: showLoaderState?.firmLoader,
    },
    {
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

  return {
    firmSections,
    onSaveDetails,
  };
};
