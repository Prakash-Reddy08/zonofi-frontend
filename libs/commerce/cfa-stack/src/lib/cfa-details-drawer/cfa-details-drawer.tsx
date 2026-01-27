import React, { useContext } from 'react';
import { SVGS, DrawerHeader } from '@zonofi/commerce-design-system';
import {
  ThemeContext,
  TabNavigator,
  DrawerTab,
  LoadingSpinner,
} from '@zonofi/shared';
import _ from 'lodash';
import CfaCustomerList from '../cfa-customer-list/cfa-customer-list';
import { CfaDetails } from '../cfa-details/cfa-details';
import { useCfaDetailsDrawer } from './use-cfa-details-drawer';
import './cfa-details-drawer.scss';
import { Drawer } from '@mui/material';

interface CfaDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  locationId: string;
  cfaCode?: string;
}

export const CfaDetailsDrawer: React.FC<CfaDetailsDrawerProps> = ({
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
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: <CfaDetails locationId={locationId} details={details} />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Customer"
          icon={
            focus ? (
              <img src={SVGS.UserGreen} />
            ) : (
              <img src={SVGS.DefaultUser} />
            )
          }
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
          <div style={{ backgroundColor: theme.drawer.header }}>
            <DrawerHeader
              header={details?.supplierName}
              onClose={closeDrawer}
            />
          </div>
          <TabNavigator TabList={tabs} setSelectedTab={setSelectedTab} />
        </>
      )}
    </Drawer>
  );
};
