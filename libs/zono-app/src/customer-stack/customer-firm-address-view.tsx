import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { FirmSection } from '../common';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { formatAddress } from '../helpers';

interface PhysicalAddress {
  address: string | null;
  postcode: string | null;
  city: string | null;
  state: string | null;
  physicalAddress?: {
    address1: string;
    address2: string;
  };
}

interface CustomerFirmAddressViewProps {
  onAddressSaveDetails: (item: any) => void;
}

export const CustomerFirmAddressView: React.FC<
  CustomerFirmAddressViewProps
> = ({ onAddressSaveDetails }) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);

  const [editPhysicalAddress, setEditPhysicalAddress] = useState(false);
  const [physicalAddressState, setPhysicalAddressState] =
    useState<PhysicalAddress>();

  const [editShippingAddress, setEditShippingAddress] = useState(false);
  const [shippingAddressState, setShippingAddressState] =
    useState<PhysicalAddress>();

  const [originalShippingAddress, setOriginalShippingAddress] =
    useState<PhysicalAddress>();

  const [isAddressSame, setIsAddressSame] = useState(false);
  const [fieldError, setFieldError] = useState({
    address: { isShow: false, msg: '' },
    postcode: { isShow: false, msg: '' },
    city: { isShow: false, msg: '' },
    state: { isShow: false, msg: '' },
  });

  const setErrorMessage = (key: string, msg: string) => {
    setFieldError({
      ...fieldError,
      [key]: { msg: msg, isShow: true },
    });
    return false;
  };

  useEffect(() => {
    const physicalAddress = {
      address: formatAddress(getSellerCustomer?.physicalAddress) || 'N.A',
      postcode: getSellerCustomer?.postalCode || 'N.A',
      city: getSellerCustomer?.cityName || 'N.A',
      state: getSellerCustomer?.stateDetails.name || 'N.A',
      country: 'India',
    };
    setPhysicalAddressState(physicalAddress);

    const mainShippingAddress = {
      address1: getSellerCustomer?.shippingAddress?.shippingAddress1,
      address2: getSellerCustomer?.shippingAddress?.shippingAddress2,
    };
    const shippingAddress = {
      address: formatAddress(mainShippingAddress) || 'N.A',
      postcode: getSellerCustomer?.shippingAddress?.pincode || 'N.A',
      city: getSellerCustomer?.shippingAddress?.city || 'N.A',
      state: getSellerCustomer?.shippingAddress?.state || 'N.A',
      country: 'India',
    };
    setShippingAddressState(shippingAddress);
    setOriginalShippingAddress(shippingAddress);
  }, [getSellerCustomer]);

  const handleIsAddressSameChange = () => {
    setIsAddressSame(!isAddressSame);
  };

  useEffect(() => {
    if (isAddressSame && physicalAddressState) {
      setShippingAddressState(physicalAddressState);
    } else if (!isAddressSame) {
      setShippingAddressState(originalShippingAddress);
    }
  }, [isAddressSame, physicalAddressState, originalShippingAddress]);

  const physicalAddressDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.ADDRESS,
      value: physicalAddressState?.address || 'N.A.',
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: physicalAddressState?.postcode ?? 'N.A.',
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: physicalAddressState?.city ?? 'N.A.',
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: physicalAddressState?.state ?? 'N.A.',
      field: Strings.STATE.toLowerCase(),
    },
  ];

  const shippingAddressDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.ADDRESS,
      value: shippingAddressState?.address || 'N.A.',
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: shippingAddressState?.postcode ?? 'N.A.',
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: shippingAddressState?.city ?? 'N.A.',
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: shippingAddressState?.state ?? 'N.A.',
      field: Strings.STATE.toLowerCase(),
    },
  ];

  const firmSections = [
    {
      data: physicalAddressDetails,
      editMode: editPhysicalAddress,
      setEditMode: setEditPhysicalAddress,
      setFieldState: setPhysicalAddressState,
      title: Strings.PHYSICAL_ADDRESS,
      // buttonTitle: Strings.PHYSICAL_ADDRESS,
      state: physicalAddressState,
      requireCheck: false,
    },
    {
      data: shippingAddressDetails,
      editMode: editShippingAddress,
      setEditMode: setEditShippingAddress,
      setFieldState: setShippingAddressState,
      title: Strings.SHIPPING_ADDRESS,
      // buttonTitle: Strings.SHIPPING_ADDRESS,
      state: shippingAddressState,
      requireCheck: true,
      isAddressSame: isAddressSame,
    },
  ];

  const onSaveDetails = (updatedData: any) => {
    setPhysicalAddressState((prevState) => ({
      ...prevState,
      address: updatedData.address,
      postcode: updatedData.postcode,
      city: updatedData.city,
      state: updatedData.state,
      country: 'India',
    }));

    setShippingAddressState((prevState) => ({
      ...prevState,
      address: updatedData.address,
      postcode: updatedData.postcode,
      city: updatedData.city,
      state: updatedData.state,
      country: 'India',
    }));

    onAddressSaveDetails?.({
      ...physicalAddressState,
      ...shippingAddressState,
    });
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
            setEditMode={section.setEditMode}
            onSave={onSaveDetails}
            fieldError={fieldError}
            setErrorMessage={setErrorMessage}
            setFieldState={section.setFieldState}
            title={section.title}
            // buttonTitle={section.buttonTitle}
            state={section.state}
            condition={[Strings.PIN_CODE, Strings.CITY]}
            requireCheck={section.requireCheck}
            isAddressSame={section.isAddressSame}
            onCheckPress={handleIsAddressSameChange}
          />
        ))}
      </ScrollView>
    </View>
  );
};
