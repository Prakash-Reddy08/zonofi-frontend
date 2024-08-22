import { Button } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/zono-money-design-system';
import {
  CatalogListData,
  CategoryFilterItem,
  LineInOrder,
} from '@zonofi/zono-money-store';
import React, { useContext } from 'react';

interface ProductCatalogueProps {
  listData: CatalogListData[];
  categories: CategoryFilterItem[];
  btnDisabled: boolean;
  onDecrement: (item: LineInOrder) => any;
  onIncrement: (item: LineInOrder) => any;
  onAddToCart: (item: CatalogListData) => any;
  onClickCategory: (item: CategoryFilterItem) => any;
  selectedCategories: CategoryFilterItem[];
}

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({
  listData,
  categories,
  btnDisabled,
  onAddToCart,
  onDecrement,
  onIncrement,
  onClickCategory,
  selectedCategories,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      {categories && (
        <div className="product_categories" style={theme.fontConfig.semiBold}>
          {categories?.map((item, index) => {
            const isSelected =
              selectedCategories?.filter(
                (i) => i?.categoryId === item?.categoryId
              )?.length !== 0;
            return (
              <span
                className={`product_category ${
                  isSelected && `product_category_selected`
                }`}
                onClick={() => onClickCategory(item)}
                key={index}
              >
                {item?.categoryName}
              </span>
            );
          })}
        </div>
      )}
      {listData?.map((item, index) => {
        return (
          <div
            className="product_item_list"
            key={index}
            style={theme.fontConfig.semiBold}
          >
            <span className="product_item_sku">SKU: {item?.sku}</span>
            <span className="product_item_name">{item?.name}</span>
            <div className="product_item_info_section">
              <div>
                <span className="product_item_info">PTR: </span>
                <span>{getFormattedAmount((item?.ptr ?? 0) / 100) ?? 0}</span>
              </div>
              <div>
                <span className="product_item_info">Margin: </span>
                <span>
                  {getFormattedAmount((item?.margin ?? 0) / 100) ?? 0}
                </span>
              </div>
              <div>
                <span className="product_item_info">MOQ: </span>
                <span>{item?.minOrderQty ?? 0}</span>
              </div>
            </div>
            <div className="product_item_divider" />
            <div className="product_item_add_section">
              <div>
                <div>
                  <span className="product_item_info">PTS: </span>
                  <span className="product_item_pts">
                    {getFormattedAmount((item?.pts ?? 0) / 100) ?? 0}
                  </span>
                </div>
              </div>
              <div className="product_add_to_cart">
                {item?.isAddedToCart ? (
                  <Button
                    disableRipple
                    disableFocusRipple
                    disableElevation
                    sx={{ all: 'unset' }}
                    className={`${btnDisabled && ' qtn_btn_disabled '} qtn_btn`}
                  >
                    <img
                      src={SVGS.MinusIconWhite}
                      onClick={() => onDecrement(item?.lineInOrder)}
                    />
                    {item?.addedQty}
                    <img
                      src={SVGS.PlusIconWhite}
                      onClick={() => onIncrement(item?.lineInOrder)}
                    />
                  </Button>
                ) : (
                  <Button
                    disableRipple
                    disableFocusRipple
                    disableElevation
                    sx={{ all: 'unset' }}
                    className={`${
                      btnDisabled && ' addToCart_disabled '
                    } addToCart`}
                    onClick={() => onAddToCart(item)}
                  >
                    Add
                  </Button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};
