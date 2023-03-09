import { getToken, getWorkspaceId } from '@zonofi/seller-rtk-store';

import { useAppSelector } from '@zonofi/seller-utilities';
import React, { useState } from 'react';
import IframeComm from 'react-iframe-comm';
import { getConfigValue, LoadingSpinner } from '@zonofi/shared';
import { WebView } from 'react-native-webview';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import { StatusBar, StyleSheet, View } from 'react-native';
// import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
// import RNFetchBlob from 'rn-fetch-blob';

/* eslint-disable-next-line */
interface ClaimsProps {
  claimId?: string;
  navigate?: () => void;
  channelId?: string;
}

interface ClaimsListPayload {
  workspaceId: string;
  userWorkspaceId: string;
  inviteId: string;
  token: string;
}

interface ClaimsDetailsPayload {
  workspaceId: string;
  claimId: string;
  token: string;
  inviteId: string;
  userWorkspaceId: string;
  view: string;
}

export const ClaimsScreen: React.FC<ClaimsProps> = ({
  channelId,
  navigate,
}, props) => {
  const token = useAppSelector(getToken);
  const isFocused = useIsFocused();
  const [queryParameters] = useSearchParams();
  const claimId = queryParameters.get('claimId')
  
  const apiEndPoint = getConfigValue('API_ENDPOINT');
  const appsEndPoint = getConfigValue('APPS_ENDPOINT');
  
  // const appsEndPoint = 'http://localhost:3000/apps/';
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [queryParams, setQueryParams] = useState('');
  const [sellerWorkspaceId, setSellerWorkspaceId] = useState('');
  console.log('hey27', appsEndPoint)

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
  }, [selectedPrincipal, claimId]);

  const getQueryParams = (payload: any) => {
    return Object.keys(payload)
      .map(
        (key) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(payload[key])}`
      )
      .join('&');
  };

  
  const webviewUrl = `${appsEndPoint}claims/index.html`;
  // let URL;
  // URL = `${webviewUrl}`;
  // if (claimId && claimId !== 'null') {
  //   console.log('claimId', claimId)
  //   URL = `${webviewUrl}?view=activities&claimId=${claimId}&token=${token}&inviteId=${selectedPrincipal.inviteId}&workspaceId=${workspaceId}&userWorkspaceId=${selectedPrincipal?.clientWorkspaceId}&isWeb=true`;
  // } else {
  //   ;
  // }
  const URL = `${webviewUrl}?${queryParams}&isWeb=true`

  const sampleUrl = 'https://www.zonoapp.com/terms-of-use.html'

  console.log('url27', URL )
  const attributes = {
    src: `${URL}`,
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };

  // const onReceiveMessage = (data: any) => {
  //   const nativeData = JSON.parse(data.nativeEvent.data);
  //   if (nativeData?.goBack) {
  //     channelId
  //       ? navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
  //           screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
  //           params: { channelId: channelId },
  //         })
  //       : navigation.navigate(SELLER_NATIVE_APP_ROUTES?.HOME_SCREEN);
  //   }
  //   if (nativeData?.isDownload) {
  //     downloadFile(nativeData?.url, nativeData?.filename);
  //   }
  // };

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
      {isFocused && (
        <IframeComm
          attributes={attributes}
        />       
      )}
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
