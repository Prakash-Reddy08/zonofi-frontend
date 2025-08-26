import React, { useContext, useEffect, useMemo, useState } from 'react';
import { AllInclusiveDrawer, ThemeContext, WarningModal } from '@zonofi/shared';
import { SelectChangeEvent } from '@mui/material';
import {
  ErrorVariants,
  CreateCustomerCfa,
  CreateCustomerDivisionCode,
  CreateCustomerRequest,
  CustomerFormDetails,
  CustomerSearchResponse,
  dispatch,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  isOpenDrawerProps,
  showToast,
  useAppSelector,
  useCreateCustomerMutation,
  useLazyGetAllStatesQuery,
  useLazyGetDivisionsQuery,
  useAddCustomersMutation,
  LanguageCode,
  LanguageLabel,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import dayjs from 'dayjs';
import { SVGS } from '@zonofi/commerce-design-system';
import { isObject } from 'lodash';
import _ from 'lodash';
import { CustomerDrawerCfaAccordionSection } from './customer-drawer-cfa-accordion-section';

import './customer-add-drawer.scss';
// import { CustomerDrawerTeamSection } from './customer-drawer-team-section';

interface CustomerAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getCustomers: () => any;
  customerDetailsResponse: CustomerSearchResponse | undefined;
  getCustomerDetailsIsLoading: boolean;
  getCustomerDetailsIsError: boolean;
  bulkCustomerEdit?: boolean;
  currentBulkEdit?: CustomerFormDetails;
  handleBulkEdit?: (val: any) => any;
}

