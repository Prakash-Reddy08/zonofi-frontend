import React, { useMemo, useState } from 'react';
import { Drawer, SelectChangeEvent, Tab, Tabs } from '@mui/material';
import {
  ChatActionType,
  MessageType,
  SHARED_SVGS,
  TabNavigator,
  ThemeContext,
  WarningModal,
  colors,
} from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import dayjs from 'dayjs';

import {
  CreateCustomerCfa,
  CreateCustomerDivisionCode,
  CreateCustomerRequest,
  CustomerFormDetails,
  dispatch,
  getChatActionDrawer,
  getConfigByDrawerKey,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getSelectedMessageData,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useCreateCustomerMutation,
  useLazyGetAllStatesQuery,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
// import { ChatDrawerCreateOrderUploadFileTab } from './chat-drawer-create-order-upload-file';
// import { ChatDrawerForCreateOrderInputText } from './chat-drawer-create-order-input-text';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { useDrawer } from '@zonofi/seller-utilities';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { usePubNub } from 'pubnub-react';
import { CustomerDrawerDivisionSection } from 'libs/commerce/masters-stack/src/lib/customer-add-drawer/customer-drawer-division-section';
import CustomerCfaDivisionTag from 'libs/commerce/masters-stack/src/lib/customer-details-drawer/customer-cfa-division-tag';
import { CustomerDrawerCfaSection } from 'libs/commerce/masters-stack/src/lib/customer-add-drawer/customer-drawer-cfa-section';

type TabType = 'UploadFile' | 'InputText';

interface ChatDrawerForCreateCustomerProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatDrawerForCreateCustomer: React.FC<
  ChatDrawerForCreateCustomerProps
> = ({ publishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const [currentTab, setCurrentTab] = useState<TabType>('UploadFile');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const [currentStep, setCurrentStep] = useState(0);

  const onCloseDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_ORDERS,
        suggestions: [],
        entityId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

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
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();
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
    tabIcons: [
      // {
      //   icon: SHARED_SVGS.ChechBoxGreySVG,
      //   focused: SHARED_SVGS.CheckBoxGreenSVG,
      // },
      // {
      //   icon: SHARED_SVGS.ChechBoxGreySVG,
      //   focused: SHARED_SVGS.CheckBoxGreenSVG,
      // },
      // {
      //   icon: SHARED_SVGS.ChechBoxGreySVG,
      //   focused: SHARED_SVGS.CheckBoxGreenSVG,
      // },
    ],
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

  const renderTabs = () => {
    return (
      <Tabs
        value={currentTab}
        onChange={(e, newVal: TabType) => {
          setCurrentTab(newVal);
        }}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-around',
        }}
      >
        <Tab
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: currentTab !== 'UploadFile' ? '#808285' : '#285376',
            textTransform: 'none',
            flex: 1,
            width: '40%',
          }}
          value={'UploadFile'}
          label={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: currentTab !== 'UploadFile' ? '#808285' : '#285376',
              }}
            >
              Customer Info
            </span>
          }
        />
        <Tab
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: currentTab !== 'InputText' ? '#808285' : '#285376',
            textTransform: 'none',
            flex: 1,
            width: '40%',
          }}
          value={'InputText'}
          label={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: currentTab !== 'InputText' ? '#808285' : '#285376',
              }}
            >
              Other Details
            </span>
          }
        />
      </Tabs>
    );
  };

  const pubnub = usePubNub();
  const selectedMessageData = useAppSelector(getSelectedMessageData);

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
            const { actions, timetoken, channel } = selectedMessageData;

            // onSave();
            setCurrentStep(1);

            // pubnub.addMessageAction({
            //   channel: channel || '',
            //   messageTimetoken: String(timetoken),
            //   action: { type: 'acceptCustomer', value: 'done' },
            // });
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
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

    const workspaceId = useAppSelector(getWorkspaceId);

    let newCustomer: CreateCustomerRequest = {
      senderWorkspaceId: workspaceId,
      phone: '091' + customerDetails?.mobile,
      customerDetails: {
        name: customerDetails?.name,
        companyName: customerDetails?.firmName,
        telephone: '091' + customerDetails?.mobile,
        email: customerDetails?.email,
        CSTNumber: customerDetails?.cst,
        gstin: customerDetails?.gst,
        dlNumber: customerDetails?.dlNumber,
        dlExpiry: customerDetails?.dlExpiry
          ? dayjs(customerDetails?.dlExpiry, 'DD/MM/YYYY').format('YYYY-MM-DD')
          : '',
        distributorCode: customerDetails?.code,
        physicalAddress: {
          address1: customerDetails?.address1,
          address2: customerDetails?.address2,
        },
        shippingAddress: {
          shippingAddress1: customerDetails?.shippingAddress1,
          shippingAddress2: customerDetails?.shippingAddress2,
          city: customerDetails?.shippingCity,
          state: customerDetails?.shippingState?.label,
          countryCode: customerDetails?.shippingCountry,
          pincode: customerDetails?.shippingPin,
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
    // createCustomerAPI({
    //   workspaceId: workspaceId,
    //   body: newCustomer,
    // });
  };

  // const step2 = () => {
  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         flexDirection: 'column',
  //         alignItems: 'stretch',
  //         flex: 1,
  //         // margin: 20,
  //       }}
  //     >
  //       <CustomerDrawerDivisionSection
  //         setFormEdited={setFormEdited}
  //         customerDetails={customerDetails}
  //         setCustomerDetails={setCustomerDetails}
  //         divisionDropdownOptions={divisionDropdownOptions}
  //         onOpenDivisionDropdown={onOpenDivisionDropdown}
  //         isFetching={divisionsAPIResponse?.isFetching}
  //       />
  //       <CustomerDrawerCfaSection
  //         setFormEdited={setFormEdited}
  //         customerDetails={customerDetails}
  //         setCustomerDetails={setCustomerDetails}
  //       />
  //       {/* <CustomerDrawerTeamSection /> */}
  //     </div>
  //   );
  // };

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
          <div className="header">
            <div className="title">
              <span className="heading" style={theme.fontConfig.regular}>
                Create Customer
              </span>
              <span className="sub-heading">
                <Avatar
                  size="mini"
                  imgUrl={SHARED_SVGS.SidebarSalesIcon}
                  title={channelName}
                  id={id}
                />
                New Customer
              </span>
            </div>
            <COMMS_SVGS.CloseCross
              color={colors.gray.primary}
              onClick={onCloseDrawer}
              style={{ cursor: 'pointer' }}
            />
          </div>
          <div className="divider" />
          <div className="contents">
            {/* {renderTabs()} */}
            {currentStep === 0 ? (
              <TabNavigator TabList={tabs} hideTabHeader={tabs?.length === 1} />
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  flex: 1,
                  // margin: 20,
                }}
              >
                <CustomerDrawerDivisionSection
                  setFormEdited={setFormEdited}
                  customerDetails={customerDetails}
                  setCustomerDetails={setCustomerDetails}
                  divisionDropdownOptions={divisionDropdownOptions}
                  onOpenDivisionDropdown={onOpenDivisionDropdown}
                  isFetching={false}
                  // isFetching={divisionsAPIResponse?.isFetching}
                />
                <CustomerDrawerCfaSection
                  setFormEdited={setFormEdited}
                  customerDetails={customerDetails}
                  setCustomerDetails={setCustomerDetails}
                />
                {/* <CustomerDrawerTeamSection /> */}
              </div>
            )}
            {renderFooter()}
          </div>
        </div>
      </Drawer>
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
          onCloseDrawer();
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
