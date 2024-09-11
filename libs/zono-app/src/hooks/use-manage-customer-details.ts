import { useCallback, useEffect } from 'react';
import {
  CreateCustomerRequest,
  ErrorVariants,
  dispatch,
  getSellerCustomerDetail,
  getWorkspaceId,
  showToast,
  updateErrorMessage,
  updateSelectedCfaWithDivisions,
  updateSellerCustomerDetails,
  updateShowLoaderState,
  useAppSelector,
  useCreateCustomerMutation,
  useLazyGetDivisionsQuery,
  useLazySearchCustomerQuery,
  updateShowDivisionIdsData,
  CustomerSearchResponse,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isNull, isUndefined } from 'lodash';
import { Strings } from '../constants';
import { FirmDetailsFieldErrors } from '../types';
import { useGetIsUserPermitted } from './get-is-user-permitted';
import moment from 'moment';

export const useCustomerManagement = () => {
  const isUserAllowedToEditCustomer = useGetIsUserPermitted(['customer_write']);
  const workspaceId = useAppSelector(getWorkspaceId);
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const { cfa } = getSellerCustomer ?? {};

  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [divisionsAPI] = useLazyGetDivisionsQuery();

  useEffect(() => {
    divisionsAPI({ workspaceId });
  }, []);

  useEffect(() => {
    if (!isEmpty(cfa)) {
      //@ts-ignore
      dispatch(updateShowDivisionIdsData({ items: cfa }));
      dispatch(updateSelectedCfaWithDivisions({ cfaList: cfa, type: 'batch' }));
    }
  }, [cfa]);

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
      getCustomerDetails({
        workspaceId,
        inviteId: String(getSellerCustomer?.inviteId),
        includeInactive: true,
        includeCFA: true,
      })
        .unwrap()
        .then((data: CustomerSearchResponse) => {
          dispatch(updateShowLoaderState({ resetAll: true }));
          dispatch(updateSellerCustomerDetails(data));
        });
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
  }, [createCustomerAPIResponse, workspaceId, getSellerCustomer]);

  const isValidCode = (str: string) => /^[A-Z0-9]+$/.test(str);
  const isValidPhone = (str: string) => /^\d{13}$/.test(str);

  const setErrorMessage = (key: string, msg: string) => {
    dispatch(updateErrorMessage({ key, msg }));
    return false;
  };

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
        createCustomerAPI({ workspaceId, body: newCustomer });
      }
    },
    [getSellerCustomer, workspaceId]
  );

  const isValidate = (newCustomer: CreateCustomerRequest) => {
    if (isEmpty(newCustomer.customerDetails.companyName)) {
      return setErrorMessage(
        Strings.COMPANY_NAME,
        FirmDetailsFieldErrors.NAME_EMPTY
      );
    } else if (isEmpty(newCustomer.customerDetails.name)) {
      return setErrorMessage(
        Strings.CUSTOMER_NAME_LABEL,
        FirmDetailsFieldErrors.CUSTOMER_NAME
      );
    } else if (isEmpty(newCustomer.customerDetails.distributorCode)) {
      return setErrorMessage(
        Strings.CUSTOMER_DETAILCODE,
        FirmDetailsFieldErrors.CUSTOMER_CODE
      );
    } else if (!isValidCode(newCustomer.customerDetails.distributorCode)) {
      return setErrorMessage(
        Strings.CUSTOMER_DETAILCODE,
        FirmDetailsFieldErrors.CUSTOMER_INVALID_CODE
      );
    } else if (isEmpty(newCustomer.phone)) {
      return setErrorMessage(
        Strings.COMPANY_PHONE1,
        FirmDetailsFieldErrors.PHONE_EMPTY
      );
    } else if (!isValidPhone(newCustomer.phone)) {
      return setErrorMessage(
        Strings.COMPANY_PHONE1,
        FirmDetailsFieldErrors.PHONE_INVALID
      );
    } else if (isEmpty(newCustomer.customerDetails.gstin)) {
      return setErrorMessage(Strings.GST_IN, FirmDetailsFieldErrors.GST_EMPTY);
    } else if (
      !isEmpty(newCustomer.customerDetails.postalCode) &&
      newCustomer.customerDetails.postalCode.length < 6
    ) {
      return setErrorMessage(
        Strings.POST_CODE,
        FirmDetailsFieldErrors.POST_INVALID
      );
    } else {
      return true;
    }
  };
  return {
    handleSavePress,
    isUserAllowedToEditCustomer,
  };
};
