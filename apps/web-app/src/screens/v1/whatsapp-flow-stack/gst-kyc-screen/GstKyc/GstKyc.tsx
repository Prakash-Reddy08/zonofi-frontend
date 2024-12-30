import React from 'react';
import './GstKyc.scss'
import { theme } from '@zonofi/common';


export const GstKyc = () => {
  return (
    <div style={{ ...theme.fontConfig.regular }}>
      <div className="kyc-container">
        <div className="gst-kyc-title">
          <span>Complete KYC</span>
        </div>
      </div>
    </div>
  );
};
