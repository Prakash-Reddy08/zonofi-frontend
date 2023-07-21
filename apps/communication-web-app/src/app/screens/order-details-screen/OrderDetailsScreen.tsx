import {
  dispatch,
  getLinkedWorkspaces,
  getSelectedChannel,
  getToken,
  getWorkspaceId,
  updateChannelNavigation,
} from '@zonofi/seller-rtk-store';

import { useAppSelector } from '@zonofi/seller-utilities';
import React, { useState } from 'react';
import IframeComm from 'react-iframe-comm';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { useLocation, useSearchParams } from 'react-router-dom';
import _ from 'lodash';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-dom';
import { COMMUNICATION_WEB_APP_ROUTES, getConfigValue } from '@zonofi/shared';
interface OrdersListPayload {
  workspaceId: string;
  userWorkspaceId: string;
  inviteId: string;
  token: string;
}

interface OrdersDetailsPayload {
  workspaceId: string;
  orderId: string;
  token: string;
  inviteId: string;
  userWorkspaceId: string;
  view: string;
  sellerWorkspaceId: string;
  transactionType: string;
}

export const OrderDetailsScreen: React.FC = () => {
  const token = useAppSelector(getToken);
  const [queryParameters] = useSearchParams();
  const location = useLocation();
  const orderId = location?.pathname?.split('/')[5];
  const navigate = useNavigate();
  const selectedChannel = useAppSelector(getSelectedChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [queryParams, setQueryParams] = useState('');
  const [, setSellerWorkspaceId] = useState('');

  const linkedWorkspace = useAppSelector(getLinkedWorkspaces).find(
    (x) => x.id === selectedPrincipal?.id
  );

  const mode = 'new';

  console.log('orderId', orderId);

  React.useEffect(() => {
    if (selectedPrincipal && token) {
      const customerGroupChannel = selectedPrincipal.channels?.find(
        (x) =>
          x.linkedWorkspaceId === selectedPrincipal?.id &&
          x.appId === 'ORDAPP01'
      );

      const channelType =
        customerGroupChannel?.linkedWorkspaceId === '' ? 'C' : 'P';

      const sellerWorkspaceId =
        channelType === 'P'
          ? selectedPrincipal?.principalWorkspaceId
          : workspaceId;

      setSellerWorkspaceId(sellerWorkspaceId);

      if (!_.isUndefined(orderId)) {
        const payload: OrdersDetailsPayload = {
          token: token,
          view: 'details',
          orderId: orderId,
          inviteId: selectedPrincipal.inviteId,
          workspaceId: selectedPrincipal.principalWorkspaceId,
          userWorkspaceId: selectedPrincipal.clientWorkspaceId,
          transactionType: channelType === 'P' ? 'P' : 'S',
          sellerWorkspaceId:
            channelType === 'P'
              ? linkedWorkspace?.principalWorkspaceId
              : workspaceId,
          // customerWorkspaceId: linkedWorkspace?.clientWorkspaceId ?? '',
        };
        setQueryParams(getQueryParams(payload));
      } else {
        const payload: OrdersListPayload = {
          workspaceId: sellerWorkspaceId,
          userWorkspaceId: workspaceId,
          inviteId: selectedPrincipal.inviteId,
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
  // const webviewUrl = `http://localhost:3000/apps/orders/index.html?${queryParams}&isWeb=true&mode=${mode}`;

  const webviewUrl = `${getConfigValue(
    'APPS_ENDPOINT'
  )}orders/index.html?${queryParams}&isWeb=true&mode=${mode}`;

  const attributes = {
    src: `${webviewUrl}`,
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };

  const onReceiveMessage = (receivedMsg: any) => {
    if (receivedMsg?.data?.goBack) {
      navigate(
        `${COMMUNICATION_WEB_APP_ROUTES.CONVERSATION_SCREEN}?channelId=${selectedChannel?.id}`
      );
      dispatch(updateChannelNavigation(''));
    }
  };

  //TODO
  // const downloadFile = (fileUrl: any, fileName: any) => {
  //   const { config, fs } = RNFetchBlob;
  //   const RootDir = fs.dirs.PictureDir;
  //   const options = {
  //     fileCache: true,
  //     addAndroidDownloads: {
  //       path: RootDir + '/' + fileName,
  //       description: 'downloading file...',
  //       notification: true,
  //       // useDownloadManager works with Android only
  //       useDownloadManager: true,
  //     },
  //   };
  //   config(options)
  //     .fetch('GET', fileUrl)
  //     .then((res: any) => {
  //       // console.log('res -> ', JSON.stringify(res));
  //     });
  // };
  return (
    <View style={styles.containerBox}>
      <IframeComm
        attributes={attributes}
        handleReceiveMessage={onReceiveMessage}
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
