import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ProductVariant,
  getCustomerInvite,
  useEditOrderMutation,
  useGetOrderDetailsMutation,
  useGetProductsMutation,
  useGetTrackPODetailsMutation,
  useNotifyToBuyerMutation,
} from '@zonofi/zono-money-store';
import {
  OrderStatusEnum,
  WEBROUTES,
  extractDataFromOrder,
  extractDataFromPO,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import '../whatsapp-flow.scss';
import { isEmpty } from 'lodash';
import OrderDetailsScreenLayout from './order-details-screen-layout';
import OrderEditScreenLayout from './order-edit-screen-layout';
import { TailSpin } from 'react-loader-spinner';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { OrderDetailsEmptyCart } from './order-details-empty-cart';

export const OrderDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const params = useParams();
  const { orderId } = params;
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;

  const [productsList, setProductsList] = useState<ProductVariant[]>([]);

  const [data, setData] = useState<any>();

  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [fetchOrderAfterEdit, fetchOrderAfterEditResponse] =
    useGetOrderDetailsMutation();
  const [fetchPoFileAfterEdit, fetchPoFileAfterEditResponse] =
    useGetTrackPODetailsMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();
  const [fetchProducts, productResponse] = useGetProductsMutation();

  const [searchKey, setSearchKey] = useState('');
  const [selectedOrderLineId, setSelectedOrderLineId] = useState('');

  const isPoFile = isNaN(Number(orderId));

  const getProducts = () => {
    fetchProducts({
      workspaceId: seller?.workspaceId,
      params: { customerId: inviteId, pageSize: 40, pageNo: 1 },
      body: { searchKey: searchKey },
    });
  };

  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const onIncrement = (productVariantId) => {
    const selectedLine = data?.lines.find(
      (item) => item?.productVariantId === productVariantId
    );

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: selectedLine.quantity + 1,
            productVariantId: productVariantId,
            operator: 'add',
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onDecrement = (productVariantId) => {
    const selectedLine = data?.lines.find(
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

  const onChangeQuantity = (productVariantId, qty) => {
    const selectedLine = data?.lines.find(
      (item) => item?.productVariantId === productVariantId
    );

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: qty.toString(),
            productVariantId: productVariantId,
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const handleAddProductFromSearch = (productVariantId) => {
    const findOrderId = data?.lines?.find((item) => item?.orderId)?.orderId;

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: '1',
            productVariantId: productVariantId,
          },
        ],
        orderId: findOrderId?.toString(),
      },
    });
  };

  const handleReplaceProductFromSearch = (productVariantId) => {
    const findOrderId = data?.lines?.find((item) => item?.orderId)?.orderId;
    const selectedOrderLine = data?.lines?.find(
      (item) => item.orderLineId === selectedOrderLineId
    );

    editOrder({
      workspaceId: seller?.workspaceId,
      body: {
        customerId: inviteId,
        lines: [
          {
            quantity: '1',
            productVariantId: productVariantId,
            orderLineId: selectedOrderLine?.orderLineId,
            poFileLineId: selectedOrderLine?.poFileLineId,
          },
        ],
        poFileId: selectedOrderLine?.poFileId?.toString(),
        orderId: findOrderId?.toString(),
      },
    });
  };

  const getOrder = async () => {
    if (isPoFile) {
      await fetchPoFile({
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

  const getOrderAfterEdit = async () => {
    if (isPoFile) {
      await fetchPoFileAfterEdit({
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

  useEffect(() => {
    getOrder();
    getProducts();
  }, [orderId]);

  useEffect(() => {
    getOrderAfterEdit();
    getProducts();
  }, [editOrderResponse]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      if (isEmpty(fetchOrderResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromOrder(fetchOrderResponse?.data);
        setData(data);
      }
    }
  }, [fetchOrderResponse]);

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      if (isEmpty(fetchPoFileResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromPO(fetchPoFileResponse?.data);
        setData(data);
      }
    }
  }, [fetchPoFileResponse]);

  useEffect(() => {
    if (
      fetchOrderAfterEditResponse?.isSuccess &&
      fetchOrderAfterEditResponse?.data
    ) {
      if (isEmpty(fetchOrderAfterEditResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromOrder(fetchOrderAfterEditResponse?.data);
        setData(data);
      }
    }
  }, [fetchOrderAfterEditResponse]);

  useEffect(() => {
    if (
      fetchPoFileAfterEditResponse?.isSuccess &&
      fetchPoFileAfterEditResponse?.data
    ) {
      if (isEmpty(fetchPoFileAfterEditResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromPO(fetchPoFileAfterEditResponse?.data);
        setData(data);
      }
    }
  }, [fetchPoFileAfterEditResponse]);

  const onConfirm = () => {
    if (data?.poFileId)
      notifyToBuyer({
        sellerWorkspaceId: seller?.workspaceId,
        poFileId: data?.poFileId,
        customerId: inviteId,
      });
  };

  useEffect(() => {
    if (notifyToBuyerResponse?.isSuccess) {
      let skuCount = 0;
      if (isPoFile) {
        if (editOrderResponse?.data) {
          skuCount = editOrderResponse?.data?.order?.skucount;
        } else {
          skuCount = Number(fetchPoFileResponse?.data?.skuCount);
        }
      } else {
        if (editOrderResponse?.data) {
          skuCount = editOrderResponse?.data?.order?.skucount;
        } else {
          skuCount = fetchOrderResponse?.data?.skucount;
        }
      }
      navigate(`${WEBROUTES.ORDER_SUCCESSFULL}?skuCount=${skuCount}`);
    }
  }, [notifyToBuyerResponse]);

  const onSearchHandler = (value: string) => {
    setSearchKey(value);
    // if (value === '') setProductsList([]);
    // else {
    fetchProducts({
      workspaceId: seller?.workspaceId,
      params: { pageNo: 1, pageSize: 40, customerId: inviteId },
      body: { searchKey: value },
    });
    // }
  };

  useEffect(() => {
    if (productResponse?.isSuccess) {
      const data = productResponse?.data?.products?.map(
        (x) => x.productVariants?.[0]
      );
      setProductsList(data);
    }
  }, [productResponse]);

  useEffect(() => {
    onSearchHandler(searchKey);
  }, [searchKey]);

  if (fetchOrderResponse?.isLoading || fetchPoFileResponse?.isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
        }}
      >
        <LoadingSpinner />
      </div>
    );
  }

  if (
    (data === undefined && fetchOrderResponse?.isSuccess) ||
    fetchPoFileResponse?.isSuccess
  ) {
    return <OrderDetailsEmptyCart />;
  }

  return data?.status === OrderStatusEnum.ADDING_ITEMS ? (
    <>
      <OrderEditScreenLayout
        productsData={{
          products: productsList,
          searchKey: searchKey,
          setSearchKey: setSearchKey,
        }}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        orderData={data}
        onConfirm={onConfirm}
        onDelete={onDelete}
        handleAddProductFromSearch={handleAddProductFromSearch}
        handleReplaceProductFromSearch={handleReplaceProductFromSearch}
        setSelectedOrderLineId={setSelectedOrderLineId}
        onChangeQuantity={onChangeQuantity}
        isEditing={editOrderResponse?.isLoading}
      />
      {/* <ToastComponent onDismiss={onDismiss} /> */}
    </>
  ) : (
    <OrderDetailsScreenLayout orderData={data} />
  );
};
