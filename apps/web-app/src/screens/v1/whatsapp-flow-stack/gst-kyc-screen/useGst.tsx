import { useLazyValidateGstInQuery } from '@zonofi/seller-rtk-store';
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
    phoneNo: '',
    email: '',
  });
  const [noGst, setGst] = useState(false);

  const [validateGstInApi, validateGstInApiReponse] =
  useLazyValidateGstInQuery();

  const [error, setError] = useState('');
  const { theme } = useContext(ThemeContext);
  const [pageNumber, setPageNumber] = useState(0);

  const handleInputFiled = (text, value) => {
    setGstFormData((prevState) => ({
      ...prevState,
      [text]: value,
    }));
  };

  const googleSheetApiIn = async () => {
    console.log('googlesheetApi1');
    const data = new FormData();
    data.append('fullName', gstFormData.name);
    data.append('email', gstFormData.email);
    data.append('phoneNumber', gstFormData.phoneNo);
    const Sheet_Url =
      'https://script.google.com/macros/s/AKfycbxr-C5TGgjDvEJfvrAlQbDLc0f3l0v565JuHo3IZdoIqAv9WRxxtQqtW-APXoN4D4DBng/exec';
    try {
      fetch(Sheet_Url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          fullName: 'John Doe',
          email: 'johndoe@example.com',
          phoneNumber: '30',
        }),
      })
        .then((response) => response.json())
        .then((data) => console.log(data));

      console.log('googlesheetApi2');
    } catch (error) {
      console.log(error);
      console.log('googlesheetApi3');
    }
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
        setPageNumber(2);
        googleSheetApiIn();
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
    noGst,
    setGst,
    setPageNumber,
  };
};
