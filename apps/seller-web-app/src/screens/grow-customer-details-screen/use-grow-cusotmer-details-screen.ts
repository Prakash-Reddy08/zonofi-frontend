import { useEffect, useRef, useState } from 'react';
import './grow-customer-details-screen.scss';
import { ALL_ROUTES } from '@zonofi/shared';
import {
  CreateCustomerRequest,
  CustomerSearchResponse,
  MultiToastType,
  addAllCustomerContacts,
  clearCustomerContacts,
  dispatch,
  getCustomerContactData,
  getSaveTrigger,
  getWorkspaceId,
  resetSaveTrigger,
  updateActionToastData,
  updateWaConfig,
  useAppSelector,
  useInActiveCustomerMutation,
  useLazyGetWhatsappConfigQuery,
  useLazySearchCustomerQuery,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';

export const useGrowCustomerDetailsScreen = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const customerId = params?.get('id');
  const location = useLocation();
  const selectedPath = location?.pathname
    ?.split('/customer')?.[0]
    ?.split('/')
    .filter(Boolean)
    .pop();

  const workspaceId = useAppSelector(getWorkspaceId);
  const previousTimestamp = useRef(0);

  const [customerData, setCustomerData] = useState<CustomerSearchResponse>();
  const [conversationId, setConversationId] = useState<string>('');
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>([]);
  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);

  const [tab, setTab] = useState<number>(0);

  const [getCustomerDetailsAPI, getCustomerDetailsAPIResponse] =
    useLazySearchCustomerQuery();
  const [updateCustomerAPI, updateCustomerAPIResponse] =
    useOrgsUpdateCustomersMutation();
  const [toggleCustomerStatusAPI, toggleCustomerStatusAPIResponse] =
    useInActiveCustomerMutation();
  const [getWaConfig, getWaConfigResponse] = useLazyGetWhatsappConfigQuery();

  const getCustomerContactsDetails = useAppSelector(getCustomerContactData);
  const saveTrigger = useAppSelector(getSaveTrigger);

  const handleAddSegment = () => {
    setSegmentDrawerType?.('assign');
    setTab?.(1);
  };

  const handleAddRoutes = () => {
    setSegmentDrawerType?.('assign');
    setTab?.(0);
  };

  const handleRemoveSegment = () => {
    setSegmentDrawerType?.('remove');
    setTab?.(1);
  };

  const handleRemoveRoutes = () => {
    setSegmentDrawerType?.('remove');
    setTab?.(0);
  };

  const onCloseSegmentDrawer = () => {
    setSegmentDrawerType?.(null);
    setTab?.(0);
  };

  console.log('customerData from useGrowCustomerDetailsScreen: ', customerData);

  const onSave = (showShippingAddress?: boolean) => {
    let physicalAddress = { ...customerData?.physicalAddress };

    // Object.keys(customerData?.physicalAddress)?.forEach((key) => {
    //   if (customerData?.physicalAddress[key]) {
    //     physicalAddress[key] = customerData?.physicalAddress[key];
    //   }
    // });
    const contactsDetails = getCustomerContactsDetails?.map((each) => {
      return {
        ...(!each?.new ? { id: each?.id } : {}),
        email: each?.email,
        mobile: each?.mobile,
        name: each?.name ?? each?.displayName ?? each?.profileName,
        displayName: each?.displayName,
        profileName: each?.profileName,
        communicationPreferences: each?.communicationPreferences,
      };
    });

    let updatedCustomer: CreateCustomerRequest = {
      senderWorkspaceId: workspaceId,
      phone: customerData?.invite?.phone,
      inviteId: customerData?.inviteId,
      contacts: contactsDetails,
      customerDetails: {
        name: customerData?.name,
        companyName: customerData?.companyName,
        telephone: customerData?.telephone,
        email: customerData?.email,
        customerCode: customerData?.distributorCode,
        physicalAddress:
          Object.keys(physicalAddress)?.length !== 0
            ? physicalAddress
            : undefined,
        stateDetails: customerData?.stateDetails,
        stateCode: customerData?.stateCode,
        shippingAddress: customerData?.shippingAddress,
        postalCode: customerData?.postalCode,
        languageCode: customerData?.languageCode,
        countryId: customerData?.countryId,
        cityName: customerData?.cityName,
        city: customerData?.city,
        gstin: customerData?.gstin,
        CSTNumber: customerData?.CSTNumber,
        grossCreditLimit: !isEmpty(customerData?.grossCreditLimit)
          ? Number(customerData?.grossCreditLimit)
          : undefined,
        creditLimitPeriod: !isEmpty(customerData?.creditLimitPeriod)
          ? Number(customerData?.creditLimitPeriod)
          : undefined,
      },
    };

    console.log('updatedCustomer: ', updatedCustomer);

    if (showShippingAddress) {
      setShippingAddressSameAsPhysical();
    }

    console.log('updatedAddress : ', {
      shippingAddress: updatedCustomer?.customerDetails?.shippingAddress,
    });

    updateCustomerAPI({
      workspaceId: workspaceId,
      inviteId: customerId,
      body: {
        ...updatedCustomer,
      },
    });

    toggleCustomerStatusAPI({
      isActive: customerData?.invite?.isActive,
      workspaceId: customerData?.inviteId,
    });
  };

  const onBack = () => {
    navigate(ALL_ROUTES.GROW_DASHBOARD.method(selectedPath));
  };

  const updateCustomerDetails = (key: string, val: any, key2?: string) => {
    console.log('key, val, key2', { key, val, key2 });
    setCustomerData((prevData) => {
      if (key2) {
        if (key2 === 'address1' || key2 === 'address2') {
          let x = {
            ...prevData,
            physicalAddress: {
              ...prevData?.physicalAddress,
              [key]: val?.length !== 0 ? val : '',
            },
          };
          if (Object?.keys(x?.physicalAddress)?.length === 0) {
            x = {
              ...x,
              physicalAddress: undefined,
            };
          }
          return {
            ...x,
          };
        } else {
          let fields = key2.split('.');
          if (fields?.length > 1) {
            return {
              ...prevData,
              [fields[0]]: {
                ...prevData[fields[0]],
                [fields[1]]: val,
              },
            };
          }
          return {
            ...prevData,
            [key2]: { ...prevData[key2], [key]: val },
          };
        }
      } else {
        return {
          ...prevData,
          [key]: val,
        };
      }
    });
  };

  const setShippingAddressSameAsPhysical = () => {
    setCustomerData((prevData) => {
      return {
        ...prevData,
        shippingAddress: {
          ...prevData?.shippingAddress,
          city: prevData?.city,
          countryCode: prevData?.shippingAddress?.countryCode,
          pincode: prevData?.postalCode,
          state: prevData?.stateDetails?.name,
          shippingAddress1: prevData?.physicalAddress?.address1 ?? '',
          shippingAddress2: prevData?.physicalAddress?.address2 ?? '',
        },
      };
    });
  };

  const matchPhysicalAndShippingAddress = (
    customerData: CustomerSearchResponse
  ) => {
    const shippingAddress = {
      address: customerData?.shippingAddress?.shippingAddress1,
      city: customerData?.shippingAddress?.city,
      state: customerData?.shippingAddress?.state,
      pincode: customerData?.shippingAddress?.pincode,
      country: customerData?.shippingAddress?.countryCode,
    };

    const physicalAddress = {
      address: customerData?.physicalAddress?.address1,
      city: customerData?.cityName,
      state: customerData?.stateDetails.name,
      pincode: customerData?.postalCode,
      country: customerData?.countryCode,
    };

    return JSON.stringify(shippingAddress) === JSON.stringify(physicalAddress);
  };

  const callCustomerDetails = () => {
    getCustomerDetailsAPI({
      workspaceId: workspaceId,
      inviteId: customerId,
      includeInactive: true,
      includeCFA: false,
      includeTeamMembers: true,
    });
  };

  useEffect(() => {
    getWaConfig({ sellerWorkspaceId: workspaceId });
  }, []);
  useEffect(() => {
    if (
      saveTrigger?.shouldSave &&
      saveTrigger?.timestamp !== previousTimestamp.current
    ) {
      previousTimestamp.current = saveTrigger.timestamp;
      dispatch(resetSaveTrigger()); // Reset first so duplicate effect run won't call onSave again
      onSave();
    }
  }, [saveTrigger]);

  useEffect(() => {
    if (getWaConfigResponse.isSuccess && getWaConfigResponse.data) {
      dispatch(updateWaConfig(getWaConfigResponse.data));
    }
  }, [getWaConfigResponse]);

  useEffect(() => {
    if (customerId) {
      // Clear previous lead's contacts so we don't show them while loading the new lead
      dispatch(clearCustomerContacts());
      callCustomerDetails();
    }
  }, [customerId]);

  useEffect(() => {
    if (
      getCustomerDetailsAPIResponse?.isSuccess &&
      getCustomerDetailsAPIResponse?.data?.inviteId === customerId
    ) {
      const customerContactList =
        getCustomerDetailsAPIResponse?.data?.contacts
          ?.filter(
            (item) =>
              item?.mobile !== getCustomerDetailsAPIResponse?.data?.telephone
          )
          ?.map((item) => ({
            id: item.id,
            email: item.email,
            mobile: item.mobile,
            name: item.name ?? item.displayName ?? item.profileName ?? '',
            displayName: item.displayName,
            profileName: item.profileName,
            communicationPreferences: item.communicationPreferences ?? [],
            new: false,
          })) ?? [];
      // Preserve contacts added locally (new: true) that are not already in the API response (avoid duplicates)
      const newContacts =
        getCustomerContactsDetails?.filter((c) => c?.new === true) ?? [];
      const newContactsToAdd = newContacts.filter(
        (nc) =>
          !customerContactList.some(
            (c) => c?.mobile && nc?.mobile && c.mobile === nc.mobile
          )
      );
      dispatch(
        addAllCustomerContacts([...customerContactList, ...newContactsToAdd])
      );
      setCustomerData({
        ...getCustomerDetailsAPIResponse?.data,
        stateDetails: {
          name: getCustomerDetailsAPIResponse?.data?.stateDetails?.name || '',
          stateCode:
            getCustomerDetailsAPIResponse?.data?.stateDetails?.stateCode || '',
          id: getCustomerDetailsAPIResponse?.data?.stateDetails?.id || '',
          isoCode:
            getCustomerDetailsAPIResponse?.data?.stateDetails?.isoCode || '',
          gstStateCode:
            getCustomerDetailsAPIResponse?.data?.stateDetails?.gstStateCode ||
            '',
          createdDate:
            getCustomerDetailsAPIResponse?.data?.stateDetails?.createdDate ||
            '',
          updatedDate:
            getCustomerDetailsAPIResponse?.data?.stateDetails?.updatedDate ||
            '',
        },
      });
      const segmentIds = getCustomerDetailsAPIResponse?.data?.segments?.map(
        (item: any) => item?.id
      );
      const routeIds = getCustomerDetailsAPIResponse?.data?.routes?.map(
        (item: any) => item?.id
      );
      console.log('selectedSegmentIds : ', {
        segmentIds,
        routeIds,
      });
      setSelectedRoutes([...routeIds]);
      setSelectedSegments([...segmentIds]);
    }
  }, [getCustomerDetailsAPIResponse]);

  useEffect(() => {
    if (
      updateCustomerAPIResponse?.isSuccess &&
      toggleCustomerStatusAPIResponse?.isSuccess
    ) {
      callCustomerDetails();
    }
  }, [updateCustomerAPIResponse, toggleCustomerStatusAPIResponse]);

  useEffect(() => {
    if (updateCustomerAPIResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Failed to updated customer details',
          description: `${
            (updateCustomerAPIResponse?.error as any)?.data?.message ||
            'Something went wrong!'
          }`,
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [updateCustomerAPIResponse]);

  return {
    onBack,
    onSave,
    customerData,
    getCustomerDetailsAPIResponse,
    updateCustomerDetails,
    updateCustomerAPIResponse,
    toggleCustomerStatusAPIResponse,
    conversationId,
    setConversationId,
    setShippingAddressSameAsPhysical,
    refreshCustomerData: callCustomerDetails,
    segmentDrawerType,
    tab,
    setTab,
    onAddSegment: handleAddSegment,
    onAddRoutes: handleAddRoutes,
    onRemoveSegment: handleRemoveSegment,
    onRemoveRoute: handleRemoveRoutes,
    onCloseSegmentDrawer,
    selectedRoutes,
    selectedSegments,
  };
};
