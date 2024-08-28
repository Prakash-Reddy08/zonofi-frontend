import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FirmSection, Strings, SVGS } from '@zonofi/zono-app';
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

interface CustomerFirmDetailsViewProps {
  onFirmSaveDetails: (item: any) => void;
}

export const CustomerFirmDetailsView: React.FC<
  CustomerFirmDetailsViewProps
> = ({ onFirmSaveDetails }) => {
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
    gstin: { isShow: false, msg: '' },
    cstnumber: { isShow: false, msg: '' },
    dlNumber: { isShow: false, msg: '' },
    dlExpiry: { isShow: false, msg: '' },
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
      companyName: getSellerCustomer?.companyName || 'N.A.',
      spaceName: getSellerCustomer?.name || 'N.A.',
      companyEmail: getSellerCustomer?.email || 'N.A.',
      customerCode: getSellerCustomer?.distributorCode || 'N.A.',
      companyPhone1: getSellerCustomer?.invite?.phone
        ? `+91 ${getSellerCustomer.invite.phone.slice(3)}`
        : 'N.A.',
      companyPhone2: getSellerCustomer?.invite?.phone2
        ? `+91 ${getSellerCustomer.invite.phone2.slice(3)}`
        : 'N.A.',
    };
    setFirmdetails(firmData);
  }, [getSellerCustomer, setFirmdetails]);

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
  }, [getSellerCustomer, setFirmLicense]);

  const firmDetails = [
    {
      icon: <SVGS.FirmName />,
      label: Strings.FIRM_NAME,
      value: firmDetailsState?.companyName,
      field: Strings.COMPANY_NAME,
    },
    {
      icon: <SVGS.FormCode />,
      label: Strings.CUSTOMER_NAME,
      value: firmDetailsState?.spaceName,
      field: Strings.CUSTOMER_NAME_LABEL,
    },
    {
      icon: <SVGS.FormCode />,
      label: Strings.CUSTOMER_CODE,
      value: firmDetailsState?.customerCode,
      field: Strings.CUSTOMER_DETAILCODE,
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
      field: Strings.COMPANY_PHONE1,
    },
    {
      label: `${Strings.PHONE_NUMBER} 2`,
      value: firmDetailsState?.companyPhone2,
      field: Strings.COMPANY_PHONE2,
    },
  ];

  const firmLicenseDetails = [
    {
      icon: <SVGS.FirmGST />,
      label: Strings.GST_NO,
      value: firmLicenseState?.gstin,
      field: Strings.GST_IN,
    },
    {
      icon: <SVGS.FirmCST />,
      label: Strings.CST_NUMBER,
      value: firmLicenseState?.cstnumber,
      field: Strings.CSTNUMBER,
    },
    {
      icon: <SVGS.FirmDL />,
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
    },
    {
      data: firmLicenseDetails,
      editMode: editfirmLicense,
      setEditMode: setEditfirmLicense,
      setFieldState: setFirmLicense,
      title: Strings.LICENCSE_DETAILS,
      buttonTitle: Strings.EDIT_FLICENSE,
      state: firmLicenseState,
    },
  ];

  const onSaveDetails = (updatedData: any, title: string) => {
    if (title === Strings.FIRM_DETAILS) {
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

  return (
    <View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {firmSections.map((section, index) => (
          <FirmSection
            key={index}
            data={section.data}
            editMode={section.editMode}
            setErrorMessage={setErrorMessage}
            setEditMode={section.setEditMode}
            onSave={onSaveDetails}
            fieldError={fieldError}
            setFieldState={section.setFieldState}
            title={section.title}
            buttonTitle={section.buttonTitle}
            state={section.state}
          />
        ))}
      </ScrollView>
    </View>
  );
};
