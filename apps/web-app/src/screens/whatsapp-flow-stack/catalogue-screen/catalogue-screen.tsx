import { Button, styled } from '@mui/material';
import { grey } from '@mui/material/colors';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import {
  OrderData,
  WEBROUTES,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import {
  OrderLine,
  ProductVariant,
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useEditOrderMutation,
  useGetOrderDetailsMutation,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/zono-money-store';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import './catalogue-screen.scss';
import { useNavigate, useParams } from 'react-router-dom';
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
  const navigate = useNavigate();
  const params = useParams();
  const { campaignId } = params;
  const inviteData = useAppSelector(getCustomerInvite);
  const workspaceId = inviteData?.seller?.workspaceId;
  const customerId = inviteData?.inviteId;
  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [addToCartAPI, addToCartAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [orderDetailsAPI, orderDetailsAPIResponse] =
    useGetOrderDetailsMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();

  interface ListData extends CampaignDetailsProductVariant {
    isAddedToCart: boolean;
    addedQty: number;
    lineInOrder: OrderLine;
  }

  const [listData, setListData] = useState<ListData[]>([]);

  const onIncrement = (
    item: CampaignDetailsProductVariant,
    lineInOrder: OrderLine
  ) => {
    editOrder({
      workspaceId,
      customerId,
      body: {
        customerId,
        lines: [
          {
            quantity: (lineInOrder?.quantity + 1).toString(),
            productVariantId: lineInOrder?.productVariant?.id,
            operator: 'add',
          },
        ],
        orderId: lineInOrder?.orderId?.toString(),
      },
    });
  };

  const onDecrement = (
    item: CampaignDetailsProductVariant,
    lineInOrder: OrderLine
  ) => {
    editOrder({
      workspaceId,
      customerId,
      body: {
        customerId,
        lines: [
          {
            quantity: (lineInOrder?.quantity - 1).toString(),
            productVariantId: lineInOrder?.productVariant?.id,
            operator: 'minus',
          },
        ],
        orderId: lineInOrder?.orderId?.toString(),
      },
    });
  };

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

  const btnDisabled = useMemo(() => {
    return (
      addToCartAPIResponse?.isLoading ||
      orderDetailsAPIResponse?.isLoading ||
      editOrderResponse?.isLoading
    );
  }, [addToCartAPIResponse, orderDetailsAPIResponse, editOrderResponse]);

  useEffect(() => {
    if (campaignId) {
      getCampaignDetails({
        workspaceId,
        campaignId,
        params: {
          customerId,
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [campaignId]);

  useEffect(() => {
    if (addToCartAPIResponse?.isSuccess || editOrderResponse?.isSuccess) {
      const orderId =
        addToCartAPIResponse?.data?.orders?.[0]?.id ||
        editOrderResponse?.data?.order?.id;
      if (orderId) {
        orderDetailsAPI({
          workspaceId,
          orderId,
          body: {
            customerId,
            includeInvoice: false,
            includeTax: false,
            includeCustomer: false,
            includePromotions: false,
            includePromotionData: false,
          },
        });
      }
    }
  }, [addToCartAPIResponse, editOrderResponse]);

  useEffect(() => {
    if (getCampaignDetailsResponse?.isSuccess) {
      setListData(
        getCampaignDetailsResponse?.data?.data?.productVariants?.map((item) => {
          return {
            ...item,
            isAddedToCart: false,
            addedQty: null,
            lineInOrder: undefined,
          };
        })
      );
    }
  }, [getCampaignDetailsResponse]);

  useEffect(() => {
    if (orderDetailsAPIResponse?.isSuccess) {
      setListData(
        getCampaignDetailsResponse?.data?.data?.productVariants?.map((item) => {
          let isAddedToCart = false;
          let addedQty = 0;
          let lineInOrder: OrderLine = null;
          if (
            orderDetailsAPIResponse?.isSuccess &&
            orderDetailsAPIResponse?.data?.lines?.length !== 0
          ) {
            isAddedToCart =
              orderDetailsAPIResponse?.data?.lines?.filter(
                (line) =>
                  item?.productVariantAttribute?.productVariantId ===
                  line?.productVariant?.id
              )?.length !== 0;
            if (isAddedToCart) {
              let selectedOrder = orderDetailsAPIResponse?.data?.lines?.filter(
                (line) =>
                  item?.productVariantAttribute?.productVariantId ===
                  line?.productVariant?.id
              )?.[0];
              addedQty = selectedOrder?.quantity;
              lineInOrder = selectedOrder;
            }
          }
          return {
            ...item,
            isAddedToCart: isAddedToCart,
            addedQty: addedQty,
            lineInOrder: lineInOrder,
          };
        })
      );
    }
  }, [orderDetailsAPIResponse, getCampaignDetailsResponse]);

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
          <div className="head_name">
            {/* {buyer?.name} */}
            <h3 style={{ ...theme.fontConfig.condensedSemiBold }}>
              {inviteData?.buyer?.name}
            </h3>
            <span className="catalogue">
              {getCampaignDetailsResponse?.data?.data?.type === 'ORDER'
                ? 'Book order for'
                : 'Get Quote for'}
              <span style={{ ...theme.fontConfig.condensedSemiBold }}>
                {` ${getCampaignDetailsResponse?.data?.data?.name || ''} `}
              </span>
              products
            </span>
          </div>
        </div>
        <div className="right_sec">
          <img src={SVGS.ZotokLogoGreen} />
        </div>
      </div>
      {/* header section end  */}
      {/* main section start  */}
      <div className="main-section">
        {getCampaignDetailsResponse?.isFetching ? (
          <LoadingSpinner />
        ) : (
          listData?.map((item, index) => {
            return (
              <div className="item_list" key={item?.sku}>
                <div className="left">
                  <p className="sku">SKU: {item?.sku}</p>
                  <h4 className="title">{item?.translations?.[0]?.name}</h4>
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
                        className={`${
                          btnDisabled && ' qtn_btn_disabled '
                        } qtn_btn`}
                      >
                        <img
                          src={SVGS.MinusIconWhite}
                          onClick={() => onDecrement(item, item?.lineInOrder)}
                        />
                        {item?.addedQty}
                        <img
                          src={SVGS.PlusIconWhite}
                          onClick={() => onIncrement(item, item?.lineInOrder)}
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
                        {getCampaignDetailsResponse?.data?.data?.type ===
                        'ORDER'
                          ? 'Add'
                          : 'Select'}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
      {/* main section end  */}
      {/* footer section start */}
      {orderDetailsAPIResponse?.isSuccess &&
        orderDetailsAPIResponse?.data?.lines?.length !== 0 && (
          <div className="catalogue_footer_sec">
            <div className="catalogue_footer_sec_list">
              <div className="left">
                <h5>{`${orderDetailsAPIResponse?.data?.skucount} Items - ${orderDetailsAPIResponse?.data?.totalQuantity} Qty`}</h5>
              </div>
              <div
                className="right"
                onClick={() =>
                  navigate(
                    `${
                      WEBROUTES.ORDER
                    }/${orderDetailsAPIResponse?.data?.id?.toString()}?from=campaign`
                  )
                }
              >
                <span>View Summary</span>
                <img src={SVGS.LeftArrowWhite} className="right_arrow" />
              </div>
            </div>
          </div>
        )}
      {/* footer section end */}
    </div>
  );
};
