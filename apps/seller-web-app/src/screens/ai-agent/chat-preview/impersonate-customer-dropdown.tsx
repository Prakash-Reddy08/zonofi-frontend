import React, { useEffect, useMemo, useRef, useState } from 'react';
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
import { debounce, isEmpty } from 'lodash';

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
  const searchRef = useRef<HTMLInputElement | null>(null);
  const [customers, setCustomers] = useState<ImpersonatedCustomer[]>([]);
  const [fetchCustomers, customersResponse] = useLazyGetCustomerListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const debouncedFetchCustomers = useMemo(
    () =>
      debounce((searchKey: string) => {
        fetchCustomers({
          workspaceId,
          pageNo: 1,
          pageSize: 25,
          ...(searchKey ? { searchKey } : {}),
        });
      }, 300),
    [fetchCustomers, workspaceId]
  );

  useEffect(() => {
    if (open) {
      debouncedFetchCustomers(searchTerm);
    }
  }, [searchTerm, open, debouncedFetchCustomers]);

  useEffect(() => {
    return () => {
      debouncedFetchCustomers.cancel();
    };
  }, [debouncedFetchCustomers]);

  useEffect(() => {
    if (customersResponse.isSuccess && customersResponse.data) {
      const customers: ImpersonatedCustomer[] =
        customersResponse.data.customers.map(
          ({ id, name, companyName, phone }) => ({
            id,
            name: companyName || name || '-',
            details: `${name} • +${phone?.slice(0, 3)} ${phone?.slice(3)}`,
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
        onOpen={() => {
          setOpen(true);
          setTimeout(() => {
            searchRef.current?.focus();
          }, 0);
        }}
        onClose={() => {
          setOpen(false);
          setSearchTerm('');
        }}
        value={selectedCustomer.id || ''}
        onChange={handleChange}
        renderValue={() => <span>{selectedCustomer.name}</span>}
        MenuProps={{
          PaperProps: {
            style: { maxHeight: 350, width: 350, marginTop: 8 },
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
            onKeyDown={(e) => e.stopPropagation()}
            inputRef={searchRef}
            sx={{ my: 1 }}
          />
        </MenuItem>
        {customersResponse.isFetching || customersResponse.isLoading ? (
          <MenuItem disabled sx={{ justifyContent: 'center', minHeight: 48 }}>
            <span className="preview-header-impersonate-loader primary-font-regular seller-font-size-regular">
              <span className="preview-header-impersonate-loader-spinner" />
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
                <ZoAvatar title={customer?.name || '-'} />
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
