import React, { useMemo, useState } from 'react';
import { Drawer, SelectChangeEvent } from '@mui/material';
import { TabNavigator, ThemeContext, WarningModal } from '@zonofi/shared';
import {
  CreateCustomerCfa,
  CreateCustomerDivisionCode,
  CustomerFormDetails,
  dispatch,
  getChatActionDrawer,
  getConfigByDrawerKey,
  getPrincipalWorkspaceDetails,
  getUserData,
  getWorkspaceId,
  closeChatActionDrawer,
  useAppSelector,
  useLazyGetAllStatesQuery,
  useLazyGetDivisionsQuery,
  useUpdateCustomersMutation,
  getSelectedMessage,
} from '@zonofi/seller-rtk-store';
import { MessageType } from '@zonofi/common';
import { useDrawer } from '@zonofi/seller-utilities';
import { usePubNub } from 'pubnub-react';
import {
  CustomerDrawerDivisionSection,
  CustomerDrawerCfaSection,
} from '@zonofi/commerce-customers-stack';
import { DrawerHeader } from '../drawer-header';

interface ChatDrawerForCreateCustomerProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatDrawerForCreateCustomer: React.FC<
  ChatDrawerForCreateCustomerProps
> = () => {
  const { theme } = React.useContext(ThemeContext);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const [currentStep, setCurrentStep] = useState(0);

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const detailsInitialState: CustomerFormDetails = useMemo(() => {
    return {
      id: '',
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

  const [divisionDropdownOptions, setDivisionDropdownOptions] = useState<
    { value: string; label: string }[]
  >([]);

  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [updateCustomerAPI, updateCustomerResponse] =
    useUpdateCustomersMutation();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  const drawerConfig = useAppSelector(
    getConfigByDrawerKey('ChatCustomerDrawer')
  );

  React.useEffect(() => {
    console.log('I am re rendering again & again');
  }, []);

  React.useEffect(() => {
    return () => {
      console.log('I am un mounting again & again');
    };
  }, []);

  const pubnub = usePubNub();
  const { envelope: selectedMessageData } =
    useAppSelector(getSelectedMessage) || {};

  React.useEffect(() => {
    if (updateCustomerResponse?.isError || updateCustomerResponse?.isSuccess) {
      const { timetoken, channel } = selectedMessageData || {};

      pubnub.addMessageAction({
        channel: channel || '',
        messageTimetoken: String(timetoken),
        action: { type: 'acceptCustomer', value: 'done' },
      });
      onCloseDrawer();
    }
  }, [updateCustomerResponse]);

  React.useEffect(() => {
    if (divisionsAPIResponse?.isSuccess) {
      const divisionList = divisionsAPIResponse?.data?.divisions?.map(
        (division) => {
          return { value: division?.code, label: division?.name };
        }
      );
      setDivisionDropdownOptions(divisionList);
    }
  }, [divisionsAPIResponse]);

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
    shippingState: shippingStateOptions,
  };

  const onOpenStatesDropdown = () => {
    getStatesAPI();
  };
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const onOpenDivisionDropdown = () => {
    divisionsAPI({
      workspaceId: selectedPrincipal?.sellerId,
    });
  };

  React.useEffect(() => {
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

  const linkCustomComponent = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          flex: 1,
          // margin: 20,
        }}
      >
        <></>
      </div>
    );
  };

  const { tabs, inputValidator } = useDrawer({
    drawerConfig,
    onChange,
    formDetails: customerDetails,
    tabIcons: [],
    dropdownOptions: {
      state: dropdownOptions?.state,
      shippingState: dropdownOptions?.shippingState,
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
      cfaDivisionLink: linkCustomComponent(),
    },

    disabledInputs: {
      country: true,
      shippingCountry: true,
    },
  });

  const renderFooter = () => (
    <div className="action-footer">
      <div className="action-bar">
        <button
          style={theme.fontConfig.semiBold}
          onClick={() => onCloseDrawer()}
          className="secondary"
        >
          Cancel
        </button>
        <button
          style={theme.fontConfig.semiBold}
          onClick={() => {
            if (currentStep === 0) {
              onSave();
            } else {
              createPayload();
            }
          }}
        >
          {currentStep === 0 ? 'Next' : 'Create'}
        </button>
      </div>
    </div>
  );

  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData)?.inviteId;

  const createPayload = () => {
    const divisions: CreateCustomerDivisionCode[] =
      customerDetails?.division?.map((selectedVal) => {
        return {
          code: selectedVal?.value,
        };
      });

    let cfa: CreateCustomerCfa[] = [];

    if (divisions?.length !== 0) {
      cfa = customerDetails?.cfa?.map((cfa) => {
        return {
          divisionCodes: divisions,
          cfaCode: cfa?.cfaCode,
          salesOrg: cfa?.salesOrg,
        };
      });
    }
    let newCustomer: any = {
      senderWorkspaceId: workspaceId,
      phone: '091' + customerDetails?.mobile,
      // customerDetails: {
      name: customerDetails?.name,
      companyName: customerDetails?.firmName,
      telephone: '091' + customerDetails?.mobile,
      email: customerDetails?.email,
      physicalAddress: {
        address1: customerDetails?.address1,
        address2: customerDetails?.address2,
      },
      postalCode: customerDetails?.pin,
      stateCode: customerDetails?.state?.value,
      countryCode: 'IN',
      cityName: customerDetails?.city,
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
    const { message } = selectedMessageData;

    console.log(inviteId, 'IIIIIIIIIIIINVITEID');
    updateCustomerAPI({
      workspaceId: workspaceId,
      inviteId: message.inviteId || '',
      body: newCustomer,
    });
  };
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

    setCurrentStep(1);
  };

  return (
    <div>
      <Drawer
        open={isOpen}
        onClose={onCloseDrawer}
        anchor="right"
        PaperProps={{
          sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
        }}
        id="chat-drawer-root"
      >
        <div className="chat-drawer-main" style={{ background: 'white' }}>
          <DrawerHeader
            onCloseActionDrawer={onCloseDrawer}
            action={actionDrawer?.type || ''}
          />
          <div className="divider" />
          <div className="contents">
            {currentStep === 0 ? (
              <TabNavigator TabList={tabs} hideTabHeader={tabs?.length === 1} />
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  flex: 1,
                  marginTop: 20,
                }}
              >
                <CustomerDrawerDivisionSection
                  setFormEdited={setFormEdited}
                  customerDetails={customerDetails}
                  setCustomerDetails={setCustomerDetails}
                  divisionDropdownOptions={divisionDropdownOptions}
                  onOpenDivisionDropdown={onOpenDivisionDropdown}
                  isFetching={false}
                />
                <CustomerDrawerCfaSection
                  setFormEdited={setFormEdited}
                  customerDetails={customerDetails}
                  setCustomerDetails={setCustomerDetails}
                />
              </div>
            )}
            {renderFooter()}
          </div>
        </div>
      </Drawer>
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
            onCloseDrawer();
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
    </div>
  );
};
