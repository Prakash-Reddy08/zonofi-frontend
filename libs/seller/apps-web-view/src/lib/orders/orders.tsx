import {
  getChannels,
  getToken,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import React, { useState } from 'react';
import { getConfigValue } from '@zonofi/shared';
import { WebView } from 'react-native-webview';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import _ from 'lodash';

/* eslint-disable-next-line */
interface OrdersProps {
  orderId?: string;
  navigate?: () => void;
}

interface OrderListPayload {
  sellerWorkspaceId: string;
  customerWorksapceId: string;
  customerGroupId: string | undefined;
  token: string;
  transactionType: string;
}

interface OrderDetailsPayload {
  sellerWorkspaceId: string;
  orderId: string;
  token: string;
  view: string;
}

export const Orders: React.FC<OrdersProps> = ({ orderId, navigate }) => {

  const token = useAppSelector(getToken);
  const appsEndPoint =
    getConfigValue('NX_APPS_ENDPOINT') || 'https://stage.app.zonoapp.com/apps/';
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [queryParams, setQueryParams] = useState('');
  const channels = useAppSelector(getChannels);
  const orderAppId = 'ORDAPP01';
  const navigation = useNavigation();

  React.useEffect(() => {
    if (selectedPrincipal && token) {
      const customerGroupChannel = channels?.find(
        (x) =>
          x.linkedWorkspaceId === selectedPrincipal?.id &&
          x.appId === orderAppId
      );
      const channelType =
        customerGroupChannel?.linkedWorkspaceId === '' ? 'C' : 'P';

      const sellerWorkspaceId =
        channelType === 'P'
          ? selectedPrincipal?.principalWorkspaceId
          : workspaceId;

      if (!_.isUndefined(orderId)) {
        const payload: OrderDetailsPayload = {
          sellerWorkspaceId: sellerWorkspaceId,
          token: token,
          orderId: orderId,
          view: 'details',
        };
        setQueryParams(getQueryParams(payload));
      } else {
        const payload: OrderListPayload = {
          sellerWorkspaceId: sellerWorkspaceId,
          customerGroupId: customerGroupChannel?.customerGroupId,
          customerWorksapceId: selectedPrincipal?.clientWorkspaceId,
          transactionType: channelType === 'P' ? 'P' : 'S',
          token: token,
        };
        setQueryParams(getQueryParams(payload));
      }
    }
  }, [selectedPrincipal]);

  const getQueryParams = (payload: any) => {
    return Object.keys(payload)
      .map(
        (key) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(payload[key])}`
      )
      .join('&');
  };

  const onReceiveMessage = (data: any) => {
    const nativeData = JSON.parse(data.nativeEvent.data);
    if (nativeData?.goBack) {
      navigation?.goBack();
    }
  };

  return (
    <WebView
      source={{
        uri: `${appsEndPoint}orders/index.html?${queryParams}`,
      }}
      onMessage={onReceiveMessage}
    />
  );
};
