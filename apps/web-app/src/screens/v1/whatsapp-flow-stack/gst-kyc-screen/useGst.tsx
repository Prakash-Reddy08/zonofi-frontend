import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { err } from 'react-native-svg/lib/typescript/xml';

export const useGst = () => {
  const [GstNumber, setGstNumber] = useState('');
  const [gstFormData, setGstFormData] = useState({
    name: '',
    address: '',
    date: '',
    GstInNo: '',
    CustomerName: '',
    AadharCard: '',
    AadharNo: '',
    PanCard: '',
  });
  
  const [error, setError] = useState('');
  const { theme } = useContext(ThemeContext);
  const [pageNumber, setPageNumber] = useState(0);

  const handleInputFiled = (text, value) => {
    setGstFormData((prevState) => ({
      ...prevState,
      [text]: value,
    }));
  };

  const handleNext = () => {
    if (pageNumber === 0) {
      if (GstNumber.length > 14) {
        setPageNumber(1);
        setError('');
      } else {
        setError('Please Enter Valid GST');
      }
    } else if (pageNumber === 1) {
      if (
        gstFormData?.AadharNo?.length > 0 &&
        gstFormData?.PanCard?.length > 0
      ) {
        setPageNumber(2); // Assuming there’s a next page
        setError('');
      } else {
        setError('Please Enter Valid Aadhar/Pan Card');
      }
    }
  };

  useEffect(() => {}, [pageNumber]);

  return {
    pageNumber,
    GstNumber,
    setGstNumber,
    handleNext,
    error,
    gstFormData,
    handleInputFiled,
  };
};
