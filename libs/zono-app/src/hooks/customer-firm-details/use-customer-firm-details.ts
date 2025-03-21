import { useEffect, useCallback } from 'react';
import {
  CreateCustomerRequest,
  getSellerCustomerDetail,
  getWorkspaceId,
  useAppSelector,
  useCreateCustomerMutation,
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
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const { customerId } = channel || {};

  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [divisionsAPI] = useLazyGetDivisionsQuery();

  const { cfa = [] } = getSellerCustomer ?? {};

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
      inviteId: isEmpty(inviteId) ? String(customerId) : inviteId,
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
    if (createCustomerAPIResponse.isSuccess && createCustomerAPIResponse.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CUSTOMER_EDITED,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      getCustomerDetailsApi();
    } else if (createCustomerAPIResponse.isError) {
      dispatch(updateShowLoaderState({ resetAll: true }));
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createCustomerAPIResponse.error?.data?.message,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createCustomerAPIResponse]);

  const handleSavePress = useCallback(
    (section: 'details' | 'address' | 'savecfa' | 'removecfa', data: any) => {
      const handleValue = (value: string) => (value === 'N.A.' ? '' : value);
      const AvailableCfaData =
        getSellerCustomer?.cfa?.map((cfaData) => ({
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
            : (getSellerCustomer?.invite?.phone as string),
        ...(section === 'details'
          ? !isEmpty(data.companyPhone2)
            ? { phone2: '091' + handleValue(data.companyPhone2) }
            : {}
          : !isEmpty(getSellerCustomer?.invite?.phone2)
          ? { phone2: getSellerCustomer?.invite?.phone2 }
          : {}),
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
                name: getSellerCustomer?.name as string,
                companyName: getSellerCustomer?.companyName as string,
                telephone: isNull(getSellerCustomer?.telephone)
                  ? getSellerCustomer?.invite?.phone
                  : getSellerCustomer?.telephone,
                email: (getSellerCustomer?.email as string) ?? '',
                CSTNumber: getSellerCustomer?.CSTNumber ?? '',
                gstin: getSellerCustomer?.gstin ?? '',
                ...(!isEmpty(getSellerCustomer?.dlNumber)
                  ? { dlNumber: getSellerCustomer?.dlNumber }
                  : {}),
                ...(!isEmpty(getSellerCustomer?.dlExpiry) &&
                !isNull(getSellerCustomer?.dlExpiry) &&
                !isUndefined(getSellerCustomer?.dlExpiry)
                  ? {
                      dlExpiry: moment(getSellerCustomer?.dlExpiry).format(
                        'YYYY-MM-DD'
                      ),
                    }
                  : {}),
                distributorCode:
                  getSellerCustomer?.distributorCode.toUpperCase() ?? '',
              }),
          id: getSellerCustomer?.id,
          inviteId: getSellerCustomer?.inviteId,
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
                  address1: getSellerCustomer?.physicalAddress?.address1 ?? '',
                  address2: getSellerCustomer?.physicalAddress?.address2 ?? '',
                },
                shippingAddress: {
                  shippingAddress1:
                    getSellerCustomer?.shippingAddress?.shippingAddress1 ?? '',
                  shippingAddress2:
                    getSellerCustomer?.shippingAddress?.shippingAddress2 ?? '',
                  city: getSellerCustomer?.cityName ?? '',
                  state:
                    (getSellerCustomer?.stateDetails?.name as string) ?? '',
                  countryCode: 'IN',
                  pincode: getSellerCustomer?.postalCode ?? '',
                },
                postalCode: getSellerCustomer?.postalCode ?? '',
                stateCode:
                  (getSellerCustomer?.stateDetails?.stateCode as string) ?? '',
                countryCode: 'IN',
                cityName: getSellerCustomer?.cityName ?? '',
              }),
          grossCreditLimit: Number(getSellerCustomer?.grossCreditLimit),
          creditLimitPeriod: Number(getSellerCustomer?.creditLimitPeriod),
        },
        cfa:
          section === 'savecfa' || section === 'removecfa'
            ? data
            : AvailableCfaData,
      };
      if (isValidate(newCustomer)) {
        createCustomerAPI({
          workspaceId: workspaceId,
          body: newCustomer,
        });
      } else {
        dispatch(updateShowLoaderState({ resetAll: true }));
      }
    },
    [createCustomerAPI, getSellerCustomer, workspaceId]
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
