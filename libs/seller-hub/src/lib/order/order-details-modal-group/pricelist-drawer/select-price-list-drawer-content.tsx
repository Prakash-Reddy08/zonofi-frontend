import { Dispatch, SetStateAction } from 'react';
import { CustomRadio } from '../../../components';
import { OrderPricelist, Pricing } from '@zonofi/zono-money-store';
import './price-list-drawer-content.scss';
import { TouchableOpacity } from '@zonofi/seller-hub/common';

interface SelectPriceListDrawerContentProps {
  priceList?: Pricing[];
  selectedPricelist: OrderPricelist;
  setSelectedPricelist: Dispatch<SetStateAction<OrderPricelist>>;
}

export const SelectPriceListDrawerContent: React.FC<
  SelectPriceListDrawerContentProps
> = ({ priceList, selectedPricelist, setSelectedPricelist }) => {
  return (
    <div className="price-list-drawer-content">
      {priceList && priceList?.length > 0 ? (
        priceList?.map((item) => (
          <TouchableOpacity
            className="price-list-item"
            onPress={() =>
              setSelectedPricelist({
                pricelistId: item.priceListId,
                pricelistName: item.name,
              })
            }
          >
            <CustomRadio
              checked={item?.priceListId === selectedPricelist?.pricelistId}
            />
            <span className="price-list-item-name font-semibold">
              {item.name}
            </span>
          </TouchableOpacity>
        ))
      ) : (
        <div className="no-price-list-items">
          <div className="no-price-list-items--text font-semibold">
            {'No price lists found'}
          </div>
        </div>
      )}
    </div>
  );
};
