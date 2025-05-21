import { useEffect, useCallback } from 'react';
import {
  CreateCustomerRequest,
  getSellerCustomerDetail,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
  updateErrorMessage,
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
import { FirmDetailsFieldErrors, FirmDetailsErrorKeys } from '../../types';

const isValidPhone = (str: string) => {
  return /^\d{13}$/.test(str);
};

const isValidData = (str: string) => {
  const datePattern = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
  return datePattern.test(str);
};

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

  const setErrorMessage = (key: string, msg: string) => {
    dispatch(updateErrorMessage({ key, msg }));
    return false;
  };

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
      const AvailableCfaData =
        getCustomer?.cfa?.map((cfaData) => ({
          cfaCode: cfaData?.cfaCode,
          divisionCodes: cfaData?.divisions?.map((division) => ({
            code: division?.code,
          })),
        })) ?? [];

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
          name: isValidValue(data?.spaceName)
            ? data.spaceName
            : getCustomer?.name,
          companyName: isValidValue(data?.companyName)
            ? data.companyName
            : getCustomer?.companyName,
          ...(isValidValue(data?.companyPhone1)
            ? { telephone: '091' + data.companyPhone1 }
            : isValidValue(getCustomer?.telephone)
            ? { telephone: getCustomer?.invite?.phone }
            : { telephone: getCustomer?.telephone }),
          ...(isValidValue(data?.companyEmail)
            ? { email: data.companyEmail }
            : isValidValue(getCustomer?.email)
            ? { email: getCustomer?.email }
            : {}),
          ...(isValidValue(data?.cstnumber)
            ? { CSTNumber: data.cstnumber }
            : isValidValue(getCustomer?.CSTNumber)
            ? { CSTNumber: getCustomer?.CSTNumber }
            : {}),
          ...(isValidValue(data?.gstin)
            ? { gstin: data.gstin }
            : isValidValue(getCustomer?.gstin)
            ? { gstin: getCustomer?.gstin }
            : {}),
          ...(isValidValue(data?.customerCode)
            ? { distributorCode: data.customerCode.toUpperCase() }
            : isValidValue(getCustomer?.distributorCode)
            ? { distributorCode: getCustomer?.distributorCode.toUpperCase() }
            : {}),
          id: getCustomer?.id,
          inviteId: getCustomer?.inviteId,
          ...(isValidValue(data?.postcode)
            ? { postalCode: data.postcode }
            : isValidValue(getCustomer?.postalCode)
            ? { postalCode: getCustomer?.postalCode }
            : {}),
          countryCode: 'IN',
          ...(isValidValue(data?.stateCode)
            ? { stateCode: data.stateCode }
            : isValidValue(getCustomer?.stateDetails?.stateCode)
            ? { stateCode: getCustomer?.stateDetails?.stateCode }
            : {}),
          ...(isValidValue(data?.city)
            ? { cityName: data.city }
            : isValidValue(getCustomer?.cityName)
            ? { cityName: getCustomer?.cityName }
            : {}),
          ...(isValidValue(data?.physicalAddress?.address1) ||
          isValidValue(data.physicalAddress?.address2) ||
          isValidValue(getCustomer?.physicalAddress?.address1) ||
          isValidValue(getCustomer?.physicalAddress?.address2)
            ? {
                physicalAddress: {
                  ...(isValidValue(data?.physicalAddress?.address1)
                    ? { address1: data.physicalAddress.address1 }
                    : isValidValue(getCustomer?.physicalAddress?.address1)
                    ? { address1: getCustomer?.physicalAddress?.address1 }
                    : {}),
                  ...(isValidValue(data?.physicalAddress?.address2)
                    ? { address2: data.physicalAddress.address2 }
                    : isValidValue(getCustomer?.physicalAddress?.address2)
                    ? { address2: getCustomer?.physicalAddress?.address2 }
                    : {}),
                },
              }
            : {}),
          shippingAddress: {
            countryCode: 'IN',
            ...(isValidValue(data?.physicalShippingAddress?.address1)
              ? { shippingAddress1: data.physicalShippingAddress.address1 }
              : isValidValue(getCustomer?.shippingAddress?.shippingAddress1)
              ? {
                  shippingAddress1:
                    getCustomer?.shippingAddress?.shippingAddress1,
                }
              : {}),
            ...(isValidValue(data?.physicalShippingAddress?.address2)
              ? { shippingAddress2: data.physicalShippingAddress.address2 }
              : isValidValue(getCustomer?.shippingAddress?.shippingAddress2)
              ? {
                  shippingAddress2:
                    getCustomer?.shippingAddress?.shippingAddress2,
                }
              : {}),
            ...(isValidValue(data?.shippingCity)
              ? { city: data.shippingCity }
              : isValidValue(getCustomer?.cityName)
              ? { city: getCustomer?.cityName }
              : {}),
            ...(isValidValue(data?.shippingState)
              ? { state: data.shippingState }
              : isValidValue(getCustomer?.stateDetails?.name)
              ? { state: getCustomer?.stateDetails?.name }
              : {}),
            ...(isValidValue(data?.shippingPostcode)
              ? { pincode: data.shippingPostcode }
              : isValidValue(getCustomer?.postalCode)
              ? { pincode: getCustomer?.postalCode }
              : {}),
          },
          ...(isValidValue(getCustomer?.grossCreditLimit)
            ? { grossCreditLimit: Number(getCustomer?.grossCreditLimit) }
            : {}),
          ...(isValidValue(getCustomer?.creditLimitPeriod)
            ? { creditLimitPeriod: Number(getCustomer?.creditLimitPeriod) }
            : {}),
        },
        cfa:
          section === 'savecfa' || section === 'removecfa'
            ? data
            : AvailableCfaData,
      };
      if (isValidate(newCustomer)) {
        updateCustomerAPI({
          workspaceId: workspaceId,
          body: newCustomer,
          inviteId: String(getCustomer?.inviteId) || String(customerId),
        });
      } else {
        dispatch(updateShowLoaderState({ resetAll: true }));
      }
    },
    [updateCustomerAPI, getCustomer]
  );

  const isValidate = (newCustomer: CreateCustomerRequest) => {
    if (isEmpty(newCustomer.customerDetails.companyName)) {
      return setErrorMessage(
        FirmDetailsErrorKeys.COMPANY_NAME,
        FirmDetailsFieldErrors.NAME_EMPTY
      );
    } else if (isEmpty(newCustomer.customerDetails.name)) {
      return setErrorMessage(
        FirmDetailsErrorKeys.SPACE_NAME,
        FirmDetailsFieldErrors.CUSTOMER_NAME
      );
    } else if (isEmpty(newCustomer.customerDetails.distributorCode)) {
      return setErrorMessage(
        FirmDetailsErrorKeys.CUSTOMER_DETAILCODE,
        FirmDetailsFieldErrors.CUSTOMER_CODE
      );
    } else if (isEmpty(newCustomer.phone)) {
      return setErrorMessage(
        FirmDetailsErrorKeys.COMPANY_PHONE1,
        FirmDetailsFieldErrors.PHONE_EMPTY
      );
    } else if (!isValidPhone(newCustomer.phone)) {
      return setErrorMessage(
        FirmDetailsErrorKeys.COMPANY_PHONE1,
        FirmDetailsFieldErrors.PHONE_INVALID
      );
    } else if (
      !isEmpty(newCustomer.customerDetails.dlExpiry) &&
      !isValidData(newCustomer?.customerDetails?.dlExpiry as string)
    ) {
      return setErrorMessage(
        FirmDetailsErrorKeys.DLEXPIRY,
        FirmDetailsFieldErrors.DATE_INVALID
      );
    } else {
      return true;
    }
  };

  return {
    firmList,
    isUserAllowedToEditCustomer,
    handleSavePress,
  };
};
