import {
  dispatch,
  getChannels,
  getToken,
  getWorkspaceId,
  updateMicroAppVisited,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import React, { useRef, useState } from 'react';
import { getConfigValue, LoadingSpinner, shareFile } from '@zonofi/shared';
import { WebView } from 'react-native-webview';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { CommonActions, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
interface OrdersProps {
  orderId?: string;
  channelId?: string;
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

export const Orders: React.FC<OrdersProps> = ({
  orderId,
  channelId,
  navigate,
}) => {
  const token = useAppSelector(getToken);
  const appsEndPoint = getConfigValue('APPS_ENDPOINT');
  const apiEndPoint = getConfigValue('API_ENDPOINT');
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [queryParams, setQueryParams] = useState('');
  const [sellerWorkspaceId, setSellerWorkspaceId] = useState('');
  const channels = useAppSelector(getChannels);
  const orderAppId = 'ORDAPP01';
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);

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

      setSellerWorkspaceId(sellerWorkspaceId);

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
  }, [selectedPrincipal, orderId]);

  const getQueryParams = (payload: any) => {
    return Object.keys(payload)
      .map(
        (key) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(payload[key])}`
      )
      .join('&');
  };

  const onReceiveMessage = async (data: any) => {
    const nativeData = JSON.parse(data.nativeEvent.data);
    if (nativeData?.goBack) {
      dispatch(updateMicroAppVisited(true));
      channelId
        ? navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
            screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
            params: { channelId: channelId },
          })
        : navigation.navigate(SELLER_NATIVE_APP_ROUTES?.HOME_SCREEN);
    }
    if (nativeData?.isDownload && token) {
      setLoading(true);
      shareFile(
        nativeData?.id,
        `${apiEndPoint}orders/download/${sellerWorkspaceId}?orderId=${parseInt(
          nativeData?.orderId
        )}&downloadContentType=${nativeData?.type}`,
        token,
        setLoading,
        true,
        nativeData?.type
      );
    } else if (nativeData?.isShare && token) {
      setLoading(true);
      shareFile(
        nativeData?.id,
        `${apiEndPoint}orders/download/${sellerWorkspaceId}?orderId=${parseInt(
          nativeData?.orderId
        )}&downloadContentType=${nativeData?.type}`,
        token,
        setLoading,
        false
      );
    }
  };

  return (
    <View style={styles.containerBox}>
      <WebView
        style={styles.webview}
        source={{ uri: `${appsEndPoint}orders/index.html?${queryParams}` }}
        onMessage={onReceiveMessage}
        startInLoadingState={true}
        renderLoading={() => (
          <LoadingSpinner
            size={'small'}
            containerStyle={[styles.container, StyleSheet.absoluteFill]}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  webview: {
    backgroundColor: '#0e0f0f',
  },
  containerBox: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
  },
  container: {
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
});
