import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';

export const useGst = () => {
  const [GstNumber, setGstNumber] = useState('');
  const { theme } = useContext(ThemeContext);
  const [pageNumber, setPageNumber] = useState(0);

  const handleNext = () => {
    setPageNumber(pageNumber + 1);
  };

  useEffect(() => {}, [pageNumber]);

  return {
    pageNumber,
    GstNumber,
    setGstNumber,
    handleNext,
  };
};
