import { useEffect, useMemo, useState } from 'react';
import { CountryObject, i18nService } from '@zonofi/i18n';
import {
  BeatPlanTypeEnum,
  dispatch,
  ErrorVariants,
  getCurrentCustomerLocation,
  getHasDefaultCfas,
  getHasDefaultDivision,
  getNonPeriodicBeatPlanInfo,
  getPeriodicBeatPlanInfo,
  getWorkspace,
  showToast,
  updateCurrentCustomerLocation,
  updateExtraDetails,
  updateNewCustomerPayload,
  useAppSelector,
  useCreateNewCustomerMutation,
  useLazyGetAllStatesQuery,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { camelCase, startCase } from 'lodash';
import { FIELD_OPS_ROUTES } from '../../../constants';
import { appendCountryCode } from '@zonofi/common/functions';
import { addCustomerModalGroupRef } from '../modals';
import { validateAddCustomerForm } from '../../helper';

const DEFAULT_FORM_DATA = {
  country: 'IN',
};

const customerDetails = [
  {
    key: 'firmName',
    label: 'Firm Name',
    placeholder: 'Enter Firm Name',
    required: true,
  },
  {
    key: 'customerName',
    label: 'Customer Name',
    placeholder: 'Enter Customer Name',
    required: true,
  },
  {
    key: 'mobileNumber',
    label: 'Mobile Number',
    placeholder: 'Enter Mobile Number',
    required: true,
    keyboard: 'number',
  },
  {
    key: 'customerCode',
    label: 'Customer Code',
    placeholder: 'Enter Customer Code',
    required: true,
  },
  {
    key: 'emailId',
    label: 'Email ID',
    placeholder: 'Enter Email ID',
    required: false,
  },
];

const addressDetails = [
  {
    key: 'address',
    label: 'Address',
    placeholder: 'Enter Address',
    required: true,
  },
  {
    key: 'pincode',
    label: 'Pincode',
    placeholder: 'Enter Pincode',
    required: false,
    keyboard: 'number',
  },
  {
    key: 'city',
    label: 'City',
    placeholder: 'Enter City',
    required: false,
  },
  {
    key: 'state',
    label: 'State',
    placeholder: 'Select State',
    required: false,
    type: 'dropdown',
  },
  {
    key: 'country',
    label: 'Country',
    placeholder: '',
    required: false,
    isDisable: true,
  },
];

export const useAddCustomer = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const hasDefaultCfas = useAppSelector(getHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getHasDefaultDivision);
  const nonPeriodicBeatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const periodicBeatPlanInfo = useAppSelector(getPeriodicBeatPlanInfo);
  const currentCustomerLocation = useAppSelector(getCurrentCustomerLocation);

  useEffect(() => {
    return () => {
      dispatch(updateCurrentCustomerLocation(undefined));
    };
  }, []);

  const [formData, setFormData] =
    useState<Record<string, string>>(DEFAULT_FORM_DATA);
  const [isSameAddress, setIsSameAddress] = useState(true);
  const [statesList, setStatesList] = useState<
    { label: string; value: string }[]
  >([]);
  const [showCountryListModal, setShowCountryListModal] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>({
    name: 'India',
    flag: '🇮🇳',
    code: 'IN',
    dial_code: '+91',
    currency_code: 'INR',
    time_zones: ['Asia/Kolkata'],
  });

  const [getStates] = useLazyGetAllStatesQuery();
  const [createCustomer, createCustomerResponse] =
    useCreateNewCustomerMutation();

  const requiredFields = useMemo(
    () => [
      ...customerDetails.filter((f) => f.required).map((f) => f.key),
      ...addressDetails.filter((f) => f.required).map((f) => f.key),
    ],
    [customerDetails, addressDetails]
  );

  const isFormValid = useMemo(
    () =>
      validateAddCustomerForm({
        formData,
        requiredFields,
        selectedCountryCode: selectedCountry.code,
      }),
    [formData, requiredFields, selectedCountry.code]
  );

  useEffect(() => {
    (async () => {
      const res = await getStates();
      const data =
        res?.data?.map((state: any) => ({
          label: startCase(camelCase(state.name)),
          value: startCase(camelCase(state.name)),
        })) ?? [];
      setStatesList(data);
    })();
  }, []);

  const onAddCustomerPress = () => {
    const fullAddress = [
      formData.address,
      formData.city,
      formData.pincode,
      formData.state,
    ]
      .filter(Boolean)
      .join(', ');

    dispatch(
      updateNewCustomerPayload({
        mobileNumber: formData.mobileNumber,
        customerName: formData.customerName,
        firmName: formData.firmName,
        customerCode: formData.customerCode,
        emailId: formData?.emailId || '',
        address: fullAddress,
        isSameAddress: isSameAddress,
      })
    );
    if (!hasDefaultCfas || !hasDefaultDivision) {
      navigate(FIELD_OPS_ROUTES.ADD_CFA);
      return;
    }

    createCustomer({
      senderWorkspaceId: workspace?.id,
      phone: appendCountryCode(formData.mobileNumber),
      customerDetails: {
        name: formData.customerName,
        companyName: formData.firmName,
        telephone: appendCountryCode(formData.mobileNumber),
        customerCode: formData.customerCode,
        importSource: 'manual',
        ...(formData.emailId && { email: formData.emailId }),
        ...(fullAddress && {
          physicalAddress: { address1: fullAddress },
        }),
        ...(isSameAddress && {
          shippingAddress: {
            shippingAddress1: fullAddress,
            countryCode: 'IN',
          },
        }),
      },
    });
  };

  useEffect(() => {
    if (createCustomerResponse.isSuccess && createCustomerResponse.data?.data) {
      dispatch(
        updateExtraDetails({
          customerId: createCustomerResponse.data?.data?.inviteId || '',
          customerName:
            createCustomerResponse.data?.data?.customerDetails?.name || '',
          companyName:
            createCustomerResponse.data?.data?.customerDetails?.companyName ||
            '',
          mobile:
            createCustomerResponse.data?.data?.customerDetails?.telephone || '',
        })
      );

      const beatType =
        nonPeriodicBeatPlanInfo?.beatType ?? periodicBeatPlanInfo;
      navigate(
        beatType === BeatPlanTypeEnum.Routes
          ? FIELD_OPS_ROUTES.ASSIGN_ROUTES
          : FIELD_OPS_ROUTES.ASSIGN_BEAT_PLAN
      );

      setTimeout(() => {
        setFormData(DEFAULT_FORM_DATA);
        dispatch(
          showToast({
            message: 'Customer Added Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }, 100);
    }

    if (createCustomerResponse.isError) {
      dispatch(
        showToast({
          message: 'Failed to create new customer',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [createCustomerResponse]);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    if (currentCustomerLocation) {
      setFormData((prev) => {
        const updated = { ...prev };
        addressDetails.forEach(({ key }) => {
          const value = (
            currentCustomerLocation as Record<string, string | undefined>
          )?.[key.toLowerCase()];
          if (value !== undefined) updated[key] = value;
        });
        return updated;
      });
    }
  }, [currentCustomerLocation]);

  const onCountrySelect = (item: CountryObject) => {
    setSelectedCountry(item);
    i18nService.setCurrentCountryCode(item.code);
    setShowCountryListModal(false);
  };

  const onUseLocationPress = () => navigate(FIELD_OPS_ROUTES.CUSTOMER_LOCATION);

  return {
    formData,
    handleChange,
    isSameAddress,
    setIsSameAddress,
    statesList,
    selectedCountry,
    showCountryListModal,
    setShowCountryListModal,
    onCountrySelect,
    onAddCustomerPress,
    isFormValid,
    loading: createCustomerResponse.isLoading,
    addressDetails,
    customerDetails,
    customerName: workspace?.spaceName,
    onUseLocationPress,
    addCustomerModalGroupRef,
  };
};
