import React from 'react';
import './list.scss';
import PriceProductList from './price-product-list';
import Criteria from './criteria';
import Details from './details';

export const PriceListDetails = () => {
  return (
    <>
      <div className="from-header" style={{ height: 'unset', overflow:'unset' }}>
        <Details />
        <div className="divider" />
        <Criteria />
      </div>
      <PriceProductList />
    </>
  );
};

export default PriceListDetails;
