import './gst-screen.scss';
import React from 'react'
import { Input, InputAdornment } from '@mui/material';

import { useGst } from './useGst';
import { GstRegistration } from './GstRegistration/GstRegistration';
import { GstKyc } from './GstKyc/GstKyc';

export const GstScreen = () => {
  const { pageNumber, GstNumber, setGstNumber,handleNext } = useGst();
  function renderPage() {
    switch (pageNumber) {
      case 0:
        return (
          <GstRegistration GstNumber={GstNumber} setGstNumber={setGstNumber} handleNext={handleNext} />
        );

      case 1:
        return <GstKyc />

      default:
        return <div>sdfdf</div>;
    }
  }
  return <div>{renderPage()}</div>;
};
