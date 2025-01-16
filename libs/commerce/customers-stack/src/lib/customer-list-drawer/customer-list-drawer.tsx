import { Drawer, IconButton } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  ColumnConfig,
  CustomerData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';

interface CustomerListDrawerProps {
  open: boolean;
  onClose?: () => any;
  headingText: string;
  onSelect: (selectedCustomer: CustomerData) => any;
}

export const CustomerListDrawer: React.FC<CustomerListDrawerProps> = ({
  open,
  onClose,
  headingText,
  onSelect,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [searchKey, setSearchKey] = useState('');

  const [customersListAPI, customersListAPIResponse] =
    useLazyGetCustomerListQuery();

  const columnConfig: Record<any, ColumnConfig> = {
    customers: {
      name: 'Customer Name',
      field: 'avatarNameStatus',
    },
    customerId: {
      name: 'Customer ID',
    },
    city: {
      name: 'City',
    },
    state: {
      name: 'State',
    },
    action: {
      name: '',
      field: 'component',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getData = () => {
    return customersListAPIResponse?.data?.customers?.map((customer) => {
      return {
        customers: {
          companyName: customer?.companyName
            ? customer.companyName
            : customer.name || '-',
          profilePic: customer.profilePic,
          isHyperLink: false,
          textOverflowLimit: 40,
        },
        customerId: customer?.distributorCode || '-',
        city: customer?.cityName || '-',
        state: customer?.stateName || '-',
        action: (
          <div
            style={{
              cursor: 'pointer',
              color: '#32A7E8',
              fontSize: 13,
              textAlign: 'center',
            }}
            onClick={() => onSelect(customer)}
          >
            <span style={theme.fontConfig.semiBold}>Select</span>
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={12}
              style={{
                marginLeft: 6,
              }}
              color={'#32A7E8'}
            />
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    if (open) {
      setSearchKey('');
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      customersListAPI({
        workspaceId,
        pageNo: 1,
        pageSize: 20,
        ...(searchKey
          ? {
              searchKey: searchKey,
            }
          : {}),
      });
    }
  }, [searchKey, open]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '55%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          backgroundColor: theme.drawer.header,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        <span
          style={{
            color: theme.text.primary,
            fontSize: 20,
            ...theme.fontConfig.semiBold,
          }}
        >
          {headingText}
        </span>
        <div style={{ display: 'flex', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #D5DAE3',
              padding: '0 15px',
              background: '#fff',
              borderRadius: 6,
              minWidth: 280,
              gap: 5,
            }}
          >
            <img src={SVGS.SearchIconGrey} style={{ width: 20 }} />
            <input
              placeholder="Search with Customer Name or phone"
              style={{ border: 'none', width: '100%' }}
              onChange={(e) => setSearchKey(e?.target?.value)}
            />
          </div>
          <div></div>
          <IconButton aria-label="close">
            <img
              src={SHARED_SVGS.Default}
              onClick={onClose}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          </IconButton>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        {customersListAPIResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : customersListAPIResponse?.isSuccess &&
          customersListAPIResponse?.data?.customers?.length === 0 ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span style={{ ...theme.fontConfig.regular, textAlign: 'center' }}>
              No Customers Found
            </span>
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            headerPaddingLeft={32}
            rowPaddingLeft={32}
            overrideCellWidth={true}
            showFixedColumnShadow={true}
          />
        )}
      </div>
    </Drawer>
  );
};
