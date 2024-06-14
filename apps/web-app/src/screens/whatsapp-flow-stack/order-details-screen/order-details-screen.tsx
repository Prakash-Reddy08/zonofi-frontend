import {
  Button,
  LoadingSpinner,
  OrderStatusEnum,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  OrderDetailsView,
  OrderEditView,
} from '@zonofi/zono-money-whatsapp-stack';
import {
  getCustomerInvite,
  useCheckoutOrdersMutation,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useNotifyToBuyerMutation,
} from '@zonofi/zono-money-store';
import {
  OrderData,
  extractDataFromOrder,
  extractDataFromPO,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import { Dimensions, StyleSheet } from 'react-native';
import '../whatsapp-flow.scss';
import { isEmpty } from 'lodash';

export const OrderDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const params = useParams();
  const [searchParams] = useSearchParams();
  const { orderId } = params;
  const disableSendOrder = searchParams.get('disableSendOrder') === 'true';
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [isEdit, setIsEdit] = useState(false);

  const { height } = Dimensions.get('window');
  const [data, setData] = useState<OrderData>();

  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();

  const isPoFile = isNaN(Number(orderId));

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
        },
      });
    }
  };

  useEffect(() => {
    getOrder();
  }, [orderId]);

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

  const onConfirm = () => {
    if (data?.poFileId)
      // checkout({
      //   customerId: inviteId,
      //   sellerWorkspaceId: seller?.workspaceId,
      //   poFileIds: [data?.poFileId],
      // });
      notifyToBuyer({
        sellerWorkspaceId: seller?.workspaceId,
        poFileId: data?.poFileId,
      });
  };

  useEffect(() => {
    if (notifyToBuyerResponse?.isSuccess) {
      getOrder();
    }
  }, [checkoutResponse]);

  const showLoader = useMemo(
    () =>
      !isPoFile
        ? fetchOrderResponse?.isUninitialized || fetchOrderResponse?.isLoading
        : fetchPoFileResponse?.isUninitialized ||
          fetchPoFileResponse?.isLoading,
    [
      fetchOrderResponse?.isLoading,
      fetchOrderResponse?.isUninitialized,
      fetchPoFileResponse?.isLoading,
      fetchPoFileResponse?.isUninitialized,
      isPoFile,
    ]
  );

  return (
    <div
      className="screen"
      style={{ background: colors.cultured.color, height }}
    >
      {showLoader ? (
        <LoadingSpinner />
      ) : data?.status === OrderStatusEnum.ADDING_ITEMS ? (
        <OrderEditView
          orderData={data}
          getOrder={getOrder}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
        />
      ) : (
        <OrderDetailsView orderData={data} />
      )}
      {!disableSendOrder && (
        <Button
          variant={'plain'}
          text={'Send Order'}
          disabled={isEdit}
          plainColor={
            isEdit ? theme.disabledButton.background : theme.secondary
          }
          style={styles.button}
          textStyle={[
            theme.fontConfig.bold,
            styles.buttonText,
            {
              color: isEdit ? theme.disabledButton.text : colors.white.color,
            },
          ]}
          onPress={onConfirm}
        />
      )}
    </div>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  buttonText: { fontSize: 16, textAlign: 'center' },
});
