import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazySearchCustomerQuery,
  getWorkspaceId,
  AssignedTeamMemberAction,
  dispatch,
  getActiveTourTooltipIndex,
  updateActiveTourTooltipIndex,
  getTourDataFromFirbase,
  getActiveChecklistItemIndex,
  getIsTourActive,
  InputCfa,
  OutputCfa,
  getActionToastData,
  updateActionToastDataVisibility,
  updateTourProgress,
  addAllCustomerContacts,
  useOrgsUpdateCustomersMutation,
  getCustomerContactData,
  resetSaveTrigger,
  getSaveTrigger,
} from '@zonofi/seller-rtk-store';
import {
  CustomerListStatusTag,
  ThemeContext,
  DrawerTab,
  TabNavigator,
  SHARED_SVGS,
  CustomBeacon,
  CustomSvg,
  Tooltip,
} from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { Drawer } from '@mui/material';
import { View } from 'react-native';
import CustomerCfaList from './customer-cfa-list';
import { CustomerDetails } from '../customer-details/customer-details';
import Icon from 'react-native-easy-icon';
import './customer-details-drawer.scss';
import { CustomFieldsView } from './common';
import { TailSpin } from 'react-loader-spinner';
import { GrowCustomerContacts, MultiToast } from '@zonofi/seller-design-system';
import { toast } from 'react-toastify';
import { isEmpty } from 'lodash';
export interface CustomerDetailsDrawer {
  open: boolean;
  assignActionHandler?: (assignedTeamMember: AssignedTeamMemberAction) => void;
  closeDrawer: () => void;
  editableView?: boolean;
  selectedId: string;
  customerCode?: string;
  enableIcon?: boolean;
  includeSku?: boolean;
  onClickEdit?: (selectedCustomerId: any, customerCode: string) => void;
  setSegmentDrawerType?: React.Dispatch<
    React.SetStateAction<'remove' | 'assign' | null>
  >;
  setTab?: React.Dispatch<React.SetStateAction<number>>;
  setIsCustomerDetailsDrawerOpen?: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  ellipsisEnabled?: boolean;
}

