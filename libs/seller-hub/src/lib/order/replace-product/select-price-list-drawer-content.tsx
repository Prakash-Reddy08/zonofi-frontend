import { CommonButton, CustomRadio } from '../../components';
import { Pricing } from '@zonofi/zono-money-store';
import './price-list-drawer-content.scss';
import { Dispatch, SetStateAction, useState } from 'react';

interface SelectPriceListDrawerContentProps {
  priceList?: Pricing[];
  selectedPricelist: {
    pricelistId: string | undefined;
    pricelistName: string | undefined;
  };
  setSelectedPricelist: Dispatch<
    SetStateAction<{
      pricelistId: string | undefined;
      pricelistName: string | undefined;
    }>
  >;
}

export const SelectPriceListDrawerContent: React.FC<
  SelectPriceListDrawerContentProps
> = ({ priceList, selectedPricelist, setSelectedPricelist }) => {
  return (
    <div className="price-list-drawer-content">
      {Boolean(priceList)
        ? priceList?.map((item) => (
            <div className="price-list-item">
              <CustomRadio
                checked={item?.priceListId === selectedPricelist?.pricelistId}
                onSelect={() =>
                  setSelectedPricelist({
                    pricelistId: item.priceListId,
                    pricelistName: item.name,
                  })
                }
              />
              <span className="price-list-item-name font-semibold">
                {item.name}
              </span>
            </div>
          ))
        : 'No price lists found'}
    </div>
  );
};
