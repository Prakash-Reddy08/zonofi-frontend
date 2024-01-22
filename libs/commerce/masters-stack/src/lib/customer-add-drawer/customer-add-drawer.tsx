import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveDrawer,
  Modal,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import { SelectChangeEvent } from '@mui/material';
import {
  CustomerFormDetails,
  CustomerSearchResponse,
  getConfigByDrawerKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useDrawer } from '@zonofi/seller-utilities';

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

  const detailsInitialState = useMemo(() => {
    return {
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
      teamMember: '',
    };
  }, []);

  const [customerDetails, setCustomerDetails] =
    useState<CustomerFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });
  const [stateOptions, setStateOptions] = useState([
    { label: 'Telangana', value: 'TE' },
    { label: 'Punjab', value: 'PJ' },
    { label: 'Gujrat', value: 'GJ' },
  ]);

  const onCloseAddCustomerDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // Refresh List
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
    setCustomerDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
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

  const dropdownOptions = {
    stateOptions: stateOptions,
  };

  const drawerConfig = useAppSelector(getConfigByDrawerKey('CustomerDrawer'));

  const { tabs } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: customerDetails,
    dropdownOptions: {
      state: dropdownOptions.stateOptions,
    },
    onOpenDropdown: {
      state: () => {},
    },
    onChangeDropdown: onChangeDropdown,
    drodownLoading: {
      state: false,
    },
  });

  const onSave = () => {};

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
        name: details?.name,
        code: details?.distributorCode,
        mobile: details?.telephone,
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
      });
    }
  }, [customerDetailsResponse]);

  console.log('customerDetails: ', customerDetails);

  return (
    <div>
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddCustomerDrawer}
        type={isOpenDrawer?.type}
        isLoading={getCustomerDetailsResponseIsLoading}
        isError={false}
        btnIsLoading={false}
        btnText={false ? 'Please Wait...' : 'Save'}
        isBtnDisabled={false}
        onSubmit={onSave}
        tabs={tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="Customer"
      />
      <Modal
        open={errorModal.show}
        onClickClose={() =>
          setErrorModal({
            show: false,
            message: '',
          })
        }
        modalContent={
          <WarningModal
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
        }
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </div>
  );
};
