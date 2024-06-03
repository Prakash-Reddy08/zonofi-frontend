import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import {
  PriceListFrom,
  PriceListUploadHeader,
  BottomView,
  PriceProductList,
} from '@zonofi/commerce-price-list-stack';

import '../price-list.scss';

export const PriceListUpload = () => {
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const [page, setPage] = useState(1);

  // Sweith condition for the which page is to be shown
  const getPage = () => {
    switch (page) {
      case 1:
        return <PriceListFrom />;
      case 2:
        return <PriceProductList />;
      default:
        return;
    }
  };

  return (
    <div className="price-list-upload">
      <PriceListUploadHeader
        page={page}
        onClickBack={() => setPage((prev) => prev - 1)}
      />
      {getPage()}
      <BottomView page = {page} onContinue={() => page < 2 && setPage((prev) => prev + 1)} />
    </div>
  );
};