export const CustomerAddDrawer: React.FC<CustomerAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCustomers,
  customerDetailsResponse,
  getCustomerDetailsIsLoading,
  getCustomerDetailsIsError,
  bulkCustomerEdit,
  currentBulkEdit,
  handleBulkEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const detailsInitialState: CustomerFormDetails = useMemo(() => {
    return {
      id: '',
      inviteId: '',
      name: '',
      code: '',
      mobile: '',
      mobile2: '',
      email: '',
      address: '',
      pin: '',
      state: {
        value: '',
        label: '',
      },
      city: '',
      gst: '',
      cst: '',
      dlNumber: '',
      dlExpiry: '',
      upDownCountry: '',
      firmName: '',
      creditLimit: '',
      creditLimitPeriod: '',
      address1: '',
      address2: '',
      shippingAddress1: '',
      shippingAddress2: '',
      shippingPin: '',
      languageCode: {
        label: '',
        value: '',
      },
      shippingCity: '',
      shippingState: {
        label: '',
        value: '',
      },
      shippingCountry: 'IN',
      country: 'IN',
      cfa: [],
      division: [],
      shippingSameAsPhysical: false,
    };
  }, []);

  const [customerDetails, setCustomerDetails] =
    useState<CustomerFormDetails>(detailsInitialState);
  const [bulkEditRow, setBulkEditRow] =
    useState<CustomerFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [shippingStateOptions, setShippingStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const languageCodeOptions = [
    {
      value: LanguageCode.ENGLISH,
      label: LanguageLabel.ENGLISH,
    },
    {
      value: LanguageCode.HINDI,
      label: LanguageLabel.HINDI,
    },
  ];

  const [divisionDropdownOptions, setDivisionDropdownOptions] = useState<
    { value: string; label: string }[]
  >([]);

  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();
  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  // const linkCustomComponent = () => {
  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         flexDirection: 'row',
  //         alignItems: 'stretch',
  //         flex: 1,
  //         // margin: 20,
  //       }}
  //     >
  //       <CustomerDrawerCfaSection
  //         setFormEdited={setFormEdited}
  //         customerDetails={bulkCustomerEdit ? bulkEditRow : customerDetails}
  //         setCustomerDetails={
  //           bulkCustomerEdit ? setBulkEditRow : setCustomerDetails
  //         }
  //       />
  //       <CustomerDrawerDivisionSection
  //         setFormEdited={setFormEdited}
  //         customerDetails={bulkCustomerEdit ? bulkEditRow : customerDetails}
  //         setCustomerDetails={
  //           bulkCustomerEdit ? setBulkEditRow : setCustomerDetails
  //         }
  //         divisionDropdownOptions={divisionDropdownOptions}
  //         onOpenDivisionDropdown={onOpenDivisionDropdown}
  //         isFetching={divisionsAPIResponse?.isFetching}
  //       />

  //       {/* <CustomerDrawerTeamSection /> */}
  //     </div>
  //   );
  // };

  const onOpenStatesDropdown = () => {
    getStatesAPI();
  };

  const onOpenDivisionDropdown = () => {
    divisionsAPI({
      workspaceId: selectedPrincipal?.sellerId,
    });
  };

  const onCloseAddCustomerDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // Refresh List
      getCustomers();
    } else {
      setCustomerDetails(detailsInitialState);
      setBulkEditRow(detailsInitialState);
    }
  };

  const onChange = (
    e:
      | React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
      | SelectChangeEvent<string>,
    name: string
  ) => {
    setFormEdited(true);
    if (name === 'name') {
      setCustomerDetails((prevState) => {
        return {
          ...prevState,
          [name]: e.target.value,
          companyName: e.target.value,
        };
      });
      setBulkEditRow((prevState: any) => {
        return {
          ...prevState,
          [name]: e.target.value,
          companyName: e.target.value,
        };
      });
    } else {
      setCustomerDetails((prevState) => {
        return {
          ...prevState,
          [name]: e.target.value,
        };
      });
      setBulkEditRow((prevState: any) => {
        return {
          ...prevState,
          [name]: e.target.value,
        };
      });
    }
  };

  const dropdownOptions = {
    state: stateOptions,
    shippingState: shippingStateOptions,
    languageCode: languageCodeOptions,
  };

  const onChangeDropdown = (e: SelectChangeEvent<string>, name: string) => {
    //@ts-ignore
    const selectedDropdownOptions = dropdownOptions[name];
    let selectedOption = {
      label: '',
      value: '',
    };

    selectedDropdownOptions?.forEach(
      (option: { value: string; label: string }) => {
        if (option?.value === e.target.value) {
          selectedOption = option;
        }
      }
    );
    setFormEdited(true);
    setCustomerDetails((prevState) => {
      return {
        ...prevState,
        [name]: selectedOption,
      };
    });
    setBulkEditRow((prevState: any) => {
      return {
        ...prevState,
        [name]: selectedOption,
      };
    });
  };

  const onChangeDate = (e: any, name: string) => {
    setFormEdited(true);
    setCustomerDetails((prevState) => {
      return {
        ...prevState,
        [name]: e,
      };
    });
    setBulkEditRow((prevState: any) => {
      return {
        ...prevState,
        [name]: e,
      };
    });
  };

  const onClickShippingSameAsPhysical = () => {
    if (!customerDetails?.shippingSameAsPhysical) {
      setCustomerDetails((prevState) => {
        return {
          ...prevState,
          shippingAddress1: prevState?.address1,
          shippingAddress2: prevState?.address2,
          shippingCity: prevState?.city,
          shippingState: prevState?.state,
          shippingPin: prevState?.pin,
          shippingSameAsPhysical: true,
        };
      });
      setBulkEditRow((prevState: any) => {
        return {
          ...prevState,
          shippingAddress1: prevState?.address1,
          shippingAddress2: prevState?.address2,
          shippingCity: prevState?.city,
          shippingState: prevState?.state,
          shippingPin: prevState?.pin,
          shippingSameAsPhysical: true,
        };
      });
    } else {
      setCustomerDetails((prevState) => {
        return {
          ...prevState,
          shippingSameAsPhysical: false,
        };
      });
      setBulkEditRow((prevState: any) => {
        return {
          ...prevState,
          shippingSameAsPhysical: false,
        };
      });
    }
  };

  const drawerConfig = useAppSelector(getConfigByDrawerKey('CustomerDrawer'));

  const { tabs, inputValidator } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: bulkCustomerEdit ? bulkEditRow : customerDetails,
    tabIcons: [
      {
        icon: SVGS.Details,
        focused: SVGS.DetailsBlue,
      },
      {
        icon: SVGS.Location,
        focused: SVGS.LocationBlue,
      },
      {
        icon: SVGS.Details,
        focused: SVGS.DetailsBlue,
      },
    ],
    dropdownOptions: {
      state: dropdownOptions?.state,
      shippingState: dropdownOptions?.shippingState,
      languageCode: dropdownOptions?.languageCode,
    },
    onOpenDropdown: {
      state: onOpenStatesDropdown,
      shippingState: onOpenStatesDropdown,
    },
    onChangeDropdown: onChangeDropdown,
    onChangeDate: onChangeDate,
    dropdownLoading: {
      state: getStatesAPIResponse?.isLoading,
      shippingState: getStatesAPIResponse?.isLoading,
    },
    customSectionComponent: {
      cfaDivisionLink: (
        <CustomerDrawerCfaAccordionSection
          setFormEdited={setFormEdited}
          setCustomerDetails={
            bulkCustomerEdit ? setBulkEditRow : setCustomerDetails
          }
          customerDetails={bulkCustomerEdit ? bulkEditRow : customerDetails}
          cfaDivisions={
            bulkCustomerEdit ? bulkEditRow?.cfa : customerDetails?.cfa
          }
        />
      ),
    },
    customBlockComponent: {
      addressCheckBox: (
        <div
          style={{
            marginLeft: 5,
            marginRight: 5,
            display: 'flex',
            flex: 1,
            alignItems: 'center',
          }}
        >
          <img
            alt=""
            src={
              bulkEditRow?.shippingSameAsPhysical ||
              customerDetails?.shippingSameAsPhysical
                ? SVGS.Checked
                : SVGS.DefaultCheck
            }
            style={{
              height: 15,
              width: 15,
              cursor: 'pointer',
            }}
            onClick={onClickShippingSameAsPhysical}
          />
          <span
            style={{
              fontSize: 14,
              marginLeft: 8,
              ...theme.fontConfig.regular,
            }}
          >
            Shipping address is same as physical address.
          </span>
        </div>
      ),
    },
    disabledInputs: {
      country: true,
      shippingCountry: true,
    },
  });

  const onSave = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }

    // if (
    //   customerDetails?.division?.length === 0 ||
    //   customerDetails?.cfa?.length === 0
    // ) {
    //   setErrorModal({
    //     show: true,
    //     message: 'CFA and Division are required fields',
    //   });
    //   return;
    // }

    // const divisions: CreateCustomerDivisionCode[] =
    //   customerDetails?.division?.map((selectedVal) => {
    //     return {
    //       code: selectedVal?.value,
    //     };
    //   });

    let cfa: CreateCustomerCfa[] = [];

    if (customerDetails?.cfa?.length > 0) {
      cfa = customerDetails?.cfa?.map((cfa) => {
        return {
          divisionCodes: cfa?.divisions?.map((x) => ({ code: x?.code })),
          cfaCode: cfa?.cfaCode,
          salesOrg: cfa?.salesOrg,
        };
      });
    }

    function cleanObject(obj: any): any {
      if (!_.isPlainObject(obj)) return obj;

      return Object.entries(obj).reduce(
        (acc, [key, value]) => {
          if (_.isPlainObject(value)) {
            const cleanedValue = cleanObject(value);
            if (!_.isEmpty(cleanedValue)) {
              acc[key] = cleanedValue;
            }
          } else if (!_.isNil(value) && value !== '') {
            acc[key] = value;
          }
          return acc;
        },
        {} as Record<string, any>
      );
    }

    let newCustomer: CreateCustomerRequest = {
      senderWorkspaceId: workspaceId,
      phone: '091' + customerDetails?.mobile,
      phone2: customerDetails?.mobile2
        ? '091' + customerDetails?.mobile2
        : undefined,

      customerDetails: {
        name: customerDetails?.name,
        companyName: customerDetails?.firmName,
        telephone: '091' + customerDetails?.mobile,
        email: customerDetails?.email,
        CSTNumber: customerDetails?.cst,
        languageCode: customerDetails?.languageCode?.value ?? 'en',
        gstin: customerDetails?.gst,
        physicalAddress: {
          address1: customerDetails?.address1 || '',
          address2: customerDetails?.address2 || '',
        },
        ...(customerDetails?.dlNumber
          ? { dlNumber: customerDetails?.dlNumber }
          : {}),
        ...(customerDetails?.dlExpiry
          ? {
              dlExpiry: dayjs(customerDetails.dlExpiry, 'DD/MM/YYYY').format(
                'YYYY-MM-DD'
              ),
            }
          : {}),
        customerCode: customerDetails?.code,
        ...(customerDetails?.address1 && {
          physicalAddress: {
            address1: customerDetails.address1 || '',
            address2: customerDetails.address2 || '',
          },
        }),
        ...((customerDetails?.shippingAddress1 ||
          customerDetails?.shippingPin) && {
          shippingAddress: {
            shippingAddress1: customerDetails?.shippingAddress1 || '',
            shippingAddress2: customerDetails?.shippingAddress2 || '',
            city: customerDetails?.shippingCity || '',
            state: customerDetails?.shippingState?.label || '',
            countryCode: customerDetails?.shippingCountry || '',
            pincode: customerDetails?.shippingPin || '',
          },
        }),
        postalCode: customerDetails?.pin,
        stateCode: customerDetails?.state?.value,
        countryCode: 'IN',
        cityName: customerDetails?.city,
        grossCreditLimit: customerDetails?.creditLimit
          ? Number(customerDetails.creditLimit)
          : undefined,
        creditLimitPeriod: customerDetails?.creditLimitPeriod
          ? Number(customerDetails.creditLimitPeriod)
          : undefined,
      },
      ...(cfa && cfa.length > 0 && { cfa: cfa }),
    };

    if (customerDetails?.id !== '') {
      newCustomer = {
        ...newCustomer,
        customerDetails: {
          ...newCustomer?.customerDetails,
          id: customerDetails?.id,
          inviteId: customerDetails?.inviteId,
        },
      };
    }
    newCustomer = cleanObject(newCustomer);

    // createCustomerAPI({
    //   workspaceId: workspaceId,
    //   body: newCustomer,
    // });

    const payload = {
      sellerWorkspaceId: workspaceId,
      customers: [newCustomer],
    };
    createCustomersAPI(payload);
  };

  const onBulkEditSave = () => {
    const validation = inputValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorMessage,
      });
      return;
    }

    // if (bulkEditRow?.division?.length === 0 || bulkEditRow?.cfa?.length === 0) {
    //   setErrorModal({
    //     show: true,
    //     message: 'CFA and Division are required fields',
    //   });
    //   return;
    // }

    const newObj = {
      id: bulkEditRow?.id,
      customerName: bulkEditRow?.name,
      customerCode: bulkEditRow?.code,
      mobileNumber: bulkEditRow?.mobile,
      email: bulkEditRow?.email,
      pinCode: bulkEditRow?.pin,
      state: bulkEditRow?.state,
      city: bulkEditRow?.city,
      gstNumber: bulkEditRow?.gst,
      cstNumber: bulkEditRow?.cst,
      licenseNumber: bulkEditRow?.dlNumber,
      licenseExpiryDate: isObject(bulkEditRow?.dlExpiry)
        ? dayjs(bulkEditRow?.dlExpiry).format('DD/MM/YYYY')
        : bulkEditRow?.dlExpiry,
      upDownCountry: bulkEditRow?.upDownCountry,
      firmName: bulkEditRow?.firmName,
      grossCreditLimit: bulkEditRow?.creditLimit,
      creditLimitPeriod: bulkEditRow?.creditLimitPeriod,
      addressLine1: bulkEditRow?.address1,
      addressLine2: bulkEditRow?.address2,
      shippingAddressLine1: bulkEditRow?.shippingAddress1,
      shippingAddressLine2: bulkEditRow?.shippingAddress2,
      shippingPinCode: bulkEditRow?.shippingPin,
      shippingCity: bulkEditRow?.shippingCity,
      shippingState: bulkEditRow?.shippingState,
      shippingCountry: 'IN',
      country: 'IN',
      cfa: bulkEditRow?.cfa,
      division: bulkEditRow?.division,
      shippingAddressIsSameAsPhysicalAddress:
        bulkEditRow?.shippingSameAsPhysical,
    };
    handleBulkEdit && handleBulkEdit(newObj);
    onCloseAddCustomerDrawer(true);
    setFormEdited(false);
  };

  useEffect(() => {
    if (customerDetailsResponse && isOpenDrawer.type === 'edit') {
      const details: CustomerSearchResponse = customerDetailsResponse;

      const divisions: { label: string; value: string }[] = [];
      customerDetailsResponse?.cfa?.forEach((cfa) => {
        cfa?.divisions?.forEach((div) => {
          if (
            !divisions?.find((existingDiv) => existingDiv?.value === div?.code)
          ) {
            divisions?.push({
              label: div?.name,
              value: div?.code,
            });
          }
        });
      });

      setStateOptions([
        {
          value: details?.stateDetails?.stateCode ?? '',
          label: details?.stateDetails?.name ?? '',
        },
      ]);
      setShippingStateOptions([
        {
          value: details?.shippingAddress?.state ?? '',
          label: details?.shippingAddress?.state ?? '',
        },
      ]);
      setCustomerDetails({
        id: details?.id,
        inviteId: details?.inviteId,
        name: details?.name,
        code: details?.distributorCode,
        mobile: details?.invite?.phone?.substring(3),
        mobile2: details?.invite?.phone2?.substring(3),
        email: details?.email || '',
        pin: details?.postalCode || '',
        state: {
          value: details?.stateDetails?.stateCode ?? '',
          label: details?.stateDetails?.name ?? '',
        },
        city: details?.cityName || '',
        gst: details?.gstin || '',
        cst: details?.CSTNumber ?? '',
        dlNumber: details?.dlNumber || '',
        dlExpiry: details?.dlExpiry?.includes('-')
          ? dayjs(details?.dlExpiry, 'YYYY-MM-DD').format('DD/MM/YYYY')
          : details?.dlExpiry || '',
        upDownCountry: '',
        firmName: details?.companyName,
        address1: details?.physicalAddress?.address1 || '',
        address2: details?.physicalAddress?.address2 || '',
        country: 'IN',
        shippingAddress1: details?.shippingAddress?.shippingAddress1 || '',
        shippingAddress2: details?.shippingAddress?.shippingAddress2 || '',
        shippingPin: details?.shippingAddress?.pincode || '',
        shippingCity: details?.shippingAddress?.city || '',
        shippingState: {
          label: details?.shippingAddress?.state || '',
          value: details?.shippingAddress?.state || '',
        },
        shippingCountry: 'IN',
        creditLimit: details?.grossCreditLimit?.toString() || '',
        creditLimitPeriod: details?.creditLimitPeriod?.toString() || '',
        cfa: details?.cfa || [],
        division: divisions || [],
        shippingSameAsPhysical: false,
        languageCode: {
          label:
            details?.languageCode === LanguageCode.ENGLISH
              ? LanguageLabel.ENGLISH
              : LanguageLabel.HINDI,
          value: details?.languageCode,
        },
      });
    }
  }, [customerDetailsResponse, getCustomerDetailsIsLoading]);

  useEffect(() => {
    if (currentBulkEdit?.state) {
      setStateOptions([currentBulkEdit?.state]);
    }
    if (currentBulkEdit?.shippingState) {
      setShippingStateOptions([currentBulkEdit?.shippingState]);
    }
    if (bulkCustomerEdit && currentBulkEdit) {
      setBulkEditRow(currentBulkEdit);
    }
  }, [bulkCustomerEdit, currentBulkEdit]);

  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesAPIResponse?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.stateCode,
          });
        }
      });
      setStateOptions(list);
      setShippingStateOptions(list);
    }
  }, [getStatesAPIResponse]);

  useEffect(() => {
    if (createCustomersAPIResponse?.isSuccess) {
      console.log(createCustomersAPIResponse, 'return the customerApi');
      if (
        createCustomersAPIResponse?.data?.message ===
        'All operations successful'
      ) {
        if (customerDetails?.id) {
          dispatch(
            showToast({
              message: 'Customer details updated!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        } else {
          dispatch(
            showToast({
              message: 'Customer created successfully!',
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
        }
        onCloseAddCustomerDrawer(true);
        setFormEdited(false);
      } else if (createCustomersAPIResponse?.data?.errors[0]?.message) {
        setErrorModal({
          show: true,
          message: createCustomersAPIResponse?.data?.errors[0]?.message,
        });
      }
    } else if (createCustomersAPIResponse?.isError) {
      console.log(createCustomersAPIResponse?.isError, 'return the error');
      setErrorModal({
        show: true,
        message: createCustomersAPIResponse?.data?.message,
      });
    }
  }, [createCustomersAPIResponse]);

  useEffect(() => {
    if (divisionsAPIResponse?.isSuccess) {
      const divisionList = divisionsAPIResponse?.data?.divisions?.map(
        (division) => {
          return { value: division?.code, label: division?.name };
        }
      );
      setDivisionDropdownOptions(divisionList);
    }
  }, [divisionsAPIResponse]);

  useEffect(() => {
    if (isOpenDrawer.open && isOpenDrawer.type === 'new') {
      setCustomerDetails(detailsInitialState);
    }
  }, [isOpenDrawer]);

  return (
    <>
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddCustomerDrawer}
        type={isOpenDrawer?.type}
        isLoading={getCustomerDetailsIsLoading}
        isError={getCustomerDetailsIsError}
        btnIsLoading={createCustomerAPIResponse?.isLoading}
        btnText={
          createCustomerAPIResponse?.isLoading ? 'Please Wait...' : 'Save'
        }
        isBtnDisabled={!formEdited}
        onSubmit={bulkCustomerEdit ? onBulkEditSave : onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        customHeaderName={`${customerDetails?.firmName ?? ''}`}
        drawerName="Customer"
      />
      <WarningModal
        open={errorModal.show}
        onClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        heading={
          customerDetails?.id
            ? 'Customer Update Failed!'
            : 'Customer Creation Failed!'
        }
        content={errorModal.message}
        cancelButton={{
          text: 'Discard',
          onPress: () => {
            setErrorModal({
              show: false,
              message: '',
            });
            onCloseAddCustomerDrawer(false);
            setFormEdited(false);
          },
        }}
        primaryButton={{
          text: 'Continue Editing',
          onPress: () =>
            setErrorModal({
              show: false,
              message: '',
            }),
        }}
      />
    </>
  );
};
