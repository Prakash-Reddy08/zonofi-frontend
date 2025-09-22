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
import { ReactComponent as Orders } from './icons/Order.svg';
import { ReactComponent as Invoice } from './icons/invoice.svg';
import { ReactComponent as Ledger } from './icons/Ledger.svg';
import { ReactComponent as Info } from './icons/Info.svg';
import { ReactComponent as Notes } from './icons/notepad.svg';

export const GrowCustomerDetailsExtraInfo: React.FC<{
  customerData: CustomerSearchResponse;
  updateCustomerDetails: (key: string, val: any) => void;
  isLoading: boolean;
  isLoadingSave: boolean;
  onSave: () => void;
  setShippingAddressSameAsPhysical?: () => void;
}> = ({
  customerData,
  updateCustomerDetails,
  isLoading,
  onSave,
  isLoadingSave,
  setShippingAddressSameAsPhysical = () => {},
}) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="grow-customer-details-container grow-customer-details-extra-info">
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange}>
          <Tab
            icon={<Info width={25} height={25} />}
            iconPosition="start"
            label="Extra Information"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
          />
          <Tab
            icon={<Orders width={25} height={25} />}
            iconPosition="start"
            label="Orders"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
          />
          <Tab
            icon={<Invoice width={25} height={25} />}
            iconPosition="start"
            label="Invoices"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
          />
          <Tab
            icon={<Ledger width={25} height={25} />}
            iconPosition="start"
            label="Ledger"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
          />
          <Tab
            icon={<Notes width={25} height={25} />}
            iconPosition="start"
            label="Internal Notes"
            className="primary-font-regular seller-font-size-medium grow-customer-details-tab"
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
          setShippingAddressSameAsPhysical={setShippingAddressSameAsPhysical}
        />
      )}
      {value === 1 && <GrowCustomerOrders />}
      {value === 2 && <GrowCustomerInvoices />}
      {value === 3 && <GrowCustomerLedgers />}
      {value === 3 && <GrowCustomerNotes />}
    </div>
  );
};
