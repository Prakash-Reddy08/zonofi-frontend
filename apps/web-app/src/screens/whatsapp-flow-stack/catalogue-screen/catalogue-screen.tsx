import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { WEBROUTES, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  CatalogListData,
  CatalogueOrderSummary,
  LineInOrder,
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
import {
  CampaignCatalogue,
  ProductCatalogue,
} from '@zonofi/zono-money-whatsapp-stack';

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

  const [listData, setListData] = useState<CatalogListData[]>([]);
  const [orderSummary, setOrderSummary] = useState<CatalogueOrderSummary>({
    orderId: undefined,
    skuCount: undefined,
    totalQuantity: undefined,
  });

  const getName = (name: string) => {
    let words = name.split(' ');
    return words.map((word) => word.charAt(0).toUpperCase()).join('');
  };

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

  const onAddToCart = (item: CatalogListData) => {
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

  useEffect(() => {
    if (listProductsAPIResponse?.isSuccess) {
      console.log('listProductsAPIResponse: ', listProductsAPIResponse);
      getCartAPI({
        workspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: false,
        },
      });
      setListData(
        listProductsAPIResponse?.data?.products?.map((item) => {
          const product = item?.productVariants?.[0];
          return {
            name: product?.name,
            productVariantId: product?.productVariantId,
            sku: product?.sku,
            minOrderQty: product?.minOrderQty,
            pts: product?.price,
            ptr: product?.PTR,
            isAddedToCart: false,
            addedQty: null,
            lineInOrder: undefined,
          };
        })
      );
    }
  }, [listProductsAPIResponse]);

  return (
    <div
      className="catalogue_screen"
      style={{ background: '#F1F2F4', ...theme.fontConfig.regular }}
    >
      {/* header section start  */}
      <div className="catalogue_header_section">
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
            <h3 style={{ ...theme.fontConfig.condensedSemiBold }}>
              {inviteData?.buyer?.name}
            </h3>
            <span className="catalogue">
              {isCatalogue
                ? 'Catalogue'
                : getCampaignDetailsResponse?.data?.data?.type === 'ORDER'
                ? 'Book order for'
                : 'Get Quote for'}
              <span style={{ ...theme.fontConfig.condensedSemiBold }}>
                {` ${getCampaignDetailsResponse?.data?.data?.name || ''} `}
              </span>
              {campaignId && 'products'}
            </span>
          </div>
        </div>
        <div className="right_sec">
          <img src={SVGS.ZotokLogoGreen} />
        </div>
      </div>
      {/* header section end  */}
      {/* main section start  */}
      <div className="catalogue_main_section">
        {getCartAPIResponse?.isFetching ||
        getCampaignDetailsResponse?.isFetching ||
        listProductsAPIResponse?.isLoading ? (
          <div className="catalogue_main_section_loading">
            <LoadingSpinner />
          </div>
        ) : campaignId ? (
          <CampaignCatalogue
            listData={listData}
            btnDisabled={btnDisabled}
            onDecrement={onDecrement}
            onIncrement={onIncrement}
            onAddToCart={onAddToCart}
            campaignType={getCampaignDetailsResponse?.data?.data?.type}
          />
        ) : (
          <ProductCatalogue
            listData={listData}
            btnDisabled={btnDisabled}
            onDecrement={onDecrement}
            onIncrement={onIncrement}
            onAddToCart={onAddToCart}
          />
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
