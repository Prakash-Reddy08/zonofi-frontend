import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazySearchCustomerQuery,
  getWorkspaceId,
  AssignedTeamMemberAction,
  useAddCustomersMutation,
  dispatch,
  updateChecklistItemCompleted,
  getShowChecklistSidebar,
  updateActiveChecklistTaskItem,
  getChecklistSidebarCompletionStatus,
  getUserId,
  getActiveChecklistTaskItem,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  CustomerListStatusTag,
  LoadingSpinner,
  ThemeContext,
  DrawerTab,
  TabNavigator,
  Environment,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { View, Text, Modal } from 'react-native';
import CustomerCfaList from './customer-cfa-list';
import CustomerDetails from '../customer-details/customer-details';
import Icon from 'react-native-easy-icon';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import './customer-details-drawer.scss';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';
import { CustomFieldsView } from './common';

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
  const userId = useAppSelector(getUserId);
  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);
  const updatedChecklistItemsStatus = useAppSelector(
    getChecklistSidebarCompletionStatus
  );
  const currentActiveChecklistItem = useAppSelector(getActiveChecklistTaskItem);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isLoading, setIsLoading] = useState(true);
  const [customerDetails, setCustomerDetails] = useState<any>({});
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState(0);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [teamMembers, setTeamMembers] = useState<any>([]);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const [isHovered, setIsHovered] = useState(false);
  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();

  const [getCustomerDetails] = useLazySearchCustomerQuery();

  useEffect(() => {
    (window as any).closeCustomerDetailsDrawer = () => {
      setOpenDrawer(false);
    };
    (window as any).openCustomerDetailsDrawer = () => {
      setOpenDrawer(true);
    };
    return () => {
      delete (window as any).closeCustomerDetailsDrawer;
    };
  }, []);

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
        creditLimitPeriod: data?.creditLimitPeriod,
        language: data?.languageCode
          ? data.languageCode === 'en'
            ? 'English'
            : 'Hindi'
          : '-',
        priceLists: data?.priceLists,
        segments: data?.segments,
        routes: data?.routes,
        teamMembers: data?.teamMembers,
        shippingAddress: data?.shippingAddress?.shippingAddress1,
        shippingCityName: data?.cityName,
        ShippingState: data?.stateDetails?.name,
        shippingPincode: data?.shippingAddress?.pincode,
        attributeValues: data?.attributeValues || {},
      });
      // setCustomerName(data.companyName);
      setIsLoading(false);
    }
  };

  const updateSelectedCfaDivisionDetails = async (
    updatedCfaDivision: any,
    cfaCode: string
  ) => {
    const formatDivisionCodes = (divisions) =>
      divisions?.map((div) => ({ code: div?.code })) || [];

    let remainingCfaCode = customerDetails?.cfaDetails;

    if (!remainingCfaCode) {
      remainingCfaCode = [];
    } else if (cfaCode) {
      remainingCfaCode = remainingCfaCode
        .filter((cfa) => cfa?.cfaCode !== cfaCode)
        .map((cfa) => ({
          divisionCodes: formatDivisionCodes(cfa?.divisions),
          cfaCode: cfa?.cfaCode,
          salesOrg: '',
        }));
    } else {
      const updatedCfa = updatedCfaDivision?.[0];

      remainingCfaCode = remainingCfaCode.map((cfa) =>
        cfa?.cfaCode === updatedCfa?.cfaCode
          ? {
              divisionCodes: updatedCfa?.divisionCodes,
              cfaCode: updatedCfa?.cfaCode,
              salesOrg: '',
            }
          : {
              divisionCodes: formatDivisionCodes(cfa?.divisions),
              cfaCode: cfa?.cfaCode,
              salesOrg: '',
            }
      );
    }

    const payload = {
      sellerWorkspaceId: workspaceId,
      customers: [
        {
          senderWorkspaceId: workspaceId,
          phone: customerDetails?.phoneNumber,
          customerDetails: {
            name: customerDetails?.name,
            companyName: customerDetails?.companyName,
            telephone: customerDetails?.phoneNumber,
            customerCode: customerDetails?.customerCode,
            importSource: 'manual',
          },
          cfa: remainingCfaCode,
        },
      ],
    };

    try {
      await createCustomersAPI(payload);
    } catch (error) {
      console.error('Failed to create customer:', error);
    }
    handleGetCustomerDetails();
  };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={<></>}
          // icon={
          //   focus ? (
          //     isPharmConnect ? (
          //       <img src={SVGS.DetailsGreen} />
          //     ) : (
          //       <img src={SVGS.DetailsBlue} />
          //     )
          //   ) : (
          //     <img src={SVGS.Details} />
          //   )
          // }
        />
      ),
      tabView: (
        <CustomerDetails
          customerDetails={customerDetails}
          setSegmentDrawerType={setSegmentDrawerType}
          setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
          setOpenDrawer={setOpenDrawer}
          setTab={setTab}
          closeDrawer={closeDrawer}
          assignActionHandler={assignActionHandler}
          handleGetCustomerDetails={handleGetCustomerDetails}
          // enableIcon={enableIcon}
          // enableIcon={enableIcon}
        />
        /* <TabNavigator TabList={enableIcon ? tabs : tabs.slice(0, 2)} /> */
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text={`CFA/Divisions (${customerDetails?.cfaDetails?.length})`}
          icon={<></>}
          // icon={
          //   focus ? (
          //     isPharmConnect ? (
          //       <img src={SVGS.CFAGreen} />
          //     ) : (
          //       <img src={SVGS.CFAblue} />
          //     )
          //   ) : (
          //     <img src={SVGS.CFA} />
          //   )
          // }
        />
      ),
      tabView: (
        <CustomerCfaList
          data={customerDetails?.cfaDetails}
          isLoading={false}
          type={'Customer'}
          updateSelectedCfaDivisionDetails={updateSelectedCfaDivisionDetails}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab focused={focus} text={'Custom Fields'} icon={<></>} />
      ),
      tabView: (
        <CustomFieldsView
          attributeValues={customerDetails?.attributeValues || {}}
        />
      ),
    },
  ];

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    if (open) {
      handleGetCustomerDetails();
    }
  }, [open]);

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
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          dispatch(updateChecklistItemCompleted('View and Edit Customer'));
          setOpenDrawer(false);
          setCustomerDetails({});
          closeDrawer();
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 9999,
        }}
        className="customer-details-drawer-container"
        overlayOpacity={0.2}
      >
        {isLoading ? (
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: 20,
                paddingBottom: 0,
                // backgroundColor: theme.drawer.header,
                backgroundColor: 'white',
                alignItems: 'flex-start',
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
                  {/* <span className="avatar_icon">
                    {customerDetails?.customerName ? (
                      <ZoAvatar
                        title={customerDetails.customerName}
                        shape="round"
                        variant={AvatarSizeVariants.LARGE}
                      />
                    ) : (
                      <ZoAvatar
                        title="Unknown"
                        shape="round"
                        variant={AvatarSizeVariants.LARGE}
                      />
                    )}
                  </span> */}

                  <div
                    style={{
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      fontSize: 16,
                      textTransform: 'capitalize',
                    }}
                    title={
                      ellipsisEnabled &&
                      customerDetails?.customerName?.length > 15
                        ? customerDetails?.customerName
                        : undefined
                    }
                  >
                    {truncateText(
                      customerDetails?.customerName || '',
                      15,
                      ellipsisEnabled
                    )}
                  </div>
                  {/* {customerDetails?.status === 'N' && (
                    <span title={'WhatsApp Disabled'}>
                      <span
                        className="icon"
                        style={{ display: 'flex', alignItems: 'center' }}
                      >
                        <img
                          width={24}
                          src={SHARED_SVGS.WhatsAppDisableIcon}
                          alt={'WhatsApp Disabled'}
                        />
                      </span>
                    </span>
                  )} */}
                  <CustomerListStatusTag isActive={customerDetails.isActive} />
                  {/* <span className='headStatus'>
                    {customerDetails.invitationNotSent && (
                      <span title={'WhatsApp Disabled'}>
                        <span className="icon">
                          <img
                            src={SHARED_SVGS.WhatsAppDisableIcon}
                            alt={'WhatsApp Disabled'}
                          />
                        </span>
                      </span>
                    )}
                    {customerDetails.invitationNotSent && (
                      <span className="notsent">Not Sent</span>
                    )}
                    {customerDetails.invitationSent && (
                      <span className="invitesent">Invite Sent</span>
                    )}
                    {customerDetails.newEntry && (
                      <span className="new-entry">New Entry</span>
                    )}
                  </span> */}
                </View>
                {/* <Text>{renderStatus(customerDetails.status)}</Text> */}
              </View>
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                }}
              >
                {onClickEdit ? (
                  <div className="customer-details-drawer-edit-icon">
                    <img
                      src={SHARED_SVGS.EditPencilBlack}
                      alt="edit-icon"
                      className="edit-button"
                      style={{
                        height: 20,
                        cursor: 'pointer',
                        padding: 8,
                      }}
                      onClick={() => {
                        setOpenDrawer(false);
                        // closeDrawer();
                        isChecklistSidebarRendering &&
                          (() => {
                            !updatedChecklistItemsStatus[userId]?.find(
                              (item) =>
                                item?.title === 'View and Edit Customers'
                            )?.isCompleted &&
                              (() => {
                                dispatch(
                                  updateChecklistItemCompleted(
                                    'View and Edit Customers'
                                  )
                                );
                                // dispatch(updateActiveChecklistTaskItem('Add Customer'));
                              })();
                            currentActiveChecklistItem ===
                            'Review Customer List'
                              ? dispatch(
                                  updateActiveChecklistTaskItem(
                                    'View and Edit Customers'
                                  )
                                )
                              : dispatch(
                                  updateActiveChecklistTaskItem('Add Customer')
                                );
                          })();
                        onClickEdit &&
                          onClickEdit(selectedId, customerCode ?? '');
                      }}
                    />
                  </div>
                ) : null}

                <div
                  className="customer-details-drawer-close-icon"
                  onClick={() => {
                    isChecklistSidebarRendering &&
                      (() => {
                        !updatedChecklistItemsStatus[userId]?.find(
                          (item) => item?.title === 'View and Edit Customers'
                        )?.isCompleted &&
                          (() => {
                            dispatch(
                              updateChecklistItemCompleted(
                                'View and Edit Customers'
                              )
                            );
                            // dispatch(updateActiveChecklistTaskItem('Add Customer'));
                          })();
                        currentActiveChecklistItem === 'Review Customer List'
                          ? dispatch(
                              updateActiveChecklistTaskItem(
                                'View and Edit Customers'
                              )
                            )
                          : dispatch(
                              updateActiveChecklistTaskItem('Add Customer')
                            );
                      })();
                  }}
                >
                  <img
                    src={SHARED_SVGS.CloseIconNew}
                    alt="close-icon"
                    onMouseLeave={handlePressOut}
                    onClick={() => {
                      // closeDrawer();
                      setIsCustomerDetailsDrawerOpen?.(false);
                      setOpenDrawer(false);
                    }}
                    className="close-button"
                  />
                </div>
              </div>
            </View>
            <TabNavigator
              TabList={salesView ? tabs : tabs.slice(0, 2)}
              setSelectedTab={setSelectedTab}
              backgroundColor="white"
            />
          </>
        )}
      </Drawer>
    </Modal>
  );
};

export default CustomerDetailsDrawer;
