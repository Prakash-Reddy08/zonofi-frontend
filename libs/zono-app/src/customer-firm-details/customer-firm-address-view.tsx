import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  getSellerCustomerDetail,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FirmSection, formatAddress, Strings, SVGS } from '@zonofi/zono-app';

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

interface ShippingAddress {
  shippingAddress: string | null;
  shippingPostcode: string | null;
  shippingCity: string | null;
  shippingState: string | null;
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
    useState<ShippingAddress>();

  const [originalShippingAddress, setOriginalShippingAddress] =
    useState<ShippingAddress>();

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
      address: formatAddress(getSellerCustomer?.physicalAddress) || 'N.A.',
      postcode: getSellerCustomer?.postalCode || 'N.A.',
      city: getSellerCustomer?.cityName || 'N.A.',
      state: getSellerCustomer?.stateDetails.name || 'N.A.',
      country: 'India',
    };
    setPhysicalAddressState(physicalAddress);

    const mainShippingAddress = {
      address1: getSellerCustomer?.shippingAddress?.shippingAddress1,
      address2: getSellerCustomer?.shippingAddress?.shippingAddress2,
    };
    const shippingAddress = {
      shippingAddress: formatAddress(mainShippingAddress) || 'N.A.',
      shippingPostcode: getSellerCustomer?.shippingAddress?.pincode || 'N.A.',
      shippingCity: getSellerCustomer?.shippingAddress?.city || 'N.A.',
      shippingState: getSellerCustomer?.shippingAddress?.state || 'N.A.',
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
      setShippingAddressState({
        shippingAddress: physicalAddressState.address,
        shippingPostcode: physicalAddressState.postcode,
        shippingCity: physicalAddressState.city,
        shippingState: physicalAddressState.state,
      });
    } else if (!isAddressSame) {
      setShippingAddressState(originalShippingAddress);
    }
  }, [isAddressSame, physicalAddressState, originalShippingAddress]);

  const physicalAddressDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.ADDRESS,
      value: physicalAddressState?.address,
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: physicalAddressState?.postcode,
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: physicalAddressState?.city,
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: physicalAddressState?.state,
      field: Strings.STATE.toLowerCase(),
    },
  ];

  const shippingAddressDetails = [
    {
      icon: <SVGS.FirmAddress />,
      label: Strings.ADDRESS,
      value: shippingAddressState?.shippingAddress,
      field: Strings.ADDRESS.toLowerCase(),
    },
    {
      label: Strings.PIN_CODE,
      value: shippingAddressState?.shippingPostcode,
      field: Strings.POST_CODE,
    },
    {
      label: Strings.CITY,
      value: shippingAddressState?.shippingCity,
      field: Strings.CITY.toLowerCase(),
    },
    {
      label: Strings.STATE,
      value: shippingAddressState?.shippingState,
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
      buttonTitle: Strings.PHYSICAL_ADDRESS,
      state: physicalAddressState,
      requireCheck: false,
    },
    {
      data: shippingAddressDetails,
      editMode: editShippingAddress,
      setEditMode: setEditShippingAddress,
      setFieldState: setShippingAddressState,
      title: Strings.SHIPPING_ADDRESS,
      buttonTitle: Strings.SHIPPING_ADDRESS,
      state: shippingAddressState,
      requireCheck: true,
      isAddressSame: isAddressSame,
    },
  ];

  const onSaveDetails = (updatedData: any, title: string) => {
    if (title === Strings.PHYSICAL_ADDRESS) {
      setPhysicalAddressState((prevState) => ({
        ...prevState,
        address: updatedData.address,
        postcode: updatedData.postcode,
        city: updatedData.city,
        state: updatedData.state,
        country: 'India',
      }));
    } else if (title === Strings.SHIPPING_ADDRESS) {
      setShippingAddressState((prevState) => ({
        ...prevState,
        shippingAddress: updatedData.address,
        shippingPostcode: updatedData.postcode,
        shippingCity: updatedData.city,
        shippingState: updatedData.state,
        country: 'India',
      }));
    }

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
            buttonTitle={section.buttonTitle}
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
