import React, { useState } from 'react';

export const useIndividualProductCustomHeader = () => {
  const [productStartRecord, setProductStartRecord] = useState<number>(0);
  const [productEndRecord, setProductEndProduct] = useState<number>(0);
  const [producttotalRecords, setProductTotalRecords] = useState<number>(0);
  const [productpageNo, setProductsetPageNo] = useState<number>(0);
  const [productpageSize, setProductPageSize] = useState<number>(0);

  return {
    productStartRecord,
    productEndRecord,
    producttotalRecords,
    productpageNo,
    setProductsetPageNo,
    productpageSize,
    setProductPageSize,
  };
};
