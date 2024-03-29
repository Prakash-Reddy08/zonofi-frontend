import { POLine } from '@zonofi/zono-money-store';
import React from 'react';
import { ProductCard } from './product-card';
import { SearchBar } from '../common';

/* eslint-disable-next-line */
export interface OrderProductsListProps {
  poLines: POLine[];
  showPrice: boolean;
}

export const OrderProductsList: React.FC<OrderProductsListProps> = ({
  poLines,
  showPrice,
}) => {
  const [searchKey, setSearchKey] = React.useState('');

  const filteredOrderLines = React.useMemo(
    () =>
      poLines?.filter(
        (line) =>
          line?.productVariant?.translations?.[0]?.name
            ?.toLocaleLowerCase()
            ?.includes(searchKey.toLocaleLowerCase()) ||
          line?.productVariant?.sku
            ?.toLocaleLowerCase()
            ?.includes(searchKey.toLocaleLowerCase())
      ),
    [searchKey, poLines]
  );

  return (
    <main className="product-details-container">
      <section className="search-section">
        <SearchBar
          setSearchKey={setSearchKey}
          placeholder="Search SKU, product name"
        />
      </section>
      <section className="product-card-container">
        {filteredOrderLines?.map((orderline, index) => (
          <ProductCard
            key={index}
            orderline={orderline}
            showPrice={showPrice}
          />
        ))}
      </section>
    </main>
  );
};
