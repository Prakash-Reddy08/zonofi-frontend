import React, { useEffect, useState } from 'react';
import {
  Select,
  MenuItem,
  TextField,
  FormControl,
  ListItemAvatar,
  ListItemText,
} from '@mui/material';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import { ZoAvatar } from '@zonofi/zo-components';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';

export interface ImpersonatedCustomer {
  id: string;
  name: string;
  details?: string;
}

export const TestCustomer: ImpersonatedCustomer = {
  id: 'test-customer',
  name: 'Test Customer',
};

interface ImpersonateCustomerDropdownProps {
  selectedCustomer: ImpersonatedCustomer;
  setSelectedCustomer: (val: ImpersonatedCustomer) => void;
}

export const ImpersonateCustomerDropdown: React.FC<
  ImpersonateCustomerDropdownProps
> = ({ selectedCustomer, setSelectedCustomer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpen] = useState(false);
  const [customers, setCustomers] = useState<ImpersonatedCustomer[]>([]);
  const [fetchCustomers, customersResponse] = useLazyGetCustomerListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    fetchCustomers({
      workspaceId,
      pageNo: 1,
      pageSize: 25,
    });
  }, []);

  useEffect(() => {
    fetchCustomers({
      workspaceId,
      pageNo: 1,
      pageSize: 25,
      searchKey: searchTerm,
    });
  }, [searchTerm]);

  useEffect(() => {
    if (customersResponse.isSuccess && customersResponse.data) {
      const customers: ImpersonatedCustomer[] =
        customersResponse.data.customers.map(
          ({ id, name, companyName, phone }) => ({
            id,
            name,
            details: `${companyName} • +${phone?.slice(0, 3)} ${phone?.slice(
              3
            )}`,
          })
        );
      customers.unshift(TestCustomer);
      setCustomers(customers);
    }
  }, [customersResponse]);

  const handleChange = (e) => {
    const customer = customers.find((c) => c.id === e.target.value);
    if (customer) setSelectedCustomer({ id: customer.id, name: customer.name });
    else setSelectedCustomer(TestCustomer);
  };

  return (
    <FormControl fullWidth variant="outlined" size="small">
      <Select
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        value={selectedCustomer.id || ''}
        onChange={handleChange}
        renderValue={() => <span>{selectedCustomer.name}</span>}
        MenuProps={{
          PaperProps: {
            style: { maxHeight: 350, width: 350, marginTop: 8 }, // Add marginTop to move menu below select
          },
        }}
        IconComponent={() =>
          open ? <KeyboardArrowUp /> : <KeyboardArrowDown />
        }
        sx={{
          '& .MuiSelect-select': {
            fontSize: '12px',
            padding: '6px',
            zIndex: 99,
          },
          borderRadius: '6px',
        }}
      >
        <MenuItem disableRipple disableTouchRipple>
          <TextField
            placeholder="Search"
            fullWidth
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            sx={{ my: 1 }}
          />
        </MenuItem>
        {customersResponse.isFetching || customersResponse.isLoading ? (
          <MenuItem disabled sx={{ justifyContent: 'center', minHeight: 48 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                className="loader"
                style={{
                  width: 20,
                  height: 20,
                  border: '2px solid #ccc',
                  borderTop: '2px solid #1976d2',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  display: 'inline-block',
                }}
              />
              Loading...
            </span>
          </MenuItem>
        ) : (
          customers.map((customer) => (
            <MenuItem
              key={customer.id}
              value={customer.id}
              selected={selectedCustomer.id === customer.id}
              tabIndex={-1}
              sx={{ minHeight: 36, py: 0.5 }}
            >
              <ListItemAvatar>
                <ZoAvatar title={customer?.name} />
              </ListItemAvatar>
              <ListItemText
                primary={customer.name}
                secondary={customer?.details}
                primaryTypographyProps={{
                  fontWeight: selectedCustomer.id === customer.id ? 600 : 400,
                  fontSize: 14,
                }}
                secondaryTypographyProps={{ fontSize: 12 }}
              />
            </MenuItem>
          ))
        )}
      </Select>
    </FormControl>
  );
};

/* Add this to your global CSS or in a style tag:
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
*/
