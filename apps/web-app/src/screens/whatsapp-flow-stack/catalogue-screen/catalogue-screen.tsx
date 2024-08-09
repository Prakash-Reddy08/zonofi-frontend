import { Global } from '@emotion/react';
import {
    Box,
    Button,
    Tooltip,
    SwipeableDrawer,
    Typography,
    styled,
  } from '@mui/material';
import { grey } from '@mui/material/colors';
import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/zono-money-design-system';
import { OrderData, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  Product,
  ProductListResponse,
  ProductVariant,
  getCustomerInvite,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import "./catalogue-screen.scss";

type ProductsData = {
    searchKey: string;
    products: ProductVariant[];
    setSearchKey: (val: string) => void;
  };
  type Props = {
    orderData: OrderData;
    productsData: ProductsData;
    onIncrement: (id: any) => void;
    onDecrement: (id: any) => void;
    onConfirm: () => void;
    handleAddProductFromSearch: (id) => void;
    handleReplaceProductFromSearch: (id) => void;
    setSelectedOrderLineId: (id) => void;
    onChangeQuantity: (id: any, qty: any) => void;
  };

const Root = styled('div')(({ theme }) => ({
    height: '100%',
    backgroundColor:
      theme.palette.mode === 'light'
        ? grey[100]
        : theme.palette.background.default,
  }));
  const StyledBox = styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'light' ? '#fff' : grey[800],
  }));
  const Puller = styled('div')(({ theme }) => ({
    width: 30,
    height: 6,
    backgroundColor: theme.palette.mode === 'light' ? grey[300] : grey[900],
    borderRadius: 3,
    position: 'absolute',
    top: 8,
    left: 'calc(50% - 15px)',
  }));



export const CatalogueScreen:React.FC = (props: Props) =>{
    const { theme } = useContext(ThemeContext);
    const inviteDetails = useAppSelector(getCustomerInvite);
    const { buyer, seller } = inviteDetails;

    return (
        <div className="screen" style={{ background: '#F1F2F4', ...theme.fontConfig.regular }}>
            <div id="header_section">
          <div className='left_sec' style={{ display: 'flex' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img height={18} src={SVGS.UserProfileIcon} />
            </div>
            <div
              style={{
                paddingLeft: '10px',
                fontSize: '16px',
                lineHeight: '20px',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              Hello, {buyer?.name}
            </div>
          </div>
          <div className='right_sec'>
            <div><img height={32} src={SVGS.SearchIcon} /></div>
            <div><img height={32} src={SVGS.CartIconOrder} /></div>
          </div>
        </div>

        </div>
    )
}