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
import moment from 'moment';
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
    (section: 'details' | 'address' | 'savecfa' | 'removecfa', data: any) => {
      const handleValue = (value: string) => (value === 'N.A.' ? '' : value);
      const AvailableCfaData =
        getCustomer?.cfa?.map((cfaData) => ({
          cfaCode: cfaData?.cfaCode,
          divisionCodes: cfaData?.divisions?.map((division) => ({
            code: division?.code,
          })),
        })) ?? [];

      const newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId,
        phone:
          section === 'details'
            ? '091' + handleValue(data.companyPhone1)
            : (getCustomer?.invite?.phone as string),
        ...(section === 'details'
          ? !isEmpty(data.companyPhone2) && data.companyPhone2 !== 'N.A.'
            ? { phone2: '091' + handleValue(data.companyPhone2) }
            : {}
          : !isEmpty(getCustomer?.invite?.phone2)
          ? { phone2: getCustomer?.invite?.phone2 }
          : {}),
        inviteId: String(getCustomer?.inviteId) || String(customerId),
        customerDetails: {
          ...(section === 'details'
            ? {
                name: handleValue(data.spaceName),
                companyName: handleValue(data.companyName),
                telephone: '091' + handleValue(data.companyPhone1),
                email: handleValue(data.companyEmail),
                CSTNumber: handleValue(data.cstnumber),
                gstin: handleValue(data.gstin),
                dlNumber: handleValue(data.dlNumber),
                dlExpiry: handleValue(data.dlExpiry),
                distributorCode: handleValue(data.customerCode.toUpperCase()),
              }
            : {
                name: getCustomer?.name as string,
                companyName: getCustomer?.companyName as string,
                telephone: isNull(getCustomer?.telephone)
                  ? getCustomer?.invite?.phone
                  : getCustomer?.telephone,
                email: (getCustomer?.email as string) ?? '',
                CSTNumber: getCustomer?.CSTNumber ?? '',
                gstin: getCustomer?.gstin ?? '',
                ...(!isEmpty(getCustomer?.dlNumber)
                  ? { dlNumber: getCustomer?.dlNumber }
                  : {}),
                ...(!isEmpty(getCustomer?.dlExpiry) &&
                !isNull(getCustomer?.dlExpiry) &&
                !isUndefined(getCustomer?.dlExpiry)
                  ? {
                      dlExpiry: moment(getCustomer?.dlExpiry).format(
                        'YYYY-MM-DD'
                      ),
                    }
                  : {}),
                distributorCode:
                  getCustomer?.distributorCode.toUpperCase() ?? '',
              }),
          id: getCustomer?.id,
          inviteId: getCustomer?.inviteId,
          ...(section === 'address'
            ? {
                physicalAddress: {
                  address1: handleValue(data.physicalAddress.address1),
                  address2: handleValue(data.physicalAddress.address2),
                },
                shippingAddress: {
                  shippingAddress1: handleValue(
                    data.physicalShippingAddress.address1
                  ),
                  shippingAddress2: handleValue(
                    data.physicalShippingAddress.address2
                  ),
                  city: handleValue(data.shippingCity),
                  state: handleValue(data.shippingState),
                  countryCode: 'IN',
                  pincode: handleValue(data.shippingPostcode),
                },
                postalCode: handleValue(data.postcode),
                stateCode: handleValue(data?.stateCode),
                countryCode: 'IN',
                cityName: handleValue(data.city),
              }
            : {
                physicalAddress: {
                  address1: getCustomer?.physicalAddress?.address1 ?? '',
                  address2: getCustomer?.physicalAddress?.address2 ?? '',
                },
                shippingAddress: {
                  shippingAddress1:
                    getCustomer?.shippingAddress?.shippingAddress1 ?? '',
                  shippingAddress2:
                    getCustomer?.shippingAddress?.shippingAddress2 ?? '',
                  city: getCustomer?.cityName ?? '',
                  state: (getCustomer?.stateDetails?.name as string) ?? '',
                  countryCode: 'IN',
                  pincode: getCustomer?.postalCode ?? '',
                },
                postalCode: getCustomer?.postalCode ?? '',
                stateCode:
                  (getCustomer?.stateDetails?.stateCode as string) ?? '',
                countryCode: 'IN',
                cityName: getCustomer?.cityName ?? '',
              }),
          grossCreditLimit: Number(getCustomer?.grossCreditLimit),
          creditLimitPeriod: Number(getCustomer?.creditLimitPeriod),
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
