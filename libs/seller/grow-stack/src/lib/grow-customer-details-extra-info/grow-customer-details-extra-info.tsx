import React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Box } from '@mui/material';
import { GrowCustomerOrders } from './tabs/grow-customer-orders-tab/grow-customer-orders';
import { GrowCustomerInvoices } from './tabs/grow-customer-invoices-tab/grow-customer-invoices';
import { GrowCustomerLedgers } from './tabs/grow-customer-ledgers-tab/grow-customer-ledgers-tab';
import { GrowCustomerInfoTab } from './tabs/grow-customer-info-tab/grow-customer-info-tab';
import { GrowCustomerNotes } from './tabs/grow-customer-notes-tab/grow-customer-notes-tab';
import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';
import Orders from './icons/Order.svg?component';
import Invoice from './icons/invoice.svg?component';
import Ledger from './icons/Ledger.svg?component';
import Info from './icons/Info.svg?component';
import Notes from './icons/notepad.svg?component';
import { CustomerContact } from '@zonofi/seller-design-system';
import { GrowCustomerContacts } from './tabs/grow-customer-contacts/grow-customer-contacts';

export const GrowCustomerDetailsExtraInfo: React.FC<{
  customerData: CustomerSearchResponse;
  updateCustomerDetails: (key: string, val: any) => void;
  isLoading: boolean;
  isLoadingSave: boolean;
  onSave: (val?: boolean) => void;
}> = ({
  customerData,
  updateCustomerDetails,
  isLoading,
  onSave,
  isLoadingSave,
}) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="grow-customer-details-container grow-customer-details-extra-info">
      <Box sx={{ borderBottom: 1, borderColor: '#D9D9D9' }}>
        <Tabs
          value={value}
          onChange={handleChange}
          sx={{
            borderBottom: 0,
            padding: 0,
            '& .MuiTab-root': {
              // fontWeight: 400,
              '&:hover': {
                backgroundColor: '#ebf6fd',
              },
            },
            '& .MuiTab-root.Mui-selected': {
              color: '#32a7e8',
              fontWeight: 600,
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#32a7e8',
              height: '3px',
            },
          }}
        >
          <Tab
            icon={<Info width={20} height={20} />}
            iconPosition="start"
            label="Extra Information"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
            sx={{ minHeight: '48px !important' }}
          />
          <Tab
            icon={<Info width={20} height={20} />}
            iconPosition="start"
            label="Contact"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
            sx={{ minHeight: '48px !important' }}
          />
          <Tab
            icon={<Orders width={20} height={20} />}
            iconPosition="start"
            label="Orders"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
            sx={{ minHeight: '48px !important' }}
          />
          <Tab
            icon={<Invoice width={20} height={20} />}
            iconPosition="start"
            label="Invoices"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
            sx={{ minHeight: '48px !important' }}
          />
          <Tab
            icon={<Ledger width={20} height={20} />}
            iconPosition="start"
            label="Ledger"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
            sx={{ minHeight: '48px !important' }}
          />
          <Tab
            icon={<Notes width={20} height={20} />}
            iconPosition="start"
            label="Internal Notes"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
            sx={{ minHeight: '48px !important' }}
          />
        </Tabs>
      </Box>
      {value === 0 && (
        <GrowCustomerInfoTab
          customerData={customerData}
          updateCustomerDetails={updateCustomerDetails}
          isLoading={isLoading}
          onSave={onSave}
          isLoadingSave={isLoadingSave}
        />
      )}
      {value === 1 && <GrowCustomerContacts />}
      {value === 2 && <GrowCustomerOrders />}
      {value === 3 && <GrowCustomerInvoices />}
      {value === 4 && <GrowCustomerLedgers />}
      {value === 5 && <GrowCustomerNotes />}
    </div>
  );
};
