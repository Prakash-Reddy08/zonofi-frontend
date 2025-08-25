import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  State,
  dispatch,
  getCustomerLoaderState,
  getSellerCustomerDetail,
  updateShowLoaderState,
  useAppSelector,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import { formatAddress } from '../helpers';
import { Strings } from '../locales';
import { FirmDetailsErrorKeys, InputKeyboardType } from '../types';
import { pincodeValidate } from '@zonofi/common';
import { SVGS } from '../assets';
import { FirmSection } from '../common';

interface PhysicalAddress {
  address: string | null;
  postcode: string | null;
  city: string | null;
  state: string | null;
  address1: string;
  address2: string;
  stateCode: string;
}

interface ShippingAddress {
  shippingAddress: string | null;
  shippingPostcode: string | null;
  shippingCity: string | null;
  shippingState: string | null;
  address1: string;
  address2: string;
  stateCode: string;
  state?: string;
}

interface CustomerFirmAddressViewProps {
  onAddressSaveDetails: (item: any) => void;
  loading?: {
    saveFirmDetails: boolean;
    remove: boolean;
    save: boolean;
  };
}

export const CustomerFirmAddressView: React.FC<
  CustomerFirmAddressViewProps
> = ({ onAddressSaveDetails, loading }) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const showLoaderState = useAppSelector(getCustomerLoaderState);

  const [editPhysicalAddress, setEditPhysicalAddress] = useState(false);
  const [physicalAddressState, setPhysicalAddressState] =
    useState<PhysicalAddress>();

  const [editShippingAddress, setEditShippingAddress] = useState(false);
  const [shippingAddressState, setShippingAddressState] =
    useState<ShippingAddress>();

  const [originalShippingAddress, setOriginalShippingAddress] =
    useState<ShippingAddress>();

  const [isAddressSame, setIsAddressSame] = useState(false);
  const [statesList, setStatesList] = useState<State[]>([]);
  const [errors, setErrors] = useState({
    postcode: false,
    shippingPostcode: false,
  });

  const [getStates] = useLazyGetAllStatesQuery();

  useEffect(() => {
    (async () => {
      const response = await getStates();
      setStatesList(response?.data);
    })();
  }, []);

  useEffect(() => {
    const physicalAddress = {
      address1: getSellerCustomer?.physicalAddress?.address1 || 'N.A.',
      address2: getSellerCustomer?.physicalAddress?.address2 || 'N.A.',
      address: formatAddress(getSellerCustomer?.physicalAddress) || 'N.A.',
      postcode: getSellerCustomer?.postalCode || 'N.A.',
      city: getSellerCustomer?.cityName || 'N.A.',
      state: getSellerCustomer?.stateDetails?.name || 'N.A.',
      country: Strings.INDIA,
      stateCode: getSellerCustomer?.stateDetails?.stateCode,
    };
    setPhysicalAddressState(physicalAddress as PhysicalAddress);
  }, [getSellerCustomer]);

  useEffect(() => {
    const mainShippingAddress = {
      address1: getSellerCustomer?.shippingAddress?.shippingAddress1,
      address2: getSellerCustomer?.shippingAddress?.shippingAddress2,
    };
    const shippingAddress = {
      address1: mainShippingAddress?.address1 || 'N.A.',
      address2: mainShippingAddress?.address2 || 'N.A.',
      shippingAddress: formatAddress(mainShippingAddress) || 'N.A.',
      shippingPostcode: getSellerCustomer?.shippingAddress?.pincode || 'N.A.',
      shippingCity: getSellerCustomer?.shippingAddress?.city || 'N.A.',
      shippingState: getSellerCustomer?.shippingAddress?.state || 'N.A.',
      state: getSellerCustomer?.shippingAddress?.state || 'N.A.',
      country: Strings.INDIA,
      stateCode: getSellerCustomer?.stateDetails?.stateCode,
    };
    setShippingAddressState(shippingAddress as ShippingAddress);
    setOriginalShippingAddress(shippingAddress as ShippingAddress);
  }, [getSellerCustomer, setShippingAddressState, setOriginalShippingAddress]);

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
        address1: physicalAddressState?.address1,
        address2: physicalAddressState?.address2,
        state: String(physicalAddressState?.state),
        stateCode: physicalAddressState?.stateCode,
      });
    } else if (!isAddressSame) {
      setShippingAddressState(originalShippingAddress);
    }
  }, [isAddressSame, physicalAddressState, originalShippingAddress]);

  const commonPhysicalAddressDetails = [
    {
      label: Strings.PIN_CODE,
      value: physicalAddressState?.postcode,
      field: FirmDetailsErrorKeys.POST_CODE,
      maxLength: 6,
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [pincodeValidate],
    },
    {
      label: Strings.CITY,
      value: physicalAddressState?.city,
      field: FirmDetailsErrorKeys.CITY,
    },
    {
      label: Strings.STATE,
      value: physicalAddressState?.state,
      field: FirmDetailsErrorKeys.STATE,
    },
  ];

  //physicalAddressDetails
  const physicalAddressDetails = editPhysicalAddress
    ? [
        {
          label: Strings.ADDRESS1,
          value: physicalAddressState?.address1,
          field: FirmDetailsErrorKeys.ADDRESS1,
        },
        {
          label: Strings.ADDRESS2,
          value: physicalAddressState?.address2,
          field: FirmDetailsErrorKeys.ADDRESS2,
        },
        ...commonPhysicalAddressDetails,
      ]
    : [
        {
          icon: <SVGS.FirmAddress />,
          label: Strings.ADDRESS,
          value: physicalAddressState?.address,
          field: FirmDetailsErrorKeys.ADDRESS,
        },
        ...commonPhysicalAddressDetails,
      ];

  const commonShippingAddressDetails = [
    {
      label: Strings.PIN_CODE,
      value: shippingAddressState?.shippingPostcode,
      field: FirmDetailsErrorKeys.SHIPPING_POST,
      maxLength: 6,
      keyboardType: InputKeyboardType.PHONE,
      validationRules: [pincodeValidate],
    },
    {
      label: Strings.CITY,
      value: shippingAddressState?.shippingCity,
      field: FirmDetailsErrorKeys.SHIPPING_CITY,
    },
    {
      label: Strings.STATE,
      value: shippingAddressState?.shippingState,
      field: FirmDetailsErrorKeys.STATE,
    },
  ];

  //shippingAddressDetails
  const shippingAddressDetails = editShippingAddress
    ? [
        {
          label: Strings.ADDRESS1,
          value: shippingAddressState?.address1,
          field: FirmDetailsErrorKeys.ADDRESS1,
        },
        {
          label: Strings.ADDRESS2,
          value: shippingAddressState?.address2,
          field: FirmDetailsErrorKeys.ADDRESS2,
        },
        ...commonShippingAddressDetails,
      ]
    : [
        {
          icon: <SVGS.FirmAddress />,
          label: Strings.ADDRESS,
          value: shippingAddressState?.shippingAddress,
          field: FirmDetailsErrorKeys.ADDRESS,
        },
        ...commonShippingAddressDetails,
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
      loading: showLoaderState?.physicalLoader,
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
      loading: showLoaderState?.shippingLoader,
    },
  ];

  const onSaveDetails = (updatedData: any, title: string) => {
    let addressData;
    if (title === Strings.PHYSICAL_ADDRESS) {
      dispatch(
        updateShowLoaderState({
          key: 'physicalLoader',
          value: true,
        }),
      );
      const selectedState = statesList.find(
        (state) => state.name === updatedData.state,
      );
      const mainShippingAddress = {
        address1: getSellerCustomer?.shippingAddress?.shippingAddress1,
        address2: getSellerCustomer?.shippingAddress?.shippingAddress2,
      };
      addressData = {
        address: updatedData.address,
        postcode: updatedData.postcode,
        city: updatedData.city,
        state: updatedData.state,
        country: Strings.INDIA,
        physicalAddress: {
          address1: updatedData.address1,
          address2: updatedData.address2,
        },
        stateCode: selectedState?.stateCode,
        physicalShippingAddress: {
          address1: mainShippingAddress?.address1 || '',
          address2: mainShippingAddress?.address2 || '',
        },
        shippingAddress: formatAddress(mainShippingAddress) || '',
        shippingPostcode: getSellerCustomer?.shippingAddress?.pincode || '',
        shippingCity: getSellerCustomer?.shippingAddress?.city || '',
        shippingState: getSellerCustomer?.shippingAddress?.state || '',
      };
    } else if (title === Strings.SHIPPING_ADDRESS) {
      dispatch(
        updateShowLoaderState({
          key: 'shippingLoader',
          value: true,
        }),
      );
      addressData = {
        physicalAddress: {
          address1: getSellerCustomer?.physicalAddress?.address1 || '',
          address2: getSellerCustomer?.physicalAddress?.address2 || '',
        },
        address: formatAddress(getSellerCustomer?.physicalAddress) || '',
        postcode: getSellerCustomer?.postalCode || '',
        city: getSellerCustomer?.cityName || '',
        state: getSellerCustomer?.stateDetails?.name || '',
        country: Strings.INDIA,
        shippingAddress: updatedData.shippingAddress,
        shippingPostcode: updatedData.shippingPostcode,
        shippingCity: updatedData.shippingCity,
        shippingState: updatedData.state,
        physicalShippingAddress: {
          address1: updatedData.address1,
          address2: updatedData.address2,
        },
        stateCode: getSellerCustomer?.stateDetails?.stateCode,
      };
    }
    onAddressSaveDetails?.({
      ...addressData,
    });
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
            setFieldState={section.setFieldState}
            title={section.title}
            buttonTitle={section.buttonTitle}
            state={section.state}
            condition={[Strings.PIN_CODE, Strings.CITY]}
            requireCheck={section.requireCheck}
            isAddressSame={section.isAddressSame}
            onCheckPress={handleIsAddressSameChange}
            statesList={statesList}
            loading={section.loading}
            onValidateError={onValidateError}
            errors={errors}
          />
        ))}
      </ScrollView>
    </View>
  );
};
