// @ts-nocheck

import {
  getChannels,
  getToken,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';

import { useAppSelector } from '@zonofi/seller-utilities';
import React, { useState } from 'react';
import { getConfigValue, LoadingSpinner, shareFile } from '@zonofi/shared';
import { WebView } from 'react-native-webview';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import { StyleSheet, View } from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';

/* eslint-disable-next-line */
interface ClaimsProps {
  claimId?: string;
  navigate?: () => void;
}

interface ClaimsListPayload {
  workspaceId: string;
  userWorkspaceId: string;
  inviteId: string;
  token: string;
  isWeb: string;
}

interface ClaimsDetailsPayload {
  workspaceId: string;
  claimId: string;
  token: string;
  inviteId: string;
  userWorkspaceId: string;
  isWeb: string;
  view: string;
}

export const Claims: React.FC<ClaimsProps> = ({ claimId, navigate }) => {
  const token = useAppSelector(getToken);
  const isFocused = useIsFocused();
  const apiEndPoint = getConfigValue('API_ENDPOINT');
  const appsEndPoint =
    getConfigValue('NX_APPS_ENDPOINT') || 'https://stage.app.zonoapp.com/apps';
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [queryParams, setQueryParams] = useState('');
  const [sellerWorkspaceId, setSellerWorkspaceId] = useState('');

  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  React.useEffect(() => {
    if (selectedPrincipal && token) {
      const customerGroupChannel = selectedPrincipal.channels?.find(
        (x) =>
          x.linkedWorkspaceId === selectedPrincipal?.id &&
          x.appId === 'CLMAPP01'
      );

      const channelType =
        customerGroupChannel?.linkedWorkspaceId === '' ? 'C' : 'P';

      const sellerWorkspaceId =
        channelType === 'P'
          ? selectedPrincipal?.principalWorkspaceId
          : workspaceId;

      setSellerWorkspaceId(sellerWorkspaceId);

      if (!_.isUndefined(claimId)) {
        const payload: ClaimsDetailsPayload = {
          token: token,
          claimId: claimId,
          inviteId: selectedPrincipal.inviteId,
          isWeb: 'false',
          view: 'activities',
          workspaceId: selectedPrincipal.principalWorkspaceId,
          userWorkspaceId: selectedPrincipal.clientWorkspaceId,
        };
        setQueryParams(getQueryParams(payload));
      } else {
        const payload: ClaimsListPayload = {
          workspaceId: sellerWorkspaceId,
          userWorkspaceId: workspaceId,
          inviteId: selectedPrincipal.inviteId,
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

    if (nativeData?.isUnauthorized) {
    }
    if (nativeData?.modeType) {
      buildLocalStorage(nativeData?.modeType);
    }

    if (nativeData?.isDownload) {
      // setLoading(true);
    }
  };

  const buildLocalStorage = async (type) => {
    // await AsyncStorage.setItem('modeType', type);
  };

  const attributes = {
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };
  return (
    <View style={{ flex: 1 }}>
      {isFocused && (
        <WebView
          style={styles.webview}
          attrinutes={attributes}
          onMessage={onReceiveMessage}
          source={{
            uri: `${appsEndPoint}/claims/index.html?${queryParams}`,
          }}
          startInLoadingState={true}
          renderLoading={() => (
            <LoadingSpinner
              size={'small'}
              containerStyle={[styles.container, StyleSheet.absoluteFill]}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  webview: {
    backgroundColor: '#0e0f0f',
  },
  container: {
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
});
