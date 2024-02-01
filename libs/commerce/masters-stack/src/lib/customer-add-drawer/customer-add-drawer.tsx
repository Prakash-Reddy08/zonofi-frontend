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

interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
}

interface CustomerAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
  getCustomers: () => any;
  customerDetailsResponse: CustomerSearchResponse;
  getCustomerDetailsResponseIsLoading: boolean;
}

export const CustomerAddDrawer: React.FC<CustomerAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCustomers,
  customerDetailsResponse,
  getCustomerDetailsResponseIsLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const detailsInitialState: CustomerFormDetails = useMemo(() => {
    return {
      id: '',
      name: '',
      companyName: '',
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
      teamMember: '',
      country: '',
      firmName: '',
      cfa: {
        label: '',
        value: '',
      },
      headDivisions: {
        label: '',
        value: '',
      },
      divisions: {
        label: '',
        value: '',
      },
      creditLimit: '',
      creditLimitPeriod: {
        label: '',
        value: '',
      },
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
      shippingCountry: '',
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
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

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
  });

  const onSave = () => {
    if (!requiredInputsValidator()) {
      return;
    }
    let newCustomer: CreateCustomerRequest = {
      senderWorkspaceId: workspaceId,
      phone: '+91' + customerDetails?.mobile,
      customerDetails: {
        name: customerDetails?.name,
        companyName: customerDetails?.companyName,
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
          address1: customerDetails?.address,
          address2: '',
        },
        postalCode: customerDetails?.pin,
        stateCode: customerDetails?.state?.value,
        countryCode: 'IN',
        cityName: customerDetails?.city,
      },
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
        companyName: details?.name,
        code: details?.distributorCode,
        mobile: details?.telephone?.substring(3),
        email: details?.email,
        address: details?.physicalAddress?.address1,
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
        teamMember: '',

        firmName: '',
        address1: '',
        address2: '',
        country: '',
        shippingAddress1: '',
        shippingAddress2: '',
        shippingPin: '',
        shippingCity: '',
        shippingState: {
          label: '',
          value: '',
        },
        shippingCountry: '',
        cfa: {
          label: '',
          value: '',
        },
        headDivisions: {
          label: '',
          value: '',
        },
        divisions: {
          label: '',
          value: '',
        },
        creditLimit: '',
        creditLimitPeriod: {
          label: '',
          value: '',
        },
      });
    }
  }, [customerDetailsResponse]);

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
        isLoading={getCustomerDetailsResponseIsLoading}
        isError={false}
        btnIsLoading={createCustomerAPIResponse?.isLoading}
        btnText={
          createCustomerAPIResponse?.isLoading ? 'Please Wait...' : 'Save'
        }
        isBtnDisabled={false}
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
