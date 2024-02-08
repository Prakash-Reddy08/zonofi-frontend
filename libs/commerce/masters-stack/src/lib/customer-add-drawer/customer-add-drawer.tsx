import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveDrawer,
  Environment,
  ErrorVariants,
  Modal,
  ThemeContext,
  WarningModal,
  getConfigValue,
} from '@zonofi/shared';
import { SelectChangeEvent } from '@mui/material';
import {
  CreateCustomerCfa,
  CreateCustomerRequest,
  CustomerFormDetails,
  CustomerSearchResponse,
  dispatch,
  getConfigByDrawerKey,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateCustomerMutation,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';
import dayjs from 'dayjs';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomerDrawerCfaSection } from './customer-drawer-cfa-section';
// import { CustomerDrawerTeamSection } from './customer-drawer-team-section';

interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
}

interface CustomerAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getCustomers: () => any;
  customerDetailsResponse: CustomerSearchResponse;
  getCustomerDetailsIsLoading: boolean;
  getCustomerDetailsIsError: boolean;
}

export const CustomerAddDrawer: React.FC<CustomerAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCustomers,
  customerDetailsResponse,
  getCustomerDetailsIsLoading,
  getCustomerDetailsIsError,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const detailsInitialState: CustomerFormDetails = useMemo(() => {
    return {
      id: '',
      name: '',
      code: '',
      mobile: '',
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
      shippingCity: '',
      shippingState: {
        label: '',
        value: '',
      },
      shippingCountry: 'IN',
      country: 'IN',
      cfa: [],
    };
  }, []);

  const [customerDetails, setCustomerDetails] =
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

  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const linkCustomComponent = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          flex: 1,
        }}
      >
        <CustomerDrawerCfaSection
          setFormEdited={setFormEdited}
          customerDetails={customerDetails}
          setCustomerDetails={setCustomerDetails}
        />
        {/* <CustomerDrawerTeamSection /> */}
      </div>
    );
  };

  const onOpenStatesDropdown = () => {
    getStatesAPI();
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
    } else {
      setCustomerDetails((prevState) => {
        return {
          ...prevState,
          [name]: e.target.value,
        };
      });
    }
  };

  const dropdownOptions = {
    state: stateOptions,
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
  };

  const onChangeDate = (e: any, name: string) => {
    setFormEdited(true);
    setCustomerDetails((prevState) => {
      return {
        ...prevState,
        [name]: e,
      };
    });
  };

  const drawerConfig = useAppSelector(getConfigByDrawerKey('CustomerDrawer'));

  const { tabs, requiredInputsValidator } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: customerDetails,
    tabIcons: [
      {
        icon: SVGS.Details,
        focused: SVGS.DetailsBlue,
      },
      {
        icon: SVGS.Location,
        focused: SVGS.LocationBlue,
      },
    ],
    dropdownOptions: {
      state: dropdownOptions?.state,
    },
    onOpenDropdown: {
      state: onOpenStatesDropdown,
    },
    onChangeDropdown: onChangeDropdown,
    onChangeDate: onChangeDate,
    dropdownLoading: {
      state: getStatesAPIResponse?.isLoading,
    },
    customSectionComponent: {
      link: linkCustomComponent(),
    },
    disabledInputs: {
      country: true,
      shippingCountry: true,
    },
  });

  const onSave = () => {
    const validation = requiredInputsValidator();
    if (!validation?.isValid) {
      console.log('validation failed: ', validation);
      setErrorModal({
        show: true,
        message: validation?.errorInputName + ' is a required field',
      });
      return;
    }

    const cfa: CreateCustomerCfa[] = customerDetails?.cfa?.map((cfa) => {
      return {
        divisionCodes: cfa?.divisions?.map((division) => {
          return {
            code: division?.code,
            isActive: division?.isActive,
          };
        }),
        cfaCode: cfa?.cfaCode,
        salesOrg: cfa?.salesOrg,
      };
    });

    let newCustomer: CreateCustomerRequest = {
      senderWorkspaceId: workspaceId,
      phone: '+91' + customerDetails?.mobile,
      customerDetails: {
        name: customerDetails?.name,
        companyName: customerDetails?.firmName,
        telephone: '+91' + customerDetails?.mobile,
        email: customerDetails?.email,
        CSTNumber: customerDetails?.cst,
        gstin: customerDetails?.gst,
        dlNumber: customerDetails?.dlNumber,
        dlExpiry: customerDetails?.dlExpiry
          ? dayjs(customerDetails?.dlExpiry).format('YYYY-MM-DD')
          : '',
        distributorCode: customerDetails?.code,
        physicalAddress: {
          address1: customerDetails?.address1,
          address2: customerDetails?.address2,
        },
        shippingAddress: {
          shippingAddress1: customerDetails?.shippingAddress1,
          shippingAddress2: customerDetails?.shippingAddress2,
        },
        postalCode: customerDetails?.pin,
        stateCode: customerDetails?.state?.value,
        countryCode: 'IN',
        cityName: customerDetails?.city,
        grossCreditLimit: Number(customerDetails?.creditLimit),
        creditLimitPeriod: Number(customerDetails?.creditLimitPeriod),
      },
      cfa: cfa,
    };
    if (customerDetails?.id !== '') {
      newCustomer = {
        ...newCustomer,
        customerDetails: {
          ...newCustomer?.customerDetails,
          id: customerDetails?.id,
        },
      };
    }
    createCustomerAPI({
      workspaceId: workspaceId,
      body: newCustomer,
    });
  };

  useEffect(() => {
    if (customerDetailsResponse) {
      const details: CustomerSearchResponse = customerDetailsResponse;
      setStateOptions([
        {
          value: details?.stateDetails?.stateCode ?? '',
          label: details?.stateDetails?.name ?? '',
        },
      ]);
      setCustomerDetails({
        id: details?.id,
        name: details?.name,
        code: details?.distributorCode,
        mobile: details?.telephone?.substring(3),
        email: details?.email,
        pin: details?.postalCode,
        state: {
          value: details?.stateDetails?.stateCode ?? '',
          label: details?.stateDetails?.name ?? '',
        },
        city: details?.cityName,
        gst: details?.gstin,
        cst: details?.CSTNumber ?? '',
        dlNumber: details?.dlNumber,
        dlExpiry: details?.dlExpiry,
        upDownCountry: '',

        firmName: details?.companyName,
        address1: details?.physicalAddress?.address1,
        address2: details?.physicalAddress?.address2,
        country: 'IN',
        shippingAddress1: details?.shippingAddress?.shippingAddress1,
        shippingAddress2: details?.shippingAddress?.shippingAddress2,
        shippingPin: '',
        shippingCity: '',
        shippingState: {
          label: '',
          value: '',
        },
        shippingCountry: 'IN',
        creditLimit: details?.grossCreditLimit?.toString(),
        creditLimitPeriod: details?.creditLimitPeriod?.toString(),
        cfa: details?.cfa,
      });
    }
  }, [customerDetailsResponse, getCustomerDetailsIsLoading]);

  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      let list: {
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
    }
  }, [getStatesAPIResponse]);

  useEffect(() => {
    if (createCustomerAPIResponse?.isSuccess) {
      if (createCustomerAPIResponse?.data?.status === 'created') {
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
      }
    } else if (createCustomerAPIResponse?.isError) {
      setErrorModal({
        show: true,
        message: (createCustomerAPIResponse?.error as any)?.data?.message,
      });
    }
  }, [createCustomerAPIResponse]);

  console.log('customerDetails: ', customerDetails);

  return (
    <div>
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
        onSubmit={onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="Customer"
      />
      <WarningModal
        show={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        title={
          customerDetails?.id
            ? 'Customer Update Failed!'
            : 'Customer Creation Failed!'
        }
        description={errorModal.message}
        btnLeftText={'Discard'}
        btnLeftOnClick={() => {
          setErrorModal({
            show: false,
            message: '',
          });
          onCloseAddCustomerDrawer(false);
          setFormEdited(false);
        }}
        btnRightText={'Continue Editing'}
        btnRightOnClick={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
      />
    </div>
  );
};
