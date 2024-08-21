import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { WEBROUTES, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  OrderLine,
  POLineData,
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useEditOrderMutation,
  useGetOrderDetailsMutation,
  useLazyGetCampaignDetailsQuery,
  useLazyListCartQuery,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';
import { CampaignDetailsProductVariant } from 'libs/zono-money/store/src/lib/campaign/campaign-model';
import './catalogue-screen.scss';

export const CatalogueScreen: React.FC = () => {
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
  const [getCartAPI, getCartAPIResponse] = useLazyListCartQuery();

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
      getCartAPI({
        workspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: false,
        },
      });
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

  useEffect(() => {
    if (getCartAPIResponse) {
      setListData(
        getCampaignDetailsResponse?.data?.data?.productVariants?.map((item) => {
          let isAddedToCart = false;
          let addedQty = 0;
          let lineInOrder: OrderLine = null;
          if (getCartAPIResponse?.isSuccess) {
            const manualOrder = getCartAPIResponse?.data?.files?.filter(
              (i) => i?.importSource === 'manual'
            )?.[0];
            if (manualOrder) {
              isAddedToCart =
                manualOrder?.lines?.filter(
                  (line) =>
                    item?.productVariantAttribute?.productVariantId ===
                    line?.product?.productVariantId
                )?.length !== 0;
              if (isAddedToCart) {
                let selectedOrder = manualOrder?.lines?.filter(
                  (line) =>
                    item?.productVariantAttribute?.productVariantId ===
                    line?.product?.productVariantId
                )?.[0];
                addedQty = selectedOrder?.quantity;
                lineInOrder = {
                  quantity: selectedOrder?.quantity,
                  orderId: selectedOrder?.orderId,
                  productVariant: {
                    id: selectedOrder?.product?.productVariantId,
                    translations: [],
                    MOQ: selectedOrder?.product?.MOQ,
                    packSize: selectedOrder?.product?.packSize,
                    productVariantId: selectedOrder?.product?.productVariantId,
                    sku: selectedOrder?.product?.sku?.toString(),
                  },
                };
              }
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
  }, [getCartAPIResponse]);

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
          <div className="main-section-loading">
            <LoadingSpinner />
          </div>
        ) : (
          listData?.map((item) => {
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
