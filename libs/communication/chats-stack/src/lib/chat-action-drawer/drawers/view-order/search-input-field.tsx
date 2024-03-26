import { COMMS_SVGS } from '@zonofi/communication-components';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useState } from 'react';
import { ProductCard } from './product-card';
import { OrderDataLine } from './interface';

export const SearchInputField: React.FC<{
  initialValue?: string;
  onSearchHandler: (value: string) => void;
  productList: ProductVariants[];
  orderlines: OrderDataLine[];
}> = ({ initialValue = '', onSearchHandler, productList, orderlines }) => {
  const { theme } = React.useContext(ThemeContext);

  const [val, setVal] = useState<string>(initialValue);

  return (
    <div className="search-container">
      <div className="search_bar">
        <COMMS_SVGS.Search className="icon" />
        <input
          onChange={(e) => {
            setVal(e.target.value);
            onSearchHandler(e.target.value);
          }}
          placeholder={'Search SKU, Product Name'}
          style={theme.fontConfig.regular}
          value={val}
        />
        {val?.length !== 0 && (
          <COMMS_SVGS.CloseCross
            className="close-icon"
            onClick={() => {
              setVal('');
              onSearchHandler('');
            }}
          />
        )}
      </div>
      {productList.length !== 0 && (
        <div className="product-list">
          {productList?.map((x) => (
            <ProductCard product={x} lines={orderlines} />
          ))}
        </div>
      )}
    </div>
  );
};
