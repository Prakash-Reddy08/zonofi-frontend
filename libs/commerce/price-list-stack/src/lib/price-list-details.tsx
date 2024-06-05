import React, { useContext, useEffect } from 'react';
import './list.scss';
import PriceProductList from './price-product-list';
import { Strings, ThemeContext, colors } from '@zonofi/shared';
import Criteria from './criteria';
import Details from './details';
import { dispatch, updateMultipleColumnsState } from '@zonofi/seller-rtk-store';

export const PriceListDetails = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <>
      <div className="from-header" style={{ height: 'unset' }}>
        <Details />
        <div className="divider" />
        <Criteria />
      </div>
      <PriceProductList />
    </>
  );
};

export default PriceListDetails;
