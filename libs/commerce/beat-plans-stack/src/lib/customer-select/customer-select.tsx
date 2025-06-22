import React, { useState, useRef, useEffect } from 'react';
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
} from '@mui/material';
import { Avatar as Avatar_, SHARED_SVGS } from '@zonofi/shared';
import {
  CustomerData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import './customer-select.scss';
import _ from 'lodash';
import { ArrowDropDown as ArrowDropDownIcon } from '@mui/icons-material';

interface CustomerSelectProps {
  onChange: (id: string, name: string, routeNames: string[]) => void;
  selectedValue: string;
  label?: string;
  placeholder?: string;
  existedIds?: string[];
}

export const CustomerSelect: React.FC<CustomerSelectProps> = ({
  onChange,
  label,
  placeholder = 'Select',
  selectedValue,
  existedIds = [],
}) => {
  const [searchText, setSearchText] = useState('');
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const getCustomerSearchList = () => {
    const payloadObj = {
      workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      ...(searchText && !_.isEmpty(searchText)
        ? { searchKey: searchText }
        : {}),
    };
    fetchCustomerSearchList(payloadObj);
  };

  useEffect(() => {
    getCustomerSearchList();
  }, [searchText]);

  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const open = Boolean(anchor);

  const toggleDropdown = (e: React.MouseEvent<HTMLElement>) => {
    setAnchor(open ? null : e.currentTarget);
  };

  const handleSelect = (cust: CustomerData) => {
    if (existedIds.includes(cust.id)) return;
    const name = cust.name || '';
    onChange(
      cust.id,
      name,
      cust?.routes?.map((x) => x?.channelName ?? '') ?? []
    );
    setAnchor(null);
  };

  return (
    <Box className="cs-container">
      {label && <div className="cs-label input_text__title">{label}</div>}

      <Box className="cs-toggle" onClick={toggleDropdown}>
        <input
          readOnly
          placeholder={placeholder}
          value={selectedValue}
          className="cs-input"
        />
        <img
          src={open ? SHARED_SVGS.ArrowDown : SHARED_SVGS.ArrowUp}
          style={{ width: '16px' }}
        />
      </Box>

      <Popover
        open={open}
        anchorEl={anchor}
        onClose={toggleDropdown}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        classes={{ paper: 'cs-popover' }}
        slotProps={{ paper: { sx: { minWidth: 300, maxHeight: 360, p: 0 } } }}
      >
        <Box p={1}>
          <InputBase
            placeholder="Search customers"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="cs-search"
          />
        </Box>
        <Divider />
        <Box className="cs-list-container">
          {customerSearchListRes.isLoading ? (
            <Box p={2} textAlign="center">
              <CircularProgress size={24} />
            </Box>
          ) : (
            customerSearchListRes.data?.customers?.map((cust) => {
              const isDisabled = existedIds.includes(cust.id);
              return (
                <ListItem
                  button
                  key={cust.id}
                  onClick={() => handleSelect(cust)}
                  disabled={isDisabled}
                  className="cs-list-item"
                  sx={{
                    cursor: isDisabled ? 'default' : 'pointer',
                    opacity: isDisabled ? 0.5 : 1,
                  }}
                >
                  <ListItemIcon>
                    {cust.profilePic ? (
                      <Avatar src={cust.profilePic} />
                    ) : (
                      <Avatar_ cfa title={cust?.name ?? 'NA'} />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={cust.name}
                    secondary={`${cust.companyName} • ${cust.mobile}`}
                    className="primary-font-regular"
                  />
                </ListItem>
              );
            })
          )}
        </Box>
      </Popover>
    </Box>
  );
};

export default CustomerSelect;
