import { CommonButton, CustomRadio } from '@zonofi/seller-hub/components';
import { Pricing } from '@zonofi/zono-money-store';
import './price-list-drawer-content.scss';
import { useState } from 'react';

interface SelectPriceListDrawerContentProps {
  onSelectPriceList: (
    pricelistId: string | undefined,
    priceListName: string | undefined
  ) => void;
  priceList?: Pricing[];
  selectedPricelistId?: string | undefined;
  selectedPricelistName?: string | undefined;
  onClose?: () => void;
}

export const SelectPriceListDrawerContent: React.FC<
  SelectPriceListDrawerContentProps
> = ({
  onSelectPriceList,
  priceList,
  selectedPricelistId,
  selectedPricelistName,
  onClose,
}) => {
  const [selectedPricelist, setSelectedPricelist] = useState<{
    pricelistId: string | undefined;
    pricelistName: string | undefined;
  }>({
    pricelistId: selectedPricelistId,
    pricelistName: selectedPricelistName,
  });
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
      {selectedPricelist?.pricelistId !== undefined &&
        selectedPricelist?.pricelistName !== undefined && (
          <div className="price-list-drawer-btn-container">
            <CommonButton
              onPress={() => {
                onSelectPriceList(
                  selectedPricelist?.pricelistId,
                  selectedPricelist?.pricelistName
                );
                onClose?.();
              }}
              text="Apply"
              buttonStyle="price-list-drawer-btn"
            />
          </div>
        )}
    </div>
  );
};
