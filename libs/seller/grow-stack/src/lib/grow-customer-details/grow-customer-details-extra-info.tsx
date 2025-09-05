import React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { GrowCustomerOrders } from './tabs/grow-customer-orders/grow-customer-orders';
import { GrowCustomerInvoices } from './tabs/grow-customer-invoices';
import { GrowCustomerLedgers } from './tabs/grow-customer-ledgers';
import { Box } from '@mui/material';

export const GrowCustomerDetailsExtraInfo: React.FC = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="grow-customer-details-container grow-customer-details-extra-info">
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="Orders" />
          <Tab label="Invoices" />
          <Tab label="Ledgers" />
          <Tab label="Extra Information" />
        </Tabs>
      </Box>
      {value === 0 && <GrowCustomerOrders />}
      {value === 1 && <GrowCustomerInvoices />}
      {value === 2 && <GrowCustomerLedgers />}
      {value === 3 && <div></div>}
    </div>
  );
};
