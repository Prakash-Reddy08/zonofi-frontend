import { Drawer, IconButton } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { isNull } from 'lodash';
import React, { useContext, useEffect, useState } from 'react';

interface PriceListAssignedCustomerListProps {
  open: boolean;
  onClose?: () => any;
  headingText: string;
  customerList: {
    customerId: string;
    customerName: string;
  }[];
}

export const PriceListAssignedCustomerList: React.FC<
  PriceListAssignedCustomerListProps
> = ({ open, onClose, headingText, customerList }) => {
  const { theme } = useContext(ThemeContext);
  const [searchKey, setSearchKey] = useState('');
  const [filteredList, setFilteredList] = useState<
    {
      customerId: string;
      customerName: string;
    }[]
  >([]);

  useEffect(() => {
    setFilteredList([...customerList]);
  }, [customerList]);

  useEffect(() => {
    if (searchKey?.length !== 0) {
      setFilteredList(() => {
        return customerList?.filter((i) => {
          return i?.customerName
            ?.toLowerCase()
            ?.includes(searchKey?.toLowerCase());
        });
      });
    } else {
      setFilteredList([...customerList]);
    }
  }, [searchKey]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: '16px 20px',
          backgroundColor: theme.drawer.header,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 10,
            alignItems: 'baseline',
          }}
        >
          <span
            style={{
              fontSize: 20,
            }}
            className="primary-font-semibold"
          >
            {headingText}
          </span>
          <span
            style={{
              fontSize: 13,
            }}
            className="primary-font-semibold"
          >
            (Total: {customerList?.length})
          </span>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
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
          margin: 15,
        }}
      >
        <input
          style={{
            flex: '1',
            border: '1px solid #c0bdbd',
            borderRadius: 3,
            fontSize: 14,
            padding: 8,
          }}
          value={searchKey}
          onChange={(e) => {
            setSearchKey(e?.target?.value);
          }}
          placeholder="Search Customer by Name"
        />
      </div>
      <div
        className=""
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          padding: '8px 22px',
          flex: 1,
          overflow: 'auto',
        }}
      >
        {filteredList?.filter((i) => !isNull(i?.customerName))?.length === 0 ? (
          <span className="primary-font-regular">No Customers Found</span>
        ) : (
          filteredList?.map((i) => {
            if (!i?.customerName) {
              return null;
            }
            return (
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                }}
              >
                <ZoAvatar
                  title={i?.customerName}
                  shape="round"
                  variant={AvatarSizeVariants.LARGE}
                />
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                  }}
                >
                  <span className="primary-font-regular">
                    {i?.customerName}
                  </span>
                  <span
                    className="primary-font"
                    style={{ color: '#8c8c8c', fontSize: 12 }}
                  >
                    {i?.customerId}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Drawer>
  );
};
