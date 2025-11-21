import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  ClickAwayListener,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Popper,
  TextField,
} from '@mui/material';
import { ZoAvatar } from '@zonofi/zo-components';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import { debounce } from 'lodash';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';
import './impersonate-dropdown.scss';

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
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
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
      const newCustomers: ImpersonatedCustomer[] =
        customersResponse.data.customers
          ?.filter((customer) => customer?.isActive === 1)
          .map(({ id, name, companyName, phone }) => ({
            id,
            name: companyName || name || '-',
            details: `${name} • +${phone}`,
          })) || [];
      newCustomers.unshift(TestCustomer);
      setCustomers(newCustomers);

      // Ensure input remains focused
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  }, [customersResponse]);

  const handleSelect = (customer: ImpersonatedCustomer) => {
    setSelectedCustomer(customer);
    setOpen(false);
    setSearchTerm('');
  };

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box sx={{ position: 'relative', width: '100%' }}>
        <Box
          ref={anchorRef}
          onClick={() => {
            setOpen((prev) => !prev);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 0);
          }}
          className="impersonate-dropdown-anchor"
        >
          {selectedCustomer.name}
          <KeyboardArrowDown />
        </Box>

        <Popper
          open={open}
          anchorEl={anchorRef.current}
          placement="bottom-start"
          modifiers={[{ name: 'offset', options: { offset: [0, 8] } }]}
          style={{ zIndex: 1300 }}
        >
          <Paper className="customer-popper">
            <Box
              p={1}
              sx={{
                position: 'sticky',
                top: 0,
                backgroundColor: '#ffffff',
                zIndex: 9,
              }}
            >
              <div className="primary-font-regular seller-font-size-regular select-customer-title">
                Select Customer
              </div>
              <TextField
                placeholder="Search"
                size="small"
                fullWidth
                inputRef={inputRef}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                className="customer-search"
              />
            </Box>

            <List dense>
              {customersResponse.isFetching ? (
                <ListItem>
                  <span>Loading...</span>
                </ListItem>
              ) : (
                customers.map((customer) => (
                  <ListItem
                    component="button"
                    key={customer.id}
                    onClick={() => handleSelect(customer)}
                    className={`${
                      selectedCustomer.id === customer.id
                        ? 'selected-customer primary-font-semibold'
                        : 'primary-font-regular'
                    } seller-font-size-regular`}
                  >
                    <ListItemAvatar>
                      <ZoAvatar title={customer.name} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={customer.name}
                      secondary={customer.details}
                      primaryTypographyProps={{
                        fontWeight:
                          selectedCustomer.id === customer.id ? 600 : 400,
                        fontSize: 14,
                      }}
                      secondaryTypographyProps={{ fontSize: 12 }}
                    />
                  </ListItem>
                ))
              )}
            </List>
          </Paper>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
};