export const CustomerDetailsDrawer: React.FC<CustomerDetailsDrawer> = ({
  open,
  closeDrawer,
  selectedId,
  customerCode,
  enableIcon,
  includeSku = false,
  onClickEdit,
  setIsCustomerDetailsDrawerOpen,
  setSegmentDrawerType,
  setTab,
  ellipsisEnabled = true,
  assignActionHandler,
}) => {
  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const actionToastData = useAppSelector(getActionToastData);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isLoading, setIsLoading] = useState(true);
  const [customerDetails, setCustomerDetails] = useState<any>({});
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState(0);

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const currentChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const [updateCustomerAPI] = useOrgsUpdateCustomersMutation();
  const isTourActive = useAppSelector(getIsTourActive);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const getCustomerContactsDetails = useAppSelector(getCustomerContactData);
  const salesView = selectedPrincipal?.type === 'S';
  const saveTrigger = useAppSelector(getSaveTrigger);
  const previousTimestamp = useRef(0);

  // const [updateCustomerAPI, updateCustomerAPIResponse] =
  //   useAddCustomersMutation();

  const [getCustomerDetails] = useLazySearchCustomerQuery();

  const transform = (input: InputCfa[]): OutputCfa[] => {
    return input.map(({ salesOrg, cfaCode, divisions }) => ({
      salesOrg,
      cfaCode,
      divisionCodes: divisions.map((d) => ({ code: d.code })),
    }));
  };

  const handleGetCustomerDetails = async () => {
    setIsLoading(true);
    let requestObject: any = {
      workspaceId: workspaceId,
      inviteId: selectedId,
      includeInactive: true,
      includeCFA: true,
      customerCode,
      includeTeamMembers: true,
      includeAttributes: true,
    };
    const response = await getCustomerDetails(requestObject);
    if (response && response.isSuccess && response.data) {
      let data = response.data;
      const customerContactList = data?.contacts
        ?.filter((item) => response?.data?.telephone !== item?.mobile)
        .map((item) => ({
          id: item.id,
          email: item.email,
          mobile: item.mobile,
          displayName: item.displayName,
          profileName: item.profileName,
          communicationPreferences: item.communicationPreferences ?? [],

          new: false,
        }));
      dispatch(addAllCustomerContacts(customerContactList));
      setCustomerDetails({
        customerCode: data?.distributorCode,
        companyName: data?.companyName,
        phoneNumber: data?.invite?.phone,
        phoneNumber2: data?.invite?.phone2,
        telephone: data?.telephone,
        emailId: data?.email,
        gstNumber: data?.gstin,
        cstNumber: data?.CSTNumber,
        dlNumber: data?.dlNumber,
        dlExpiryDate: data?.dlExpiry,
        name: data?.name,
        inviteId: data?.inviteId,
        group:
          data?.['customerGroups']?.length !== 0
            ? data?.['customerGroups']
            : '-',
        address: data?.physicalAddress?.address1,
        pincode: data?.postalCode,
        cityName: data?.cityName,
        state: data?.stateDetails?.name,
        customerName: data?.companyName,
        isActive: data?.invite?.isActive,
        status: data?.invite?.status,
        cfaDetails: data?.cfa,
        customerCfaDivisionCodes: transform(data?.cfa),
        creditLimitPeriod: data?.creditLimitPeriod,
        creditLimit: data?.grossCreditLimit,
        language: data?.languageCode
          ? data.languageCode === 'en'
            ? 'English'
            : 'Hindi'
          : '-',
        priceLists: data?.priceLists,
        segments: data?.segments,
        routes: data?.routes,
        customerLifeCycleGroups: data?.customerLifeCycleGroups,
        teamMembers: data?.teamMembers,
        shippingAddress: data?.shippingAddress?.shippingAddress1,
        shippingCityName: data?.cityName,
        ShippingState: data?.stateDetails?.name,
        shippingPincode: data?.shippingAddress?.pincode,
        attributeValues: data?.attributeValues || {},
        importSource: data?.importSource,
      });
      // setCustomerName(data.companyName);
      setIsLoading(false);
    }
  };

  const onSave = async () => {
    const contactsDetails = getCustomerContactsDetails?.map((each) => {
      return {
        ...(!each?.new ? { id: each?.id } : {}),
        email: each?.email,
        mobile: each?.mobile,
        displayName: each?.displayName,
        profileName: each?.profileName,
        communicationPreferences: each?.communicationPreferences,
      };
    });
    const body = {
      senderWorkspaceId: workspaceId,
      phone: customerDetails?.phoneNumber,
      inviteId: customerDetails?.inviteId,
      contacts: contactsDetails,
      customerDetails: {
        name: customerDetails?.name,
        companyName: customerDetails?.companyName,
        telephone: customerDetails?.telephone,
        email: customerDetails?.emailId,
        customerCode: customerDetails?.customerCode,
        physicalAddress:
          Object.keys(customerDetails?.address)?.length !== 0
            ? customerDetails?.address
            : undefined,
        stateDetails: customerDetails?.state,
        stateCode: customerDetails?.pincode,
        shippingAddress: customerDetails?.shippingAddress,
        postalCode: customerDetails?.pincode,
        languageCode: customerDetails?.language,
        ...(customerDetails?.countryId
          ? { countryId: customerDetails?.countryId }
          : {}),
        cityName: customerDetails?.cityName,
        city: customerDetails?.cityName,
        gstin: customerDetails?.gstNumber,
        CSTNumber: customerDetails?.cstNumber,
        grossCreditLimit: !isEmpty(customerDetails?.grossCreditLimit)
          ? Number(customerDetails?.grossCreditLimit)
          : undefined,
        creditLimitPeriod: !isEmpty(customerDetails?.creditLimitPeriod)
          ? Number(customerDetails?.creditLimitPeriod)
          : undefined,
      },
    };
    try {
      await updateCustomerAPI({
        workspaceId: workspaceId,
        inviteId: customerDetails?.inviteId || '',
        body: body,
      }).unwrap();
      handleGetCustomerDetails();
      toast.success('Customer details updated successfully');
    } catch (error) {
      toast.error('Customer details failed to update');
      console.error('Failed to update customer:', error);
    }
  };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab focused={focus} text="Details" />
      ),
      tabView: (
        <CustomerDetails
          customerDetails={customerDetails}
          setSegmentDrawerType={setSegmentDrawerType}
          setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
          setTab={setTab}
          closeDrawer={closeDrawer}
          assignActionHandler={assignActionHandler}
          handleGetCustomerDetails={handleGetCustomerDetails}
        />
      ),
    },

    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text={`CFA/Divisions (${customerDetails?.cfaDetails?.length})`}
        />
      ),
      tabView: (
        <CustomerCfaList
          data={customerDetails?.cfaDetails}
          isLoading={false}
          type={'Customer'}
          customerDetails={customerDetails}
          handleGetCustomerDetails={handleGetCustomerDetails}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab focused={focus} text="Contact" />
      ),
      tabView: <GrowCustomerContacts module="customerDetails" />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab focused={focus} text={'Custom Fields'} />
      ),
      tabView: (
        <CustomFieldsView
          attributeValues={customerDetails?.attributeValues || {}}
          editCustomer={() => {
            onClickEdit && onClickEdit(selectedId, customerCode ?? '');
          }}
        />
      ),
    },
  ];

  useEffect(() => {
    if (open) {
      handleGetCustomerDetails();
    }
  }, [open]);
  useEffect(() => {
    if (
      saveTrigger?.shouldSave &&
      saveTrigger?.timestamp !== previousTimestamp.current
    ) {
      previousTimestamp.current = saveTrigger.timestamp;
      onSave();
      dispatch(resetSaveTrigger());
    }
  }, [saveTrigger]);

  const renderContext = (color: string, status: string, icon: any[]) => (
    <div style={{ flexDirection: 'row', alignItems: 'center' }}>
      <span
        style={{
          fontSize: 12,
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: color,
          marginRight: 5,
        }}
      >
        {status}
      </span>
      {icon?.length > 0 && (
        <Icon type={icon[0]} name={icon[1]} size={10} color={color} />
      )}
    </div>
  );

  const getStatus = (status: string) => {
    switch (status) {
      case 'P':
        return 'Invited';
      case 'N':
        return 'Not Invited';
      case 'A':
        return 'Accepted';
      default:
        return '';
    }
  };

  const renderStatus = (value: string) => {
    const status = getStatus(value);
    switch (value) {
      case 'P':
        return renderContext('#F39C26', status, ['entypo', 'back-in-time']);
      case 'N':
        return renderContext(theme.text.primary, status, []);
      case 'A':
        return renderContext('#4F9E52', status, ['antdesign', 'checkcircle']);
      default:
        return '';
    }
  };

  const truncateText = (
    text: string,
    maxLength: number,
    ellipsisEnabled: boolean
  ) => {
    if (ellipsisEnabled && text.length > maxLength) {
      return text.substring(0, maxLength) + '...';
    }
    return text;
  };

  return (
    <Drawer
      open={open}
      onClose={() => {
        setCustomerDetails({});
        closeDrawer();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: theme.drawer.background,
          width: '35%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      {isLoading ? (
        <div className="customer-add-drawer-spinner">
          <TailSpin height={26} width={26} color={'#0000FF'} />
        </div>
      ) : (
        <div className="customer-details-drawer-container tour-customer-details-drawer">
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 20,
              paddingBottom: 0,
              // backgroundColor: theme.drawer.header,
              backgroundColor: 'white',
              alignItems: 'center',
            }}
          >
            <View>
              <View
                style={[
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                  },
                ]}
              >
                <div
                  style={{
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    fontSize: 16,
                    textTransform: 'capitalize',
                  }}
                  title={
                    ellipsisEnabled &&
                    customerDetails?.customerName?.length > 50
                      ? customerDetails?.customerName
                      : undefined
                  }
                >
                  {truncateText(
                    customerDetails?.customerName || '',
                    50,
                    ellipsisEnabled
                  )}
                </div>
                <CustomerListStatusTag isActive={customerDetails.isActive} />
              </View>
            </View>
            <div
              style={{
                display: 'flex',
                gap: '4px',
                alignItems: 'center',
                boxSizing: 'border-box',
              }}
            >
              {onClickEdit ? (
                <Tooltip title="Edit" arrow>
                  <div
                    className={`customer-details-drawer-edit-icon ${
                      [2, 5].includes(currentTourStepIndex) && isTourActive
                        ? 'customer-details-drawer-edit-icon-disabled'
                        : ''
                    }`}
                    onClick={() => {
                      if (isTourActive) {
                        if (![2, 5].includes(currentTourStepIndex)) {
                          currentTourStepIndex === 3 &&
                            dispatch(
                              updateActiveTourTooltipIndex(
                                currentTourStepIndex + 1
                              )
                            );
                          onClickEdit &&
                            onClickEdit(selectedId, customerCode ?? '');
                          setIsCustomerDetailsDrawerOpen?.(false);
                        }
                      } else {
                        onClickEdit &&
                          onClickEdit(selectedId, customerCode ?? '');
                      }
                    }}
                  >
                    <SHARED_SVGS.EditIcon
                      color={
                        isTourActive && currentTourStepIndex === 2
                          ? '#8c8c8c'
                          : 'black'
                      }
                    />
                    {currentTourStepIndex === 3 && isTourActive && (
                      <CustomBeacon style={{ top: '16.5%', left: '-30%' }} />
                    )}
                  </div>
                </Tooltip>
              ) : null}
              <Tooltip title="Close" arrow>
                <div
                  className={`customer-details-drawer-close-icon ${
                    [2, 3].includes(currentTourStepIndex) && isTourActive
                      ? 'customer-details-drawer-close-icon-disabled'
                      : ''
                  } tour-customer-drawer-close-icon`}
                  onClick={() => {
                    if (isTourActive) {
                      if (![2, 3].includes(currentTourStepIndex)) {
                        setIsCustomerDetailsDrawerOpen?.(false);
                        if (currentTourStepIndex === 5) {
                          dispatch(
                            updateActiveTourTooltipIndex(
                              currentTourStepIndex + 1
                            )
                          );
                          const checklistItemId = tourDataFromFirebase?.find(
                            (tour) => tour.order === currentChecklistItemIndex
                          )?.id;
                          checklistItemId &&
                            updateTourProgress(checklistItemId);
                        }
                      }
                    } else {
                      setIsCustomerDetailsDrawerOpen?.(false);
                      closeDrawer();
                    }
                  }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.CloseIconNewComp}
                    colors={{
                      fill:
                        isTourActive && [2, 3].includes(currentTourStepIndex)
                          ? '#8c8c8c'
                          : '#000',
                    }}
                  />
                  {isTourActive && currentTourStepIndex === 5 && (
                    <CustomBeacon style={{ top: '70%', left: '25%' }} />
                  )}
                </div>
              </Tooltip>
            </div>
          </div>
          <TabNavigator
            TabList={salesView ? tabs : tabs.slice(0, 2)}
            setSelectedTab={setSelectedTab}
            backgroundColor="white"
          />
          {actionToastData.visibility && (
            <MultiToast
              toastsInfoList={[
                {
                  open: actionToastData.visibility,
                  onClose: () =>
                    dispatch(updateActionToastDataVisibility(false)),
                  toastType: actionToastData.type,
                  title: actionToastData.title,
                  description: actionToastData.description,
                  showButton: false,
                },
              ]}
            />
          )}
        </div>
      )}
    </Drawer>
  );
};

export default CustomerDetailsDrawer;
