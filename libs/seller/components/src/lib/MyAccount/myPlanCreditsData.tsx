import React, { useState, useEffect, useContext } from 'react';
import Button from '@mui/material/Button';
import './myPlanCreditsData.scss';
import { ThemeContext, colors } from '@zonofi/shared';
import { SVGS } from '@zonofi/seller-components';

export const MyPlanCreditsData: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <div className='myPlanAndCredits' style={{ fontFamily: theme.fontConfig.regular.fontFamily }}>
      <div className='myPlan_sec'>
        <div className='topSec'>
          <div className='left'>
            <span className='icon'><img width={20} height={20} src={SVGS.MyPlanIcon} /></span>
            <div className='content'>
              <h3 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>My Plan</h3>
              <span>Valid till 31 Mar 2025</span>
            </div>
          </div>
          <Button className='managePlan' style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }} variant="text">Manage Plan <img width={20} height={20} src={SVGS.RightArrowIcon} /></Button>
        </div>
        <div className='planName_sec'>
          <div className='left_sec'>
            <span className='planName'>Plan Name</span>
            <div className='head'><h4 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>Basic - Prepaid</h4><span className='actionIcon'>Active</span></div>
            <span className='content'>
              <span>₹20,000/quarter</span>•<span>Auto-renews in 30 Days</span>
            </span>
          </div>
          <div className='right_sec'>
            <span className='paymentMethod'>Payment Method</span>
            <span className='cardDetails'><img width={20} height={20} src={SVGS.VisaIcon} /> **** 4933</span>
          </div>
        </div>
        <div className='planIncludes_sec'>
          <span className='content'>
            Plan Includes
          </span>
          <ul>
            <li><img width={20} height={20} src={SVGS.CheckIcon} /> Billed @ ₹20 / Order received</li>
            <li><img width={20} height={20} src={SVGS.CheckIcon} /> Includes ₹1,000 WhatsApp Credits</li>
            <li><img width={20} height={20} src={SVGS.CheckIcon} /> Includes ₹2,000 Services Credits*</li>
          </ul>
        </div>
      </div>
      <div className='credit_sec'>
        <div className='topSec'>
          <div className='left'>
            <span className='icon'><img width={20} height={20} src={SVGS.WalletIcon} /></span>
            <div className='content'>
              <h3 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>Credits</h3>
              <span>Plan credits valid till 31 Mar 2025</span>
            </div>
          </div>
          <Button className='managePlan' style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }} variant="text">View Transactions <img width={20} height={20} src={SVGS.RightArrowIcon} /></Button>
        </div>
      </div>
    </div>
  )
}