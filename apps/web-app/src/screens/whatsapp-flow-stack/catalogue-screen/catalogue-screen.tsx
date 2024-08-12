import { Button, styled } from '@mui/material';
import { grey } from '@mui/material/colors';
import { ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { OrderData, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  ProductVariant,
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/zono-money-store';
import React, { useContext, useEffect } from 'react';
import './catalogue-screen.scss';
import { useParams } from 'react-router-dom';
import { useAddItemsToOrderMutation } from '@zonofi/seller-rtk-store';
import { CampaignDetailsProductVariant } from 'libs/zono-money/store/src/lib/campaign/campaign-model';

type ProductsData = {
  searchKey: string;
  products: ProductVariant[];
  setSearchKey: (val: string) => void;
};
type Props = {
  orderData: OrderData;
  productsData: ProductsData;
  onIncrement: (id: any) => void;
  onDecrement: (id: any) => void;
  onConfirm: () => void;
  handleAddProductFromSearch: (id) => void;
  handleReplaceProductFromSearch: (id) => void;
  setSelectedOrderLineId: (id) => void;
  onChangeQuantity: (id: any, qty: any) => void;
};

const Root = styled('div')(({ theme }) => ({
  height: '100%',
  backgroundColor:
    theme.palette.mode === 'light'
      ? grey[100]
      : theme.palette.background.default,
}));
const StyledBox = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'light' ? '#fff' : grey[800],
}));
const Puller = styled('div')(({ theme }) => ({
  width: 30,
  height: 6,
  backgroundColor: theme.palette.mode === 'light' ? grey[300] : grey[900],
  borderRadius: 3,
  position: 'absolute',
  top: 8,
  left: 'calc(50% - 15px)',
}));

export const CatalogueScreen: React.FC = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  const params = useParams();
  const { campaignId } = params;
  const inviteData = useAppSelector(getCustomerInvite);
  const workspaceId = inviteData?.seller?.workspaceId;
  const customerId = inviteData?.inviteId;
  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [addToCartAPI, addToCartAPIResponse] =
    useAddItemToActiveOrderMutation();

  const onAddToCart = (item: CampaignDetailsProductVariant) => {
    addToCartAPI({
      sellerWorkspaceId: workspaceId,
      customerId,
      lines: [
        {
          productVariantId: item?.productVariantAttribute?.productVariantId,
          quantity: item?.productVariantAttribute?.minOrderQty,
        },
      ],
    });
  };

  useEffect(() => {
    if (campaignId) {
      getCampaignDetails({
        workspaceId,
        campaignId,
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [campaignId]);

  useEffect(() => {
    if (getCampaignDetailsResponse?.isSuccess) {
      console.log(
        'getCampaignDetailsResponse: ',
        getCampaignDetailsResponse?.data
      );
    }
  }, [getCampaignDetailsResponse]);

  return (
    <div
      className="catalogue_screen"
      style={{ background: '#F1F2F4', ...theme.fontConfig.regular }}
    >
      {/* header section start  */}
      <div id="header_section">
        <div className="left_sec">
          <div>
            <div
              className="leftname"
              style={{ ...theme.fontConfig.condensedSemiBold }}
            >
              RK
            </div>
          </div>
          <div
            className="head_name"
            style={{ ...theme.fontConfig.condensedSemiBold }}
          >
            {/* {buyer?.name} */}
            <h3>{inviteData?.buyer?.name}</h3>
            <span className="catalogue">
              {`Book order for ${getCampaignDetailsResponse?.data?.data?.name} products`}
            </span>
          </div>
        </div>
        <div className="right_sec"></div>
      </div>
      {/* header section end  */}
      {/* main section start  */}
      <div className="main-section">
        {getCampaignDetailsResponse?.isFetching ? (
          <LoadingSpinner />
        ) : (
          getCampaignDetailsResponse?.data?.data?.productVariants?.map(
            (item) => (
              <div className="item_list" key={item?.sku}>
                <div className="left">
                  <p className="sku">SKU : {item?.sku}</p>
                  <h4 className="title">{item?.translations?.[0]?.name}</h4>
                  <div className="price_sec">
                    <p className="buyingprice">
                      <span>₹</span>
                      {item?.productVariantPrices?.[0]?.price / 100}
                    </p>
                    <p className="mrp">
                      {item?.productVariantAttribute?.MRP / 100}
                    </p>
                  </div>
                </div>
                <div className="right">
                  <div className="qty_btn">
                    <Button
                      disableRipple
                      disableFocusRipple
                      disableElevation
                      sx={{ all: 'unset' }}
                      className="addToCart"
                      onClick={() => onAddToCart(item)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                  {/* <div className="total_price">
                      <span>₹</span>
                      {item?.price}
                    </div> */}
                </div>
              </div>
            )
          )
        )}
      </div>
      {/* main section end  */}
      {/* footer section start */}
      <div className="catalogue_footer_sec">
        <div className="catalogue_footer_sec_list">
          <div className="left">
            <h5>2 Items - 70 Qty - ₹28343</h5>
            <p>Savings from scheme ₹1200</p>
          </div>
          <div className="right">
            <Button
              disableRipple
              disableFocusRipple
              disableElevation
              sx={{ all: 'unset' }}
              className="ViewCart"
            >
              View Cart{' '}
            </Button>
          </div>
        </div>
      </div>
      {/* footer section end */}
    </div>
  );
};
