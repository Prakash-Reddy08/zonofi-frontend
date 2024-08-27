import React from 'react';
import { Button } from '@mui/material';
import { SVGS } from '@zonofi/zono-money-design-system';
import { CatalogListData, LineInOrder } from '@zonofi/zono-money-store';
import './catalogue.scss';

interface CampaignCatalogueProps {
  listData: CatalogListData[];
  btnDisabled: boolean;
  onDecrement: (item: LineInOrder) => any;
  onIncrement: (item: LineInOrder) => any;
  onAddToCart: (item: CatalogListData) => any;
  campaignType: string;
}

export const CampaignCatalogue: React.FC<CampaignCatalogueProps> = ({
  listData,
  btnDisabled,
  onAddToCart,
  onDecrement,
  onIncrement,
  campaignType,
}) => {
  return listData?.map((item) => {
    return (
      <div className="campaign_item_list" key={item?.sku}>
        <div className="left">
          <p className="sku">SKU: {item?.sku}</p>
          <h4 className="title">{item?.name}</h4>
          {/* <div className="price_sec">
                    <p className="buyingprice">
                      <span>₹</span>
                      {item?.productVariantPrices?.[0]?.price / 100}
                    </p>
                    <p className="mrp">
                      {item?.productVariantAttribute?.MRP / 100}
                    </p>
                  </div> */}
        </div>
        <div className="right">
          {item?.isAddedToCart ? (
            <div className="right_btn">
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
                className={`${btnDisabled && ' addToCart_disabled '} addToCart`}
                onClick={() => onAddToCart(item)}
              >
                {campaignType === 'ORDER' ? 'Add' : 'Select'}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  });
};
