import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  CatalogueView,
  ConfigModule,
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useCheckoutOrdersMutation,
  useEditOrderMutation,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useLazyGetConfigDetailsQuery,
  useLazyPoFileDetailsByIdQuery,
  useNotifyToBuyerMutation,
} from '@zonofi/zono-money-store';
import {
  OrderData,
  OrderStatusEnum,
  WEBROUTES,
  extractDataFromOrder,
  extractDataFromPO,
  extractDataFromPOForManual,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import { isEmpty } from 'lodash';

export const useOrderDetailsScreen = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [searchParams] = useSearchParams();

  const fromScreen = searchParams?.get('from');
  const campaignType = searchParams?.get('campaignType');
  const { orderId } = params;

  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;

  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [fetchOrderAfterEdit, fetchOrderAfterEditResponse] =
    useGetOrderDetailsMutation();
  const [fetchPoFileAfterEdit, fetchPoFileAfterEditResponse] =
    useGetTrackPODetailsMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();

  const [getPoDetailsWithIdAPI, getPoDetailsWithIdAPIResponse] =
    useLazyPoFileDetailsByIdQuery();
  const [
    getPoDetailsWithIdAPIAfterEdit,
    getPoDetailsWithIdAPIAfterEditResponse,
  ] = useLazyPoFileDetailsByIdQuery();
  const [addToCartAPI, addToCartAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [getConfigAPI, getConfigAPIResponse] = useLazyGetConfigDetailsQuery();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();

  const [selectedOrderLineId, setSelectedOrderLineId] = useState('');
  const [orderDetails, setOrderDetails] = useState<OrderData>();

  const isPoFile = useMemo(() => {
    return isNaN(Number(orderId));
  }, [orderId]);

  const showImage = useMemo(() => {
    if (getConfigAPIResponse?.isSuccess && getConfigAPIResponse?.data) {
      if (
        getConfigAPIResponse?.data?.config?.catalogueView &&
        getConfigAPIResponse?.data?.config?.catalogueView !==
          CatalogueView.ListView
      ) {
        return true;
      }
    }
    return false;
  }, [getConfigAPIResponse]);

  const showPrice = useMemo(() => {
    if (getConfigAPIResponse?.isSuccess && getConfigAPIResponse?.data) {
      if (
        getConfigAPIResponse?.data?.config?.displayCataloguePrices &&
        getConfigAPIResponse?.data?.config?.displayCataloguePrices !== 'false'
      ) {
        return true;
      }
    }
    return false;
  }, [getConfigAPIResponse]);

  const isLoading = useMemo(() => {
    return (
      fetchOrderResponse?.isLoading ||
      fetchPoFileResponse?.isLoading ||
      getPoDetailsWithIdAPIResponse?.isLoading ||
      getConfigAPIResponse?.isLoading
    );
  }, [
    fetchOrderResponse,
    fetchPoFileResponse,
    getPoDetailsWithIdAPIResponse,
    getConfigAPIResponse,
  ]);

  const isSubmitting = useMemo(() => {
    return notifyToBuyerResponse?.isLoading || checkoutResponse?.isLoading;
  }, [notifyToBuyerResponse, checkoutResponse]);

  const showOrderEdit = useMemo(() => {
    if (orderDetails?.status === OrderStatusEnum.ADDING_ITEMS) {
      return true;
    }
    return (
      (orderDetails?.status === OrderStatusEnum.ORDER_CREATED ||
        orderDetails?.status?.toLowerCase()?.includes('submitted')) &&
      !['C', 'Customer'].includes(orderDetails?.userType)
    );
  }, [orderDetails]);

  const onValueChange = (productVariantId, value) => {
    const selectedLine = orderDetails?.lines.find(
      (item) => item?.productVariantId === productVariantId
    );

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: value,
            productVariantId: productVariantId,
            operator: 'add',
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onIncrement = (productVariantId) => {
    const selectedLine = orderDetails?.lines.find(
      (item) => item?.productVariantId === productVariantId
    );

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: (selectedLine.quantity + 1)?.toString(),
            productVariantId: productVariantId,
            operator: 'add',
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onDecrement = (productVariantId) => {
    const selectedLine = orderDetails?.lines.find(
      (item) => item?.productVariantId === productVariantId
    );

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: (selectedLine.quantity - 1).toString(),
            productVariantId: productVariantId,
            operator: 'minus',
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onDelete = (productVariantId) => {
    onChangeQuantity(productVariantId, 0);
  };

  const onChangeQuantity = (productVariantId, qty: number) => {
    const selectedLine = orderDetails?.lines.find(
      (item) => item?.productVariantId === productVariantId
    );

    if (qty === selectedLine?.quantity) {
      return;
    }

    let operator = 'add';

    if (qty < selectedLine?.quantity) {
      operator = 'minus';
    }

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: qty?.toString(),
            productVariantId: productVariantId,
            ...(qty !== 0 && { operator: operator }),
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const getOrder = () => {
    if (isPoFile) {
      if (fromScreen && fromScreen !== 'campaign') {
        // API used for manual orders
        getPoDetailsWithIdAPI({
          poFileId: orderId,
          workspaceId: seller?.workspaceId,
          params: {
            customerId: inviteId,
            includePromotionData: true,
            sellerWorkspaceId: seller?.workspaceId,
            // This is useless as we are always creating WApp order for Campaign
            // campaignType: campaignType,
          },
        });
      } else {
        fetchPoFile({
          workspaceId: seller?.workspaceId,
          body: {
            includeInvoice: true,
            includeTax: true,
            pofileId: String(orderId),
            sortBy: 'sequence',
            sortDirection: 'ASC',
            customerId: inviteId,
            includePromotionData: true,
          },
        });
      }
    } else {
      fetchOrder({
        workspaceId: seller?.workspaceId,
        orderId: Number(orderId),
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: inviteId,
          includePromotionData: true,
        },
      });
    }
  };

  const getOrderAfterEdit = () => {
    console.log('calling order after edit');
    if (isPoFile) {
      console.log('isPoFile calling order after edit');
      if (fromScreen && fromScreen !== 'campaign') {
        console.log('fromscreen calling order ');
        // API used for manual orders
        getPoDetailsWithIdAPIAfterEdit({
          poFileId: orderId,
          workspaceId: seller?.workspaceId,
          params: {
            customerId: inviteId,
            includePromotionData: true,
            sellerWorkspaceId: seller?.workspaceId,
            // This is useless as we are always creating WApp order for Campaign
            // campaignType: campaignType,
          },
        });
      } else {
        fetchPoFileAfterEdit({
          workspaceId: seller?.workspaceId,
          body: {
            includeInvoice: true,
            includeTax: true,
            pofileId: String(orderId),
            sortBy: 'sequence',
            sortDirection: 'ASC',
            customerId: inviteId,
            includePromotionData: true,
          },
        });
      }
    } else {
      fetchOrderAfterEdit({
        workspaceId: seller?.workspaceId,
        orderId: Number(orderId),
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: inviteId,
          includePromotionData: true,
        },
      });
    }
  };

  const onConfirm = () => {
    if (orderDetails?.poFileId && orderDetails?.importSource === 'manual') {
      checkout({
        sellerWorkspaceId: seller?.workspaceId,
        customerId: inviteId,
        poFileIds: [orderDetails?.poFileId],
      });
    } else {
      notifyToBuyer({
        sellerWorkspaceId: seller?.workspaceId,
        poFileId: orderDetails?.poFileId,
        customerId: inviteId,
      });
    }
  };

  const onAddMore = () => {
    if (fromScreen === 'campaign') {
      navigate(`${WEBROUTES.CATALOGUE}?source=cart&type=campaign`);
    } else {
      navigate(`${WEBROUTES.CATALOGUE}?source=cart`);
    }
  };

  useEffect(() => {
    getOrder();
  }, [orderId]);

  useEffect(() => {
    if (addToCartAPIResponse?.isSuccess) {
      getOrderAfterEdit();
    }
  }, [addToCartAPIResponse]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      if (isEmpty(fetchOrderResponse?.data)) {
        setOrderDetails(undefined);
      } else {
        const data = extractDataFromOrder(fetchOrderResponse?.data);
        setOrderDetails(data);
      }
    }
  }, [fetchOrderResponse]);

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      if (isEmpty(fetchPoFileResponse?.data)) {
        setOrderDetails(undefined);
      } else {
        const data = extractDataFromPO(fetchPoFileResponse?.data);
        setOrderDetails(data);
      }
    }
  }, [fetchPoFileResponse]);

  useEffect(() => {
    if (
      fetchOrderAfterEditResponse?.isSuccess &&
      fetchOrderAfterEditResponse?.data
    ) {
      if (isEmpty(fetchOrderAfterEditResponse?.data)) {
        setOrderDetails(undefined);
      } else {
        const data = extractDataFromOrder(fetchOrderAfterEditResponse?.data);
        setOrderDetails(data);
      }
    }
  }, [fetchOrderAfterEditResponse]);

  useEffect(() => {
    if (
      fetchPoFileAfterEditResponse?.isSuccess &&
      fetchPoFileAfterEditResponse?.data
    ) {
      if (isEmpty(fetchPoFileAfterEditResponse?.data)) {
        setOrderDetails(undefined);
      } else {
        const data = extractDataFromPO(fetchPoFileAfterEditResponse?.data);
        setOrderDetails(data);
      }
    }
  }, [fetchPoFileAfterEditResponse]);

  useEffect(() => {
    if (
      getPoDetailsWithIdAPIResponse?.isSuccess &&
      getPoDetailsWithIdAPIResponse?.data
    ) {
      if (isEmpty(getPoDetailsWithIdAPIResponse?.data?.lines)) {
        setOrderDetails(undefined);
      } else {
        const data = extractDataFromPOForManual(
          getPoDetailsWithIdAPIResponse?.data
        );
        setOrderDetails(data);
      }
    }
  }, [getPoDetailsWithIdAPIResponse]);

  useEffect(() => {
    if (
      getPoDetailsWithIdAPIAfterEditResponse?.isSuccess &&
      getPoDetailsWithIdAPIAfterEditResponse?.data
    ) {
      if (isEmpty(getPoDetailsWithIdAPIAfterEditResponse?.data?.lines)) {
        setOrderDetails(undefined);
      } else {
        const data = extractDataFromPOForManual(
          getPoDetailsWithIdAPIAfterEditResponse?.data
        );
        setOrderDetails(data);
      }
    }
  }, [getPoDetailsWithIdAPIAfterEditResponse]);

  useEffect(() => {
    if (editOrderResponse?.isLoading) {
      const pvid =
        editOrderResponse?.originalArgs?.body?.lines?.[0]?.productVariantId;
      if (pvid) {
        setOrderDetails((prevState) => {
          return {
            ...prevState,
            lines: prevState?.lines?.map((i) => {
              if (i?.productVariantId === pvid) {
                return {
                  ...i,
                  isLoading: true,
                };
              }
              return i;
            }),
          };
        });
      }
    } else {
      setOrderDetails((prevState) => {
        return {
          ...prevState,
          lines: prevState?.lines?.map((i) => {
            return {
              ...i,
              isLoading: false,
            };
          }),
        };
      });
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (editOrderResponse?.isSuccess) {
      console.log('order edit success');
      getOrderAfterEdit();
    } else if (editOrderResponse?.isError) {
      if (
        (editOrderResponse?.error as any)?.data?.message?.message ===
        'Quantity cannot be below the Minimum Order Quantity (MOQ)'
      ) {
        setOrderDetails((prevState) => {
          let lines = prevState?.lines?.map((line) => {
            if (
              line?.productVariantId ===
              (editOrderResponse?.error as any)?.data?.message?.body?.lines?.[0]
                ?.productVariantId
            ) {
              return {
                ...line,
                moqError: true,
              };
            }
            return line;
          });
          return {
            ...prevState,
            lines: lines,
          };
        });
      }
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (notifyToBuyerResponse?.isSuccess) {
      let skuCount = orderDetails?.lines?.length;
      navigate(
        `${WEBROUTES.ORDER_SUCCESSFULL}?skuCount=${skuCount}&successType=requirement`
      );
    }
    if (checkoutResponse?.isSuccess) {
      let skuCount = orderDetails?.lines?.length;
      navigate(
        `${WEBROUTES.ORDER_SUCCESSFULL}?skuCount=${skuCount}&successType=order`
      );
    }
  }, [notifyToBuyerResponse, checkoutResponse]);

  // Function to clear errors every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (orderDetails?.lines?.some((item) => item?.moqError === true)) {
        setOrderDetails((prevItems) => {
          let lines = prevItems?.lines?.map((line) => {
            return {
              ...line,
              moqError: false,
            };
          });
          return {
            ...prevItems,
            lines: lines,
          };
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [orderDetails]);

  useEffect(() => {
    getConfigAPI({
      workspaceId: seller?.workspaceId,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, []);

  return {
    selectedOrderLineId,
    setSelectedOrderLineId,
    orderDetails,
    setOrderDetails,
    onChangeQuantity,
    onValueChange,
    onIncrement,
    onDecrement,
    onDelete,
    onConfirm,
    isPoFile,
    showImage,
    showPrice,
    onAddMore,
    isLoading,
    isSubmitting,
    fetchOrderResponse,
    fetchPoFileResponse,
    getPoDetailsWithIdAPIResponse,
    showOrderEdit,
  };
};
