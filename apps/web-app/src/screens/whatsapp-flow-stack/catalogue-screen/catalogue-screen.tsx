import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { WEBROUTES, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useEditOrderMutation,
  useGetOrderDetailsMutation,
  useGetProductsMutation,
  useLazyGetCampaignDetailsQuery,
  useLazyListCartQuery,
} from '@zonofi/zono-money-store';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './catalogue-screen.scss';

export const CatalogueScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  const isCatalogue = location?.pathname?.includes('catalogue');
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
  const [listProductsAPI, listProductsAPIResponse] = useGetProductsMutation();

  interface LineInOrder {
    quantity: number;
    productVariantId: number;
    orderId: number;
  }

  interface ListData {
    sku: string;
    name: string;
    productVariantId: number;
    minOrderQty: number;
    isAddedToCart: boolean;
    addedQty: number;
    lineInOrder: LineInOrder;
  }

  interface OrderSummary {
    orderId: number;
    skuCount: number;
    totalQuantity: number;
  }

  const [listData, setListData] = useState<ListData[]>([]);
  const [orderSummary, setOrderSummary] = useState<OrderSummary>({
    orderId: undefined,
    skuCount: undefined,
    totalQuantity: undefined,
  });

  const onIncrement = (lineInOrder: LineInOrder) => {
    editOrder({
      workspaceId,
      customerId,
      body: {
        customerId,
        lines: [
          {
            quantity: (lineInOrder?.quantity + 1).toString(),
            productVariantId: lineInOrder?.productVariantId,
            operator: 'add',
          },
        ],
        orderId: lineInOrder?.orderId?.toString(),
      },
    });
  };

  const onDecrement = (lineInOrder: LineInOrder) => {
    editOrder({
      workspaceId,
      customerId,
      body: {
        customerId,
        lines: [
          {
            quantity: (lineInOrder?.quantity - 1).toString(),
            productVariantId: lineInOrder?.productVariantId,
            operator: 'minus',
          },
        ],
        orderId: lineInOrder?.orderId?.toString(),
      },
    });
  };

  const onAddToCart = (item: ListData) => {
    addToCartAPI({
      sellerWorkspaceId: workspaceId,
      customerId,
      lines: [
        {
          productVariantId: item?.productVariantId,
          quantity: item?.minOrderQty,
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
    if (isCatalogue) {
      listProductsAPI({
        workspaceId,
        params: {
          customerId,
          pageNo: 1,
          pageSize: 20,
        },
        body: {},
      });
    }
  }, [isCatalogue]);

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
            name: item?.translations?.[0]?.name,
            productVariantId: item?.productVariantAttribute?.productVariantId,
            sku: item?.sku,
            minOrderQty: item?.productVariantAttribute?.minOrderQty,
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
      setOrderSummary({
        orderId: orderDetailsAPIResponse?.data?.id,
        skuCount: orderDetailsAPIResponse?.data?.skucount,
        totalQuantity: orderDetailsAPIResponse?.data?.totalQuantity,
      });
      setListData(
        listData?.map((item) => {
          let isAddedToCart = false;
          let addedQty = 0;
          let lineInOrder: LineInOrder = null;
          if (
            orderDetailsAPIResponse?.isSuccess &&
            orderDetailsAPIResponse?.data?.lines?.length !== 0
          ) {
            isAddedToCart =
              orderDetailsAPIResponse?.data?.lines?.filter(
                (line) => item?.productVariantId === line?.productVariant?.id
              )?.length !== 0;
            if (isAddedToCart) {
              let selectedOrder = orderDetailsAPIResponse?.data?.lines?.filter(
                (line) => item?.productVariantId === line?.productVariant?.id
              )?.[0];
              addedQty = selectedOrder?.quantity;
              lineInOrder = {
                orderId: selectedOrder?.orderId,
                productVariantId: selectedOrder?.productVariant?.id,
                quantity: selectedOrder?.quantity,
              };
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
      if (getCartAPIResponse?.isSuccess) {
        const manualOrder = getCartAPIResponse?.data?.files?.filter(
          (i) => i?.importSource === 'manual'
        )?.[0];
        if (manualOrder && manualOrder?.lines?.length !== 0) {
          setOrderSummary({
            orderId: manualOrder?.lines?.[0]?.orderId,
            skuCount: manualOrder?.skuCount,
            totalQuantity: manualOrder?.totalItemsCount,
          });
          setListData(
            listData?.map((item) => {
              let isAddedToCart = false;
              let addedQty = 0;
              let lineInOrder: LineInOrder = null;
              isAddedToCart =
                manualOrder?.lines?.filter(
                  (line) =>
                    item?.productVariantId === line?.product?.productVariantId
                )?.length !== 0;
              if (isAddedToCart) {
                let selectedOrder = manualOrder?.lines?.filter(
                  (line) =>
                    item?.productVariantId === line?.product?.productVariantId
                )?.[0];
                addedQty = selectedOrder?.quantity;
                lineInOrder = {
                  quantity: selectedOrder?.quantity,
                  orderId: selectedOrder?.orderId,
                  productVariantId: selectedOrder?.product?.productVariantId,
                };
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
      }
    }
  }, [getCartAPIResponse]);

  const getName = (name: string) => {
    let words = name.split(' ');
    return words.map((word) => word.charAt(0).toUpperCase()).join('');
  };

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
              {getName(inviteData?.buyer?.name)}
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
        {getCartAPIResponse?.isFetching ||
        getCampaignDetailsResponse?.isFetching ? (
          <div className="main-section-loading">
            <LoadingSpinner />
          </div>
        ) : (
          listData?.map((item) => {
            return (
              <div className="item_list" key={item?.sku}>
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
                        className={`${
                          btnDisabled && ' qtn_btn_disabled '
                        } qtn_btn`}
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
      {!getCartAPIResponse?.isFetching &&
        orderSummary?.skuCount &&
        orderSummary?.skuCount !== 0 && (
          <div className="catalogue_footer_sec">
            <div className="catalogue_footer_sec_list">
              <div className="left">
                <h5>{`${orderSummary?.skuCount} Items - ${orderSummary?.totalQuantity} Qty`}</h5>
              </div>
              <div
                className="right"
                onClick={() =>
                  navigate(
                    `${
                      WEBROUTES.ORDER
                    }/${orderSummary?.orderId?.toString()}?from=campaign`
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
