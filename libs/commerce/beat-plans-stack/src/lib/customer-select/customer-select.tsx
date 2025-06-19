import React, { useState, useRef } from 'react';
import {
  Box,
  InputBase,
  Popover,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress,
  Avatar,
  Icon,
} from '@mui/material';
import { CustomerData } from '@zonofi/seller-rtk-store';
import './customer-select.scss';

interface CustomerSelectProps {
  customersData: {
    data: CustomerData[];
    isLoading: boolean;
    setSearchText: React.Dispatch<React.SetStateAction<string>>;
  };
  onChange: (id: string, name: string) => void;
  label?: string;
  placeholder?: string;
}

export const CustomerSelect: React.FC<CustomerSelectProps> = ({
  customersData,
  onChange,
  label = 'Select Customers',
  placeholder = 'Select',
}) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [selectedName, setSelectedName] = useState<string>('');
  const refInput = useRef<HTMLInputElement>(null);

  const open = Boolean(anchor);

  const toggleDropdown = (e: React.MouseEvent<HTMLElement>) => {
    setAnchor(open ? null : e.currentTarget);
  };

  const handleSelect = (cust: CustomerData) => {
    const name = cust.name || '';
    setSelectedName(name);
    onChange(cust.id, name);
    setAnchor(null);
  };

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((w) => w[0]?.toUpperCase())
      .slice(0, 2)
      .join('');

  return (
    <Box className="cs-container">
      {label && <div className="cs-label input_text__title">{label}</div>}

      <Box className="cs-toggle" onClick={toggleDropdown}>
        <input
          readOnly
          placeholder={placeholder}
          value={selectedName}
          className="cs-input"
          ref={refInput}
        />
        <Icon className="cs-caret">
          {open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
        </Icon>
      </Box>

      <Popover
        open={open}
        anchorEl={anchor}
        onClose={toggleDropdown}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        classes={{ paper: 'cs-popover' }}
        slotProps={{
          paper: { sx: { minWidth: 300, maxHeight: 360, p: 0 } },
        }}
      >
        <Box p={1}>
          <InputBase
            placeholder="Search customers"
            value={undefined}
            onChange={(e) => customersData.setSearchText(e.target.value)}
            className="cs-search"
          />
        </Box>
        <Divider />
        <Box className="cs-list-container">
          {customersData.isLoading ? (
            <Box p={2} textAlign="center">
              <CircularProgress size={24} />
            </Box>
          ) : (
            customersData.data.map((cust) => (
              <ListItem
                button
                key={cust.id}
                onClick={() => handleSelect(cust)}
                className="cs-list-item"
              >
                <ListItemIcon>
                  {cust.profilePic ? (
                    <Avatar src={cust.profilePic} />
                  ) : (
                    <Avatar>{getInitials(cust.name || '')}</Avatar>
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={cust.name}
                  secondary={`${cust.spaceName} • ${cust.mobile}`}
                  className="primary-font-regular"
                />
              </ListItem>
            ))
          )}
        </Box>
      </Popover>
    </Box>
  );
};

export default CustomerSelect;
