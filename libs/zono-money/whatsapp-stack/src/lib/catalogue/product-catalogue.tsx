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
  btnDisabled: boolean;
  onDecrement: (item: LineInOrder) => any;
  onIncrement: (item: LineInOrder) => any;
  onAddToCart: (item: CatalogListData) => any;
  onDelete: (item: LineInOrder) => any;
  buttonText: string;
  moqError: {
    show: boolean;
    productVariantId: number;
  };
}

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({
  listData,
  btnDisabled,
  onAddToCart,
  onDecrement,
  onIncrement,
  onDelete,
  buttonText,
  moqError,
}) => {
  const { theme } = useContext(ThemeContext);

  return listData?.map((item, index) => {
    return (
      <div
        className="product_item_list"
        key={index}
        style={theme.fontConfig.semiBold}
      >
        <span className="product_item_sku">SKU: {item?.sku}</span>
        <span className="product_item_name">{item?.name}</span>
        {/* <div className="product_item_info_section">
          <div>
            <span className="product_item_info">PTR: </span>
            <span className="product_item_ptr">
              {getFormattedAmount((item?.ptr ?? 0) / 100) ?? 0}
            </span>
          </div>
          <div>
            <span className="product_item_info">Margin: </span>
            <span className="product_item_margin">
              {getFormattedAmount((item?.margin ?? 0) / 100) ?? 0}
            </span>
          </div>
          <div>
            <span className="product_item_info">MOQ: </span>
            <span className="product_item_moq">{item?.minOrderQty ?? 0}</span>
          </div>
        </div> */}
        {/* <div className="product_item_divider" /> */}
        <div className="product_item_add_section">
          <div>
            <span className="product_item_info">Price: </span>
            <span className="product_item_pts">
              {getFormattedAmount((item?.pts ?? 0) / 100) ?? 0}
            </span>
          </div>
          <div className="product_add_to_cart">
            {item?.isAddedToCart ? (
              <div className="product_add_to_cart_qty_btn">
                <img
                  src={SVGS.DeleteIcon}
                  onClick={() => onDelete(item?.lineInOrder)}
                />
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
              </div>
            ) : (
              <Button
                disableRipple
                disableFocusRipple
                disableElevation
                sx={{ all: 'unset' }}
                className={`${btnDisabled && ' addToCart_disabled '} addToCart`}
                onClick={() => onAddToCart(item)}
              >
                {buttonText}
              </Button>
            )}
          </div>
        </div>
        {moqError?.show &&
          moqError?.productVariantId === item?.productVariantId && (
            <span
              style={theme.fontConfig.regular}
              className="catalog_moq_error"
            >
              Qty cannot be less than MOQ
            </span>
          )}
      </div>
    );
  });
};
