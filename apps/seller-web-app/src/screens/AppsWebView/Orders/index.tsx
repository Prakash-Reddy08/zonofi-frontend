// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { BackHandler, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import IframeComm from 'react-iframe-comm';
import {
  dispatch,
  store,
  getAllTokens,
  getAllChannels,
  logOut,
  getWorkspaceId,
  getSelectedPrincipal,
  useAppSelector,
  getUser,
  getLinkedWorkspaces,
  getRefreshToken,
  getToken,
  useRegenerateTokenMutation,
} from '@zonofi/seller-rtk-store';
import { AlertMessage } from '@zonofi/seller-components';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import { createUUID } from '@zonofi/seller-utilities';
import { getConfigValue } from '@zonofi/shared';

const APPS_ENDPOINT = getConfigValue('APPS_ENDPOINT');

const OrdersAppWebView = () => {
  const route = useRoute();
  const linkTo = useLinkTo();
  const isFocused = useIsFocused();
  const [webviewRoute, setWebviewRoute] = useState('/');
  const [timeStamp, setTimeStamp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [downloadFileId, setDownloadFileId] = useState('');
  const [isDownload, setIsDownload] = useState(false);
  const webviewRef = useRef(null);
  const tokens = getAllTokens(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const user = getUser();
  const linkedWorkspaceId = selectedPrincipal?.id;
  const orderId = route ? route?.params?.id : id;
  const mode = 'new';
  const salesPage =
    route?.name === 'orders' || route?.name === 'products' ? true : false;

  console.log(salesPage, 'mooo');
  const channel = getAllChannels()?.find(
    (x) => x.linkedWorkspaceId === linkedWorkspaceId && x.appId === 'ORDAPP01'
  );

  const channelType = channel?.linkedWorkspaceId === '' ? 'C' : 'P';
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces).find(
    (x) => x.id === selectedPrincipal?.id
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const [show, setShow] = useState(true);
  const [index, setIndex] = useState(1);
  const navigation = useNavigation();
  const refreshToken = getRefreshToken(store.getState());
  const accessToken = getToken(store.getState());
  const [post, response] = useRegenerateTokenMutation();

  useEffect(() => {
    if (selectedPrincipal) {
      navigation.setParams({
        id: selectedPrincipal?.id,
      });
      setIndex((index) => index + 1);
    }
  }, [selectedPrincipal]);

  useEffect(() => {
    if (isFocused) {
      const uuid = createUUID();
      setTimeStamp(uuid);
    } else {
      setTimeStamp('');
    }
    return () => setTimeStamp('');
  }, [isFocused]);

  useEffect(() => {
    // Todo: add app back button handling
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [webviewRoute]);

  // useEffect(() => {
  //   let downloaded = downloadedFiles.filter((d) => {
  //     return d.id === downloadFileId;
  //   });

  //   if (downloaded[0]?.status === 'S') {
  //     setTimeout(() => setIsLoading(false), 2300);
  //   } else if (downloaded[0]?.status === 'F') {
  //     setIsLoading(false);
  //   }
  // }, [downloadedFiles]);

  const hardwareBackPress = () => {
    if (webviewRoute === '/') {
      navigation.goBack();
    } else {
      webviewRef.current.goBack();
    }
    return true;
  };

  useEffect(() => {
    if (response?.error) {
      dispatch(logOut());
      AlertMessage('ERROR', 'Too many active sessions found. Please relogin');
    }
  }, [response]);

  const webviewUrl = `${APPS_ENDPOINT}orders/index.html`;
  // const webviewUrl = 'http://localhost:3000/apps/orders/index.html';

  let payload: any = {
    token: accessToken,
    sellerWorkspaceId:
      channelType === 'P' ? linkedWorkspace?.principalWorkspaceId : workspaceId,
    transactionType: channelType === 'P' ? 'P' : 'S',
  };

  if (channelType === 'P') {
    payload = {
      ...payload,
      customerWorksapceId: linkedWorkspace?.clientWorkspaceId ?? '',
    };
  } else {
    payload = { ...payload, customerGroupId: channel?.customerGroupId };
  }

  if (salesPage) {
    payload = {
      transactionType: 'S',
      sellerWorkspaceId: workspaceId,
      token: accessToken,
    };
  }

  const params = _pickBy(payload, _identity);

  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');

  const onReceiveMessage = (event) => {
    // console.log('onReceiveMessageevent', event);
    const data = event?.data;
    // console.log('onReceiveMessage', data);
    // if (data?.error) {
    //   navigation.goBack();
    // }
    // data?.route && setWebviewRoute(data.route);
    if (data?.goBack) {
      if (navigation) {
        // navigation.goBack();
        // navigation.dispatch(state => {
        //   console.log("wqeqeqwewqewq", state);
        //   const routes = [{name: 'channels'}, ...state.routes];
        //   return CommonActions.reset({
        //     ...state,
        //     routes,
        //     index: 0,
        //   });
        // });
        window.history.back();
        setShow(true);
        // linkTo(`/admin/channels/chat?channelID=${id}`);
      } else {
        linkTo(`/admin/channels/chat?channelID=${id}`);
      }
    }
    // data?.goBack && navigation.goBack();
    // data?.goBack && linkTo(`/admin/channels/chat?channelID=${id}`);
    if (data?.isDownload) {
      setIsDownload(true);
      setDownloadFileId('');
      // downloadOrder(data?.orderId);
      // downloadOrder(data?.orderId, data?.type, data?.id);
    }
    if (data?.isUnauthorized) {
      setIsLoading(true);
      post({
        refreshToken: refreshToken,
        token: accessToken,
      });
    }
    if (data?.modeType) {
      // dispatch(
      //   localSessionOperations.writeLocalSessionData({
      //     param: 'modeType',
      //     value: data?.modeType,
      //   }),
      // );
      buildLocalStorage(data?.modeType);
    }
    if (data.hideHeader) {
      setShow(false);
    }
  };

  const buildLocalStorage = async (type) => {
    await AsyncStorage.setItem('modeType', type);
  };

  let URL;
  if (orderId) {
    URL = `${webviewUrl}?view=details&sellerWorkspaceId=${payload.sellerWorkspaceId}&orderId=${orderId}&token=${accessToken}&isWeb=true&mode=${mode}`;
  } else {
    URL = `${webviewUrl}?${queryParams}&timeStamp=${timeStamp}&isWeb=true&mode=${mode}`;
  }
  const downloadOrder = async (orderNum, type, refId) => {
    setIsLoading(true);
    const workspaceId =
      channelType === 'P' ? linkedWorkspace?.principalWorkspaceId : workspaceId;
    let object = {
      orderId: parseInt(orderNum),
      downloadContentType: type,
    };
    // responseType: format === 'application/json' ? 'json' : 'arraybuffer',
    // const response = await Api.get(
    //   `orders/download/${workspaceId}?orderId=${parseInt(
    //     orderNum
    //   )}&downloadContentType=${type}`,
    //   { responseType: 'blob' }
    // );
    const { downloadContentType, status, taskType, createdDate } =
      response.data;

    if (type === 'pdf') {
      DocumentDownloaderWeb.downloadPdf(response.data, `${refId}.${type}`);
    } else {
      DocumentDownloaderWeb.downloadText(response.data, `${refId}.${type}`);
    }
    setIsLoading(false);
    // downloadOrder({
    //   id: refId,
    //   createdDate,
    //   status,
    //   taskType,
    //   contentType: downloadContentType,
    //   workspaceId,
    //   data: {
    //     workspaceId,
    //   },
    // });
    setIsDownload(false);
    setDownloadFileId(refId);
  };

  const attributes = {
    src: `${URL}`,
    width: '100%',
    height: '100%',
    frameBorder: 0, // show frame border just for fun...
  };

  const onChannelPress = (item) => {
    // console.log('channel item', item);
    linkTo(`/admin/channels/chat?channelID=${item.id}`);
  };

  const postMessageData = { isLoading: isLoading };

  // console.log('webviewRoute', URL);

  const renderWebView = () => (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
                // backgroundColor: '#21222b',
              }}
            >
              <IframeComm
                attributes={attributes}
                postMessageData={postMessageData}
                key={index}
                // handleReady={onReady}
                handleReceiveMessage={onReceiveMessage}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return isFocused && renderWebView();
};

const styles = EStyleSheet.create({
  modal: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '100%',
    height: '100%',
    zIndex: '999',
    flex: 1,
    flexDirection: 'row',
  },
});

// const mapStateToProps = ({}, props) => {
//   let id = route?.params?.id ?? '';
//   let getPendingOrderDownloadTasks =
//     downloadsOperations.getPendingOrderDownloadTasks(id);
//   let downloadedFiles = downloadsOperations.getAllDownloads();
//   let user = userOperations.getUser();
//   // @ts-ignore
//   let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
//   // console.log('pendingLedgerDownloadTasks', getPendingOrderDownloadTasks);
//   return {
//     getPendingOrderDownloadTasks,
//     downloadedFiles,
//     id,
//     workspaceData,
//   };
// };
// const mapDispatchToProps = {
//   downloadOrder: downloadsOperations.createDownloadTask,
//   logout: userOperations.logout,
// };

export default OrdersAppWebView;
