import { COMMS_SVGS } from '@zonofi/communication-components';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { ProductCard } from './product-card';
import { OrderDataLine } from './interface';

interface SearchInputFieldProps {
  initialValue?: string;
  onSearchHandler: (value: string) => void;
  productList: ProductVariants[];
  orderlines: OrderDataLine[];
  poFileLineId?: string;
  setIsReplace?: (val: boolean) => void;
}

export const SearchInputField: React.FC<SearchInputFieldProps> = ({
  initialValue = '',
  onSearchHandler,
  productList,
  orderlines,
  poFileLineId = '',
  setIsReplace,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [val, setVal] = useState<string>('');

  console.log(val, initialValue);

  useEffect(() => {
    if (initialValue) {
      setVal(initialValue);
      onSearchHandler(initialValue);
    }
  }, [initialValue]);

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
            <ProductCard
              product={x}
              lines={orderlines}
              poFileLineId={poFileLineId}
              setIsReplace={setIsReplace}
            />
          ))}
        </div>
      )}
    </div>
  );
};
