import { useLazyValidateKycGstQuery } from '@zonofi/zono-money-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';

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
  const [verifyValidGst, setVerifyValidGst] = useState(false);

  const [validateGstInApi, validateGstInApiReponse] =
    useLazyValidateKycGstQuery();

  const [error, setError] = useState('');
  const { theme } = useContext(ThemeContext);
  const [pageNumber, setPageNumber] = useState(0);

  const handleInputFiled = (text, value) => {
    setGstFormData((prevState) => ({
      ...prevState,
      [text]: value,
    }));
  };

  useEffect(() => {   
    if (validateGstInApiReponse?.isSuccess) {
      const data = validateGstInApiReponse?.data;
      setVerifyValidGst(true);
      setGstFormData((prev) => ({
        ...prev,
        name: data.firm_name,
        address: data.address.locality,
        date: data.valid_till,
        GstInNo: data.gstin_number,
      }));
    } else {
      setVerifyValidGst(false);
    }
  }, [validateGstInApiReponse]);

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
          fullName: gstFormData.name,
          email: gstFormData.email,
          phoneNumber: gstFormData.phoneNo,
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

  const handleApplication = async () => {
    await googleSheetApiIn();
    // try {
    //   const response = await validateGstInApi({
    //     gstNumber: GstNumber,
    //     sellerWorkspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
    //     skipWorkspaceCheck: true,
    //   }).unwrap();

    //   console.log('Validation Success:', response);
    //   setError('');
    // } catch (err) {
    //   console.error('Validation Error:', err);
    //   setError('Failed to validate GST');
    // }
    setPageNumber(2);
  };

  const handleNext = async () => {
    if (pageNumber === 0) {
      if (GstNumber.length > 14) {
        try {
          const response = await validateGstInApi({
            gstNumber: GstNumber,
            sellerWorkspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
            skipWorkspaceCheck: true,
          }).unwrap();

          console.log('Validation Success:', response);
          setError('');
        } catch (err) {
          console.error('Validation Error:', err);
          setError('Failed to validate GST');
        }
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
        handleApplication();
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
    verifyValidGst,
  };
};
