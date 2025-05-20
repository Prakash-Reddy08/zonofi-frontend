import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazySearchCustomerQuery,
  getWorkspaceId,
  AssignedTeamMemberAction,
  useAddCustomersMutation,
  dispatch,
  getActiveTourTooltipIndex,
  updateActiveTourTooltipIndex,
  useOrgsUpdateCustomersMutation,
  getTourDataFromFirbase,
  getActiveChecklistItemIndex,
  getIsTourActive,
} from '@zonofi/seller-rtk-store';
import {
  CustomerListStatusTag,
  ThemeContext,
  DrawerTab,
  TabNavigator,
  SHARED_SVGS,
  CustomBeacon,
  CustomSvg,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Drawer } from '@mui/material';
import { View } from 'react-native';
import CustomerCfaList from './customer-cfa-list';
import { CustomerDetails } from '../customer-details/customer-details';
import Icon from 'react-native-easy-icon';
import './customer-details-drawer.scss';
import { CustomFieldsView } from './common';
import { TailSpin } from 'react-loader-spinner';
import { updateTourProgress } from '@zonofi/seller-tour-stack';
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

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isLoading, setIsLoading] = useState(true);
  const [customerDetails, setCustomerDetails] = useState<any>({});
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState(0);

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const currentChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const isTourActive = useAppSelector(getIsTourActive);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';

  const [isHovered, setIsHovered] = useState(false);
  // const [updateCustomerAPI, updateCustomerAPIResponse] =
  //   useAddCustomersMutation();
  const [updateCustomerAPI, updateCustomerResponse] =
    useOrgsUpdateCustomersMutation();

  const [getCustomerDetails] = useLazySearchCustomerQuery();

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
        creditLimit: data?.grossCreditLimit,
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
        importSource: data?.importSource,
      });
      // setCustomerName(data.companyName);
      setIsLoading(false);
    }
  };

  const updateSelectedCfaDivisionDetails = async (
    updatedCfaDivision: any,
    cfaCode: string
  ) => {
    console.log(cfaCode, 'return the cfaCode');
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
      await updateCustomerAPI({
        workspaceId: workspaceId,
        inviteId: workspaceId || '',
        body: payload?.customers[0],
      });
    } catch (error) {
      console.error('Failed to create customer:', error);
    }
    handleGetCustomerDetails();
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
          updateSelectedCfaDivisionDetails={updateSelectedCfaDivisionDetails}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab focused={focus} text={'Custom Fields'} />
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
                <CustomerListStatusTag isActive={customerDetails.isActive} />
              </View>
            </View>
            <div
              style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
              }}
            >
              {onClickEdit ? (
                <div className="customer-details-drawer-edit-icon">
                  <CustomSvg
                    svg={SHARED_SVGS.EditPencilBlackComp}
                    colors={{
                      fill: currentTourStepIndex === 2 ? '#8c8c8c' : 'black',
                    }}
                    className="edit-button-customer"
                    style={{
                      height: 20,
                      cursor: 'pointer',
                      padding: 8,
                    }}
                    onClick={() => {
                      if (currentTourStepIndex !== 2) {
                        dispatch(
                          updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                        );
                        setIsCustomerDetailsDrawerOpen?.(false);
                        onClickEdit &&
                          onClickEdit(selectedId, customerCode ?? '');
                      }
                    }}
                  />
                  {currentTourStepIndex === 3 && <CustomBeacon />}
                </div>
              ) : null}

              <div
                className="customer-details-drawer-close-icon tour-customer-drawer-close-icon"
                onClick={() => {
                  if (![2, 3].includes(currentTourStepIndex)) {
                    isTourActive &&
                      (() => {
                        const checklistItemId = tourDataFromFirebase?.find(
                          (tour) => tour.order === currentChecklistItemIndex
                        )?.id;
                        checklistItemId && updateTourProgress(checklistItemId);
                      })();
                    dispatch(
                      updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                    );
                    setIsCustomerDetailsDrawerOpen?.(false);
                  }
                }}
                onMouseLeave={handlePressOut}
              >
                <CustomSvg
                  svg={SHARED_SVGS.CloseIconNewComp}
                  colors={{
                    fill: [2, 3].includes(currentTourStepIndex)
                      ? '#8c8c8c'
                      : '#000',
                  }}
                  className="close-button-customer"
                />
              </div>
            </div>
          </div>
          <TabNavigator
            TabList={salesView ? tabs : tabs.slice(0, 2)}
            setSelectedTab={setSelectedTab}
            backgroundColor="white"
          />
        </div>
      )}
    </Drawer>
  );
};

export default CustomerDetailsDrawer;
