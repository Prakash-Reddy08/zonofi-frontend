import React, { useContext } from 'react';
import { Button } from '@mui/material';
import { SVGS } from '@zonofi/zono-money-design-system';
import { CatalogListData, LineInOrder } from '@zonofi/zono-money-store';
import './catalogue.scss';
import { ThemeContext } from '@zonofi/shared';

interface ProductCatalogueWithoutPriceProps {
  listData: CatalogListData[];
  btnDisabled: boolean;
  onDecrement: (item: LineInOrder) => any;
  onIncrement: (item: LineInOrder) => any;
  onAddToCart: (item: CatalogListData) => any;
  onDelete: (item: LineInOrder) => any;
  buttonText: string;
  showImage: boolean;
}

export const ProductCatalogueWithoutPrice: React.FC<
  ProductCatalogueWithoutPriceProps
> = ({
  listData,
  btnDisabled,
  onAddToCart,
  onDecrement,
  onIncrement,
  onDelete,
  buttonText,
  showImage,
}) => {
  const { theme } = useContext(ThemeContext);
  console.log('listData: ', listData);

  return listData?.map((item) => {
    return (
      <div className="catalog_item_list" key={item?.sku}>
        {showImage && (
          <img
            src={item?.productImage ? item?.productImage : SVGS.DefaultProduct}
            className="product_catalogue_item_default_img"
            alt=""
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = SVGS.DefaultProduct;
            }}
          />
        )}
        <div className="product_catalog_without_price_item_list">
          <div className="left">
            <p className="sku">SKU: {item?.sku}</p>
            <h4 className="title">{item?.name}</h4>
          </div>
          <div className="right">
            {item?.isAddedToCart ? (
              <div className="right_btn">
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
              <div className="right_btn">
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
                  {buttonText}
                </Button>
              </div>
            )}
          </div>
        </div>
        {item?.moqError && (
          <span style={theme.fontConfig.regular} className="catalog_moq_error">
            Qty cannot be less than MOQ
          </span>
        )}
      </div>
    );
  });
};
