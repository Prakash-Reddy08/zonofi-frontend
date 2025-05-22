import { useEffect, useCallback } from 'react';
import {
  CreateCustomerRequest,
  getSellerCustomerDetail,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
  dispatch,
  updateSellerCustomerDetails,
  showToast,
  useLazyGetDivisionsQuery,
  updateSelectedCfaWithDivisions,
  updateShowDivisionIdsData,
  updateShowLoaderState,
  getCurrentChannel,
  store,
  ErrorVariants,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isNull, isUndefined } from 'lodash';
import { Strings } from '../../constants';
import { useGetIsUserPermitted } from '../get-is-user-permitted';

const firmList = [
  { key: 'first', title: Strings.DETAILS },
  { key: 'second', title: Strings.ADDRESS },
  { key: 'third', title: Strings.CFA_DIVISION },
];

export const useCustomerFirmDetails = (inviteId?: string) => {
  const isUserAllowedToEditCustomer = useGetIsUserPermitted(['customer_write']);
  const channel = getCurrentChannel(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const getCustomer = useAppSelector(getSellerCustomerDetail);
  const { customerId } = channel || {};

  const [updateCustomerAPI, updateCustomerResponse] =
    useOrgsUpdateCustomersMutation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [divisionsAPI] = useLazyGetDivisionsQuery();

  const { cfa = [] } = getCustomer ?? {};

  useEffect(() => {
    getCustomerDetailsApi();
    divisionsAPI({
      workspaceId,
    });
  }, []);

  useEffect(() => {
    if (!isEmpty(cfa)) {
      //@ts-ignore
      dispatch(updateShowDivisionIdsData({ items: cfa }));
      dispatch(
        updateSelectedCfaWithDivisions({
          cfaList: cfa,
          type: 'batch',
        })
      );
    }
  }, [cfa]);

  const getCustomerDetailsApi = () => {
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: isEmpty(inviteId) ? String(customerId) : String(inviteId),
      includeInactive: true,
      includeCFA: true,
    })
      .unwrap()
      .then((data) => {
        dispatch(updateShowLoaderState({ resetAll: true }));
        dispatch(updateSellerCustomerDetails(data));
      });
  };

  useEffect(() => {
    if (updateCustomerResponse.isSuccess && updateCustomerResponse.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CUSTOMER_EDITED,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      getCustomerDetailsApi();
    } else if (updateCustomerResponse.isError) {
      dispatch(updateShowLoaderState({ resetAll: true }));
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updateCustomerResponse]);

  const handleSavePress = useCallback(
    (data: any, section?: 'savecfa' | 'removecfa') => {
      function isValidValue(value: any): boolean {
        return (
          !isEmpty(value) &&
          value !== 'N.A.' &&
          !isNull(value) &&
          !isUndefined(value) &&
          value !== 0
        );
      }

      const newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId,
        phone: isValidValue(data?.companyPhone1)
          ? '091' + String(data.companyPhone1)
          : String(getCustomer?.invite?.phone),
        ...(isValidValue(data?.companyPhone2)
          ? { phone2: '091' + data.companyPhone2 }
          : isValidValue(getCustomer?.invite?.phone2)
          ? { phone2: getCustomer?.invite?.phone2 }
          : {}),
        inviteId: String(getCustomer?.inviteId) || String(customerId),
        customerDetails: {
          ...(isValidValue(data?.spaceName) && { name: data.spaceName }),
          ...(isValidValue(data?.companyName) && {
            companyName: data.companyName,
          }),
          ...(isValidValue(data?.companyPhone1) && {
            telephone: '091' + data.companyPhone1,
          }),
          ...(isValidValue(data?.companyEmail) && { email: data.companyEmail }),
          ...(isValidValue(data?.cstnumber) && { CSTNumber: data.cstnumber }),
          ...(isValidValue(data?.gstin) && { gstin: data.gstin }),
          ...(isValidValue(data?.customerCode) && {
            distributorCode: data.customerCode.toUpperCase(),
          }),
          ...(isValidValue(data?.postcode) && { postalCode: data.postcode }),
          ...(isValidValue(data?.stateCode) && { stateCode: data.stateCode }),
          ...(isValidValue(data?.city) && { cityName: data.city }),
          ...(isValidValue(data?.physicalAddress?.address1) ||
          isValidValue(data?.physicalAddress?.address2)
            ? {
                physicalAddress: {
                  ...(isValidValue(data?.physicalAddress?.address1) && {
                    address1: data.physicalAddress.address1,
                  }),
                  ...(isValidValue(data?.physicalAddress?.address2) && {
                    address2: data.physicalAddress.address2,
                  }),
                },
              }
            : {}),
          shippingAddress: {
            countryCode: 'IN',
            ...(isValidValue(data?.physicalShippingAddress?.address1) && {
              shippingAddress1: data.physicalShippingAddress.address1,
            }),
            ...(isValidValue(data?.physicalShippingAddress?.address2) && {
              shippingAddress2: data.physicalShippingAddress.address2,
            }),
            ...(isValidValue(data?.shippingCity) && {
              city: data.shippingCity,
            }),
            ...(isValidValue(data?.shippingState) && {
              state: data.shippingState,
            }),
            ...(isValidValue(data?.shippingPostcode) && {
              pincode: data.shippingPostcode,
            }),
          },
        },
        ...(section === 'savecfa' || section === 'removecfa'
          ? { cfa: data }
          : {}),
      };

      updateCustomerAPI({
        workspaceId: workspaceId,
        body: newCustomer,
        inviteId: String(getCustomer?.inviteId) || String(customerId),
      });

      // dispatch(updateShowLoaderState({ resetAll: true }));
    },
    [updateCustomerAPI, getCustomer]
  );

  return {
    firmList,
    isUserAllowedToEditCustomer,
    handleSavePress,
  };
};
