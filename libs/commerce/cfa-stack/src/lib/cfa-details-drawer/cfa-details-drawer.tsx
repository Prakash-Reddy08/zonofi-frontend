import React, { useContext } from 'react';
import { SVGS, DrawerHeader } from '@zonofi/commerce-design-system';
import {
  ThemeContext,
  TabNavigator,
  DrawerTab,
  LoadingSpinner,
  Tooltip,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import _ from 'lodash';
import CfaCustomerList from '../cfa-customer-list/cfa-customer-list';
import { CfaDetails } from '../cfa-details/cfa-details';
import { useCfaDetailsDrawer } from './use-cfa-details-drawer';
import './cfa-details-drawer.scss';
import { Drawer } from '@mui/material';
import { View, Text } from 'react-native';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

interface CfaDetailsDrawerProps {
  header: string;
  open: boolean;
  onClose: () => void;
  locationId: string;
  cfaCode?: string;
}

export const CfaDetailsDrawer: React.FC<CfaDetailsDrawerProps> = ({
  header,
  open,
  onClose,
  locationId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const {
    details,
    customerData,
    cfaAndDivisionCustomers,
    closeDrawer,
    setSelectedTab,
    isLoading,
  } = useCfaDetailsDrawer({
    onClose,
    locationId,
  });

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          // icon={
          //   focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          // }
        />
      ),
      tabView: <CfaDetails locationId={locationId} details={details} />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Customer"
          // icon={
          //   focus ? (
          //     <img src={SVGS.UserGreen} />
          //   ) : (
          //     <img src={SVGS.DefaultUser} />
          //   )
          // }
        />
      ),
      tabView: (
        <div style={{ zIndex: 0 }}>
          <CfaCustomerList
            data={customerData}
            isLoading={cfaAndDivisionCustomers?.isFetching}
          />
        </div>
      ),
    },
  ];

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: 'none',
        },
      }}
    >
      {isLoading ? (
        <div className="cfa-details-drawer-loading">
          <LoadingSpinner size={'large'} />
        </div>
      ) : (
        <>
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
            {/* <DrawerHeader
              header={details?.supplierName}
              onClose={closeDrawer}
            /> */}
            <div
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                display: 'flex',
                width: '100%',
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  fontWeight: 500,
                  fontSize: 16,
                  color: theme.text.primary,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <ZoAvatar
                  title={details?.supplierName}
                  shape="round"
                  variant={AvatarSizeVariants.LARGE}
                />
                {details?.supplierName}
                {/* {details?.isDefault && (
                  <span
                    className="cfaName-default-badge"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    Default
                  </span>
                )} */}
              </div>
              <Tooltip title="Close" arrow>
                <span className="cfaDetails-close-icon" onClick={closeDrawer}>
                  <CustomSvg
                    svg={SHARED_SVGS.CloseIconNewComp}
                    colors={{
                      fill: '#000',
                    }}
                  />
                </span>
              </Tooltip>
            </div>
          </div>
          <TabNavigator TabList={tabs} setSelectedTab={setSelectedTab} />
        </>
      )}
    </Drawer>
  );
};
