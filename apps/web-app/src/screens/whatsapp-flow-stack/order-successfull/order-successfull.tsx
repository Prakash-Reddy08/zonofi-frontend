import {
    Box,
    Button,
    Tooltip,
    SwipeableDrawer,
    Typography,
    styled, Link
  } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { grey } from '@mui/material/colors';
import "./order-successfull.scss";
import { SVGS } from '@zonofi/zono-money-design-system';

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

export const OrderSuccessfull:React.FC = () =>{
    const { theme } = useContext(ThemeContext);
    return (
        <div id="order_successfull" className="screen" style={{ background: '#fff', ...theme.fontConfig.regular }}>
            <div className="icon"><img className="svg-icon" height={120} src={SVGS.OrderSuccess} /></div>
            <div className="content">
                <h4 style={{ ...theme.fontConfig.condensedSemiBold}}>Requirement send successfully!</h4>
                <p>Your request for quotation of 5 SKU's has been sent to Ramesh Kirana.</p>
            </div>
            <div className="btn_section">
                <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='backto_whatsapp' style={{ ...theme.fontConfig.condensedSemiBold}}><Link className='btn_link' href="#">Back to WhatsApp</Link></Button>
            </div>
        </div>
    )
}