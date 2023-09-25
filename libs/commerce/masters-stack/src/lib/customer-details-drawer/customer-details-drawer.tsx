/* eslint-disable-next-line */
import { DrawerTab, SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazySearchCustomerQuery,
  getWorkspaceId
} from '@zonofi/seller-rtk-store';
import {
  colors,
  CustomerListStatusTag,
  DropDownOptions,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, View, Text, Modal, Image, Dimensions } from 'react-native';
import ProductCfaList from '../product-cfa-list/product-cfa-list';
import CustomerCfaList from './customer-cfa-list';
import CustomerDetails from '../customer-details/customer-details';
import ProductOtherDetails from '../product-other-details/product-other-details';
import { flexRender } from '@tanstack/react-table';
import Icon from 'react-native-easy-icon';
import { any } from 'prop-types';

export interface CustomerDetailsDrawer {
  open: boolean;
  closeDrawer: () => void;
  editableView?: boolean;
  selectedId: string;
  enableIcon?: boolean;
  includeSku?: boolean;
}

export const CustomerDetailsDrawer: React.FC<CustomerDetailsDrawer> = ({
  open,
  closeDrawer,
  selectedId,
  enableIcon,
  includeSku = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isLoading, setIsLoading] = useState(true);
  const [customerDetails, setCustomerDetails] = useState<any>({});
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState(0);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';

  const [isHovered, setIsHovered] = useState(false);

  const [getCustomerDetails] = useLazySearchCustomerQuery();

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: (
       <View
          style={[
            styles.container,
            {
              backgroundColor: theme.drawer.background,
              marginHorizontal: '0.5%', 
              overflow: 'scroll',
            },
          ]}
        >
          <CustomerDetails
            customerDetails={customerDetails}
            // enableIcon={enableIcon}
          />
          {/* <TabNavigator TabList={enableIcon ? tabs : tabs.slice(0, 2)} /> */}
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFAs"
          icon={focus ? <img src={SVGS.CFAGreen} /> : <img src={SVGS.CFA} />}
        />
      ),
      tabView: (
        <View style={{ marginHorizontal: '1%', paddingTop: "1%" }}>
          <CustomerCfaList
            data={customerDetails?.cfaDetails}
            isLoading={false}
            type={"Customer"}
          />
        </View>
      ),
    },
  ];

  const handleGetCustomerDetails = async () => {
    setIsLoading(true);
    let requestObject: any = {
      workspaceId: workspaceId,
      inviteId: selectedId,
      includeInactive:true,
      includeCFA: true,
    };
    let response = await getCustomerDetails(requestObject);
    if (response && response.isSuccess && response.data) {
      let data = response.data;
      setCustomerDetails({
        customerCode: data?.distributorCode,
        phoneNumber: data?.invite?.phone,
        telephone: data?.telephone,
        emailId: data?.email,
        gstNumber: data?.gstin,
        cstNumber: data?.CSTNumber,
        dlNumber: data?.dlNumber,
        dlExpiryDate: data?.dlExpiry,
        group: data?.['customerGroups'],
        address: data?.physicalAddress?.Address1,
        pincode: data?.postalCode,
        cityName: data?.cityName,
        state: data?.stateDetails?.name,
        customerName: data?.companyName,
        isActive: data?.invite?.isActive,
        status: data?.invite?.status,
        cfaDetails: data?.cfa,
      });
      // setCustomerName(data.companyName);
      setIsLoading(false);
    }
  };

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    if (open) handleGetCustomerDetails();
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

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          closeDrawer();
          setCustomerDetails({});
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        {isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            <View style={{ flex: 2 }}></View>
            <View
              style={[styles.flex, { backgroundColor: theme.drawer.header }]}
            >
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingHorizontal: '3%',
                  marginTop: '3%',
                }}
              >
                <Text style={{ display: 'flex', flexDirection: 'column' }}>
                  <Text
                    style={[
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 22,
                        display: 'flex',
                        flexDirection: 'row',
                      },
                    ]}
                  >
                    <Text style={{ marginRight: '8px' }}>
                      {customerDetails.customerName}
                    </Text>
                    <CustomerListStatusTag
                      isActive={customerDetails.isActive}
                    />
                  </Text>
                  <Text>{renderStatus(customerDetails.status)} </Text>
                </Text>
                {isHovered ? (
                  <img
                    src={SVGS.HoverActive}
                    onMouseLeave={handlePressOut}
                    onClick={() => closeDrawer()}
                  />
                ) : (
                  <img
                    src={SVGS.Default}
                    onMouseEnter={handlePressIn}
                    onClick={() => closeDrawer()}
                  />
                )}
              </View>
            </View>
            <TabNavigator
              TabList={salesView ? tabs : tabs.slice(0, 2)}
              setSelectedTab={setSelectedTab}
            />
          </>
        )}
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    height: '78%',
    width: '100%',
  },
  drawer: {
    width: '35%',
    zIndex: 999999,
    paddingHorizontal: '3%',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regular: {
    fontSize: 20,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  flex: { flex: 2 },
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    color: colors.white.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    borderRadius: 8,
    width: '15vw',
    height: 'auto',
    minHeight: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  borderStyle2: {
    borderRadius: 8,
    minWidth: '15vw',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
  },
  facetValue: {
    width: 'auto',
    maxWidth: '100%',
    height: 19,
    borderRadius: 3,
    backgroundColor: colors.tealBlue.color,
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  dropDown: { marginTop: '1%', width: '15vw' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  subContainer: { justifyContent: 'space-between', marginLeft: 10 },
});
export default CustomerDetailsDrawer;
