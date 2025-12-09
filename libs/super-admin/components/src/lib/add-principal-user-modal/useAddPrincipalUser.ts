import { getPhoneMaxLength, splitPhoneNumber } from '@zonofi/common';
import { COUNTRIES_DATA, CountryObject, i18nService } from '@zonofi/i18n';
import {
  AddPrincipalUserRequest,
  dispatch,
  ErrorVariants,
  SellerDetailsAccountStatus,
  SellerDetailsBusinessCategory,
  SellerDetailsIndustry,
  showToast,
  useCretePrincipalUserMutation,
  useLazyGetAllStatesQuery,
  useLazyGetPrincipalUserQuery,
  useLazyValidateGSTDetailsQuery,
  useUpdatePrincipalUserMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';

interface FormState {
  gstin: string;
  gstVerified: boolean;
  companyName: string;
  tradeName: string;
  //   companyCode: string;
  addressLine1: string;
  city: string;
  state: string;
  pinCode: string;
  contactName: string;
  accountStatus?: string;
  mobileNumber: string;
  email: string;
  businessCategory: string;
  industry: string;
  otherIndustry: string;
  validTill: string;
  isTrialDataNeeded: boolean;
}

interface FormErrors {
  gstin?: string;
  companyName?: string;
  tradeName?: string;
  //   companyCode?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  contactName?: string;
  mobileNumber?: string;
  email?: string;
  businessCategory?: string;
  industry?: string;
  otherIndustry?: string;
}

const initialFormData = {
  gstin: '',
  gstVerified: false,
  companyName: '',
  tradeName: '',
  //   companyCode: '',
  addressLine1: '',
  city: '',
  state: '',
  pinCode: '',
  contactName: '',
  mobileNumber: '',
  email: '',
  businessCategory: '',
  industry: '',
  otherIndustry: '',
  validTill: '',
  isTrialDataNeeded: false,
};

const categories = [
  {
    id: SellerDetailsBusinessCategory.BRAND_OR_MANUFACTURER,
    title: 'Brands/Manufacturer',
    description:
      'You produce goods or own a brand and want to distribute them through a channel of distributors or retailers.',
  },
  {
    id: SellerDetailsBusinessCategory.DISTRIBUTOR_OR_WHOLESALER,
    title: 'Distributor/Wholesaler',
    description:
      'You buy in bulk from manufacturers and supply products to retailers or smaller distributors.',
  },
  {
    id: SellerDetailsBusinessCategory.RETAILER,
    title: 'Retailer',
    description:
      'You sell products directly to end customers through a physical or online store.',
  },
];

const accountStatusOption = [
  {
    id: SellerDetailsAccountStatus.LIV,
    title: 'Live',
  },
  {
    id: SellerDetailsAccountStatus.IMP,
    title: 'Implementation',
  },
  {
    id: SellerDetailsAccountStatus.HLD,
    title: 'Hold',
  },
];

const industries = [
  {
    id: SellerDetailsIndustry.AGRICULTURE,
    title: 'Agricultural',
    description: 'Fertilizers, Seeds, Pesticides.',
  },
  {
    id: SellerDetailsIndustry.FMCG,
    title: 'FMCG',
    description: 'Diary, Food, Home Care.',
  },
  {
    id: SellerDetailsIndustry.CONSTRUCTION,
    title: 'Construction',
    description: 'Iron, Steel, Cement, Paints',
  },
  {
    id: SellerDetailsIndustry.PIPES,
    title: 'Pipes',
    description: 'Steel, PVC, Coper, CPVC',
  },
  {
    id: SellerDetailsIndustry.OIL,
    title: 'Oil',
    description: 'Packaged Cooking Oil',
  },
  {
    id: SellerDetailsIndustry.ELECTRONICS,
    title: 'Electronic',
    description: 'Consumer Electrical Goods',
  },
  {
    id: SellerDetailsIndustry.SCENTS_AND_FRAGRANCES,
    title: 'Scents & Fragrances',
    description: 'Perfumes',
  },
  {
    id: SellerDetailsIndustry.OTHERS,
    title: 'Other',
    description: 'Any Industry',
  },
];

export const useAddPrincipalUser = ({
  onClose,
  principalUserId,
  isOpen,
}: {
  onClose: () => void;
  principalUserId: string;
  isOpen: {
    isOpen: boolean;
    text: 'New' | 'Edit';
  };
}) => {
  const [showAddressFields, setShowAddressFields] = useState(false);
  const [gstToggle, setGstToggle] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<FormState>(initialFormData);

  const [errors, setErrors] = useState<FormErrors>({});

  const [getStatesReq, getStatesRes] = useLazyGetAllStatesQuery();
  const [validateGSTAPI, validateGSTAPIResponse] =
    useLazyValidateGSTDetailsQuery();
  const [createPrincipalUserAPI, createPrincipalUserAPIResponse] =
    useCretePrincipalUserMutation();
  const [updatePrincipalUserAPI, updatePrincipalUserResponse] =
    useUpdatePrincipalUserMutation();
  const [fetchPrincipalUser, fetchPrincipalUserResponse] =
    useLazyGetPrincipalUserQuery();
  const [states, setStates] = useState<{ label: string; value: string }[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>();

  const handleInputChange = (name: keyof FormState, value: string) => {
    setErrors((prev) => ({ ...prev, [name]: undefined }));

    if (name === 'gstin') {
      const regex = /^[0-9A-Za-z]{0,15}$/;
      if (regex.test(value)) {
        setFormData((prev) => ({ ...prev, [name]: value.toUpperCase() }));
      }
      return;
    }

    if (name === 'mobileNumber') {
      setFormData((prev) => ({ ...prev, [name]: value }));
      return;
    }

    if (name === 'pinCode') {
      if (/^\d{0,6}$/.test(value)) {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const verifyGst = () => {
    if (formData.gstin.length !== 15) {
      setErrors((prev) => ({
        ...prev,
        gstin: 'GSTIN must be 15 characters long',
      }));
      return;
    }
    validateGSTAPI(formData?.gstin);
    // setFormData((prev) => ({ ...prev, gstVerified: true }));
    setErrors((prev) => ({ ...prev, gstin: undefined }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (gstToggle) {
      if (!formData.gstin) {
        newErrors.gstin = 'GST Number is required';
      } else if (formData.gstin.length !== 15) {
        newErrors.gstin = 'GST Number must be 15 characters long';
      }
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    // if (!formData.companyCode.trim()) {
    //   newErrors.companyCode = 'Company code is required';
    // }

    if (showAddressFields) {
      if (formData.pinCode && formData.pinCode.length !== 6) {
        newErrors.pinCode = 'PIN code must be 6 digits';
      }
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    if (!formData.mobileNumber) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (formData.mobileNumber.length) {
      const phoneData = splitPhoneNumber(formData.mobileNumber);
      const mobileNumber =
        phoneData.dialCode === selectedCountry.dial_code
          ? phoneData.phone
          : formData.mobileNumber;
      if (mobileNumber.length !== getPhoneMaxLength())
        newErrors.mobileNumber = `Mobile number must be ${getPhoneMaxLength()} digits`;
    }

    if (!formData.businessCategory) {
      newErrors.businessCategory = 'Business category is required';
    }

    if (!formData.industry) {
      newErrors.industry = 'Industry is required';
    }

    if (formData.industry === 'Other' && !formData.otherIndustry.trim()) {
      newErrors.otherIndustry = 'Please specify your industry';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (isOpen.isOpen && isOpen.text === 'Edit' && formData?.mobileNumber) {
      const phone = splitPhoneNumber(formData.mobileNumber);
      if (phone.dialCode) {
        i18nService.setCurrentDialCode(phone.dialCode);

        const formattedDialCode = phone.dialCode.startsWith('+')
          ? phone.dialCode
          : `+${phone.dialCode}`;

        const country =
          COUNTRIES_DATA.find((x) => x.dial_code === formattedDialCode) ||
          COUNTRIES_DATA.find((x) => x.code === 'IN');

        setSelectedCountry(country);
      }
    } else {
      // Default to India if nothing is open or editable
      const defaultCountry = COUNTRIES_DATA.find((x) => x.code === 'IN');
      setSelectedCountry(defaultCountry);
    }
  }, [isOpen.isOpen, isOpen.text, formData?.mobileNumber]);

  const submitForm = async () => {
    setIsSubmitting(true);

    const isValid = validateForm();
    console.log(isValid, 'return the isValid');

    const phoneData = splitPhoneNumber(formData.mobileNumber);
    const mobileNumber =
      phoneData.dialCode === selectedCountry.dial_code
        ? phoneData.phone
        : formData.mobileNumber;

    if (isValid) {
      const payload: AddPrincipalUserRequest = {
        businessCategory:
          categories.find((c) => c.title === formData.businessCategory)?.id ||
          formData.businessCategory,
        spaceName: formData?.tradeName || '',
        ...(formData.companyName ? { companyName: formData.companyName } : {}),
        firstName: formData.contactName,
        ...(formData?.email && { email: formData.email }),
        ...(formData?.email && { companyEmail: formData.email }),
        industry:
          industries.find((i) => i.title === formData.industry)?.id ||
          formData.industry,
        accountStatus:
          accountStatusOption?.find((i) => i.title === formData?.accountStatus)
            ?.id || formData?.accountStatus,
        mobile: `${selectedCountry.dial_code.slice(1)}${mobileNumber}`,
        address: {
          address1: formData.addressLine1,
          city: formData.city,
          state: formData.state,
          pincode: formData.pinCode,
        },
        isTrialDataNeeded: formData.isTrialDataNeeded,
        isoCountryCode: selectedCountry?.code,
        defaultCurrencyCode: selectedCountry?.currency_code,
        timeZone: selectedCountry?.time_zones?.[0],
      };

      // Only add GST-related fields if GST toggle is on and GST number exists
      if (gstToggle && formData.gstin) {
        if (principalUserId) {
          payload.gstin = formData.gstin;
        } else {
          payload.gstIn = formData.gstin;
        }

        if (formData.validTill) {
          payload.gstValidityEndDate = moment(
            formData.validTill,
            'DD/MM/YYYY'
          ).format('YYYY-MM-DD');
        }
      }

      if (principalUserId) {
        payload.workspaceId = principalUserId;
        updatePrincipalUserAPI({ payload: payload });
      } else {
        createPrincipalUserAPI(payload);
      }
    }
  };

  const showOtherIndustryField = formData.industry === 'Other';

  useEffect(() => {
    if (updatePrincipalUserResponse?.isSuccess) {
      dispatch(
        showToast({
          message: `User updated Successfully!`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      onClose();
      setFormData(initialFormData);
      setGstToggle(false);
    } else if (updatePrincipalUserResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: (updatePrincipalUserResponse?.error as any)?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updatePrincipalUserResponse]);

  useEffect(() => {
    if (principalUserId && isOpen?.isOpen && isOpen.text === 'Edit') {
      fetchPrincipalUser({ principalUserId: principalUserId });
    }
  }, [principalUserId, isOpen?.isOpen]);

  useEffect(() => {
    if (fetchPrincipalUserResponse?.isSuccess) {
      const workspceDetails = fetchPrincipalUserResponse?.data?.workspace;
      const categoryList = categories.find(
        (c) => c.id === workspceDetails?.businessCategory
      )?.title;
      const statusMap = {
        IMP: 'Implementation',
        LIV: 'Live',
      };
      setFormData({
        gstin: workspceDetails?.businessDetails?.gstin,
        gstVerified: workspceDetails?.businessDetails?.gstin?.length > 0,
        companyName: workspceDetails?.businessDetails?.companyName,
        tradeName: workspceDetails?.spaceName,
        addressLine1:
          workspceDetails?.businessDetails?.physicalAddress?.address1,
        city: workspceDetails?.businessDetails?.physicalAddress?.city,
        state: workspceDetails?.businessDetails?.physicalAddress?.state,
        pinCode: workspceDetails?.businessDetails?.physicalAddress?.pincode,
        contactName: workspceDetails?.user?.firstName,
        mobileNumber: workspceDetails?.user?.mobile,
        email: workspceDetails?.user?.email,
        accountStatus: workspceDetails?.businessDetails?.accountStatus
          ? statusMap[workspceDetails.businessDetails.accountStatus] || 'Hold'
          : '',

        businessCategory: categoryList,
        industry:
          industries.find((i) => i.id === workspceDetails.id)?.title ||
          workspceDetails.industry,
        otherIndustry: '', // Ensure this required property is included
        validTill: '',
        isTrialDataNeeded: false,
      });
      if (workspceDetails?.businessDetails?.gstin) {
        setGstToggle(true);
      }
    }
  }, [fetchPrincipalUserResponse]);

  useEffect(() => {
    if (createPrincipalUserAPIResponse?.isSuccess) {
      setFormData(initialFormData);
      setGstToggle(false);
      setShowAddressFields(false);
      onClose();
      dispatch(
        showToast({
          message: `User created Successfully!`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (createPrincipalUserAPIResponse?.isError) {
      console.log(createPrincipalUserAPIResponse);
      dispatch(
        showToast({
          canDisplay: true,
          message: (createPrincipalUserAPIResponse?.error as any)?.data
            ?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createPrincipalUserAPIResponse]);
  useEffect(() => {
    getStatesReq();
  }, []);

  useEffect(() => {
    if (getStatesRes?.isSuccess) {
      const list: { value: string; label: string }[] = [];
      getStatesRes?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.name,
          });
        }
      });
      setStates(list);
    }
  }, [getStatesRes]);

  useEffect(() => {
    if (validateGSTAPIResponse?.isSuccess) {
      setFormData((prev) => ({
        ...prev,
        companyName: validateGSTAPIResponse?.data?.firm_name,
        validTill: validateGSTAPIResponse?.data?.valid_till,
        addressLine1: validateGSTAPIResponse?.data?.address.st,
        city: validateGSTAPIResponse?.data?.address?.dst,
        state: validateGSTAPIResponse?.data?.address?.stcd,
        pinCode: validateGSTAPIResponse?.data?.address?.pncd,
        tradeName: validateGSTAPIResponse?.data?.address?.bnm,
        gstVerified: true,
      }));
    } else if (validateGSTAPIResponse?.isError) {
      setFormData((prev) => ({ ...prev, gstVerified: false }));
      setErrors((prev) => ({
        ...prev,
        gstin:
          (validateGSTAPIResponse?.error as any)?.message || 'Invalid GSTIN',
      }));
    }
  }, [validateGSTAPIResponse]);
  return {
    showAddressFields,
    setShowAddressFields,
    gstToggle,
    setGstToggle,
    isSubmitting,
    states,
    categories,
    industries,
    accountStatusOption,
    formData,
    errors,
    handleInputChange,
    verifyGst,
    submitForm,
    showOtherIndustryField,
    createPrincipalUserAPIResponse,
    setFormData,
    initialFormData,
  };
};
