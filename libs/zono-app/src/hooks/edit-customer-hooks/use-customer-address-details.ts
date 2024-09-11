import {
  State,
  dispatch,
  getCustomerLoaderState,
  getSellerCustomerDetail,
  updateShowLoaderState,
  useAppSelector,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import {
  InputKeyboardType,
  PhysicalAddress,
  ShippingAddress,
  Strings,
} from '@zonofi/zono-app';
import { useEffect, useState } from 'react';
import { formatAddress } from '../../helpers';
import { camelCase, startCase } from 'lodash';

interface UseCustomerAddressDetailsProps {
  onAddressSaveDetails: (item: any) => void;
}

export const useCustomerAddressDetails = ({
  onAddressSaveDetails,
}: UseCustomerAddressDetailsProps) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const showLoaderState = useAppSelector(getCustomerLoaderState);

  const [physicalAddressState, setPhysicalAddressState] =
    useState<PhysicalAddress>();
  const [shippingAddressState, setShippingAddressState] =
    useState<ShippingAddress>();
  const [originalShippingAddress, setOriginalShippingAddress] =
    useState<ShippingAddress>();

  const [editShippingAddress, setEditShippingAddress] = useState(false);
  const [editPhysicalAddress, setEditPhysicalAddress] = useState(false);

  const [isAddressSame, setIsAddressSame] = useState(false);
  const [statesList, setStatesList] = useState<State[]>([]);
  const [getStates, getStatesResponse] = useLazyGetAllStatesQuery();

  useEffect(() => {
    getStates();
  }, []);

  useEffect(() => {
    if (getStatesResponse.isSuccess && getStatesResponse.data) {
      setStatesList(getStatesResponse.data);
    }
  }, [getStatesResponse]);

  useEffect(() => {
    const physicalAddress = {
      address1: getSellerCustomer?.physicalAddress?.address1 || 'N.A.',
      address2: getSellerCustomer?.physicalAddress?.address2 || 'N.A.',
      address: formatAddress(getSellerCustomer?.physicalAddress) || 'N.A.',
      postcode: getSellerCustomer?.postalCode || 'N.A.',
      city: getSellerCustomer?.cityName || 'N.A.',
      state: getSellerCustomer?.stateDetails.name || 'N.A.',
      country: 'India',
      stateCode: getSellerCustomer?.stateDetails?.stateCode,
    };
    setPhysicalAddressState(physicalAddress);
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
      country: 'India',
      stateCode: getSellerCustomer?.stateDetails?.stateCode,
    };
    setShippingAddressState(shippingAddress);
    setOriginalShippingAddress(shippingAddress);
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
        state: physicalAddressState.state,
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
      field: Strings.POST_CODE,
      maxLength: 6,
      keyboardType: InputKeyboardType.PHONE,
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

  //physicalAddressDetails
  const physicalAddressDetails = editPhysicalAddress
    ? [
        {
          label: startCase(camelCase(Strings.ADDRESS1)),
          value: physicalAddressState?.address1,
          field: Strings.ADDRESS1,
        },
        {
          label: startCase(camelCase(Strings.ADDRESS2)),
          value: physicalAddressState?.address2,
          field: Strings.ADDRESS2,
        },
        ...commonPhysicalAddressDetails,
      ]
    : [
        {
          icon: 'FirmAddressIcon',
          label: Strings.ADDRESS,
          value: physicalAddressState?.address,
          field: Strings.ADDRESS.toLowerCase(),
        },
        ...commonPhysicalAddressDetails,
      ];

  const commonShippingAddressDetails = [
    {
      label: Strings.PIN_CODE,
      value: shippingAddressState?.shippingPostcode,
      field: Strings.SHIPPING_POSTCODE,
      maxLength: 6,
      keyboardType: InputKeyboardType.PHONE,
    },
    {
      label: Strings.CITY,
      value: shippingAddressState?.shippingCity,
      field: Strings.SHIPPING_CITY,
    },
    {
      label: Strings.STATE,
      value: shippingAddressState?.shippingState,
      field: Strings.STATE.toLowerCase(),
    },
  ];

  //shippingAddressDetails
  const shippingAddressDetails = editShippingAddress
    ? [
        {
          label: startCase(camelCase(Strings.ADDRESS1)),
          value: shippingAddressState?.address1,
          field: Strings.ADDRESS1,
        },
        {
          label: startCase(camelCase(Strings.ADDRESS2)),
          value: shippingAddressState?.address2,
          field: Strings.ADDRESS2,
        },
        ...commonShippingAddressDetails,
      ]
    : [
        {
          icon: 'FirmAddressIcon',
          label: Strings.ADDRESS,
          value: shippingAddressState?.shippingAddress,
          field: Strings.ADDRESS.toLowerCase(),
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
        })
      );
      const selectedState = statesList.find(
        (state) => state.name === updatedData.state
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
        country: 'India',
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
        })
      );
      addressData = {
        physicalAddress: {
          address1: getSellerCustomer?.physicalAddress?.address1 || '',
          address2: getSellerCustomer?.physicalAddress?.address2 || '',
        },
        address: formatAddress(getSellerCustomer?.physicalAddress) || '',
        postcode: getSellerCustomer?.postalCode || '',
        city: getSellerCustomer?.cityName || '',
        state: getSellerCustomer?.stateDetails.name || '',
        country: 'India',
        shippingAddress: updatedData.shippingAddress,
        shippingPostcode: updatedData.shippingPostcode,
        shippingCity: updatedData.shippingCity,
        shippingState: updatedData.state,
        physicalShippingAddress: {
          address1: updatedData.address1,
          address2: updatedData.address2,
        },
        stateCode: getSellerCustomer?.stateDetails.stateCode,
      };
    }
    onAddressSaveDetails?.({
      ...addressData,
    });
  };

  return { statesList, firmSections, handleIsAddressSameChange, onSaveDetails };
};
