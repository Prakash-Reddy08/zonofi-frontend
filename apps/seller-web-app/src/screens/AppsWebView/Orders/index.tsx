// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { BackHandler, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
} from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import IframeComm from 'react-iframe-comm';
import { connect } from 'react-redux';

import {
  authenticationTokenOperations,
  channelsOperations,
  dispatch,
  downloadsOperations,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  workspacesOperations,
  useAppSelector,
  userOperations,
} from '@zonofi/seller-store';
import {
  AlertMessage,
  PrincipalHeader,
  SalesHeader,
} from '@zonofi/seller-components';
import { Api, createUUID, envConfig } from '@zonofi/seller-helpers';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';

const APPS_ENDPOINT = envConfig.getConfigValue('APPS_ENDPOINT');
console.log('APPS_ENDPOINT', APPS_ENDPOINT);

const OrdersAppWebView = (props) => {
  const linkTo = useLinkTo();
  const isFocused = useIsFocused();
  const [webviewRoute, setWebviewRoute] = useState('/');
  const [timeStamp, setTimeStamp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [downloadFileId, setDownloadFileId] = useState('');
  const [isDownload, setIsDownload] = useState(false);
  const webviewRef = useRef(null);
  const token = authenticationTokenOperations.getAllTokens().token;
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const user = userOperations.getUser();
  const linkedWorkspaceId = selectedPrincipal?.id;
  const orderId = props?.route ? props?.route?.params?.orderId : props?.orderId;
  const mode = props?.route?.params?.mode ?? 'new';
  const salesPage =
    props?.route?.name === 'orders' || props?.route?.name === 'products'
      ? true
      : false;

  console.log(salesPage, 'mooo');
  const channel = channelsOperations
    .getAllChannels()
    ?.find(
      (x) => x.linkedWorkspaceId === linkedWorkspaceId && x.appId === 'ORDAPP01'
    );

  const channelType = channel?.linkedWorkspaceId === '' ? 'C' : 'P';
  const linkedWorkspace =
    linkedWorkspacesOperations.getLinkedWorkspaceById(linkedWorkspaceId);

  const [show, setShow] = useState(true);
  const [index, setIndex] = useState(1);
  const navigation = useNavigation();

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

  useEffect(() => {
    let downloaded = props?.downloadedFiles.filter((d) => {
      return d.id === downloadFileId;
    });

    if (downloaded[0]?.status === 'S') {
      setTimeout(() => setIsLoading(false), 2300);
    } else if (downloaded[0]?.status === 'F') {
      setIsLoading(false);
    }
  }, [props?.downloadedFiles]);

  const hardwareBackPress = () => {
    if (webviewRoute === '/') {
      props.navigation.goBack();
    } else {
      webviewRef.current.goBack();
    }
    return true;
  };

  const webviewUrl = `${APPS_ENDPOINT}orders/index.html`;
  // const webviewUrl = 'http://localhost:3000/apps/orders/index.html';

  let payload = {};
  payload.sellerWorkspaceId =
    channelType === 'P'
      ? linkedWorkspace?.principalWorkspaceId
      : user.workspaceId;
  if (channelType === 'P') {
    payload.customerWorksapceId = linkedWorkspace?.clientWorkspaceId;
  } else {
    payload.customerGroupId = channel?.customerGroupId;
  }
  payload.transactionType = channelType === 'P' ? 'P' : 'S';
  if (salesPage) {
    payload.transactionType = 'S';
  }
  payload.token = token;

  if (salesPage) {
    payload = {
      transactionType: 'S',
      sellerWorkspaceId: user.workspaceId,
      token: token,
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
    //   props.navigation.goBack();
    // }
    // data?.route && setWebviewRoute(data.route);
    if (data?.goBack) {
      if (props?.navigation) {
        // props.navigation.goBack();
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
    // data?.goBack && props.navigation.goBack();
    // data?.goBack && linkTo(`/admin/channels/chat?channelID=${id}`);
    if (data?.isDownload) {
      setIsDownload(true);
      setDownloadFileId('');
      // downloadOrder(data?.orderId);
      downloadOrder(data?.orderId, data?.type, data?.id);
    }
    if (data?.isUnauthorized) {
      const tokens = authenticationTokenOperations.getAllTokens();
      setIsLoading(true);
      Api.post('regenerate/token', tokens).then((res) => {
        if (res?.status === 200) {
          dispatch(
            authenticationTokenOperations.writeAuthenticationTokenData({
              param: 'token',
              value: res.data.token,
            })
          );
          dispatch(
            authenticationTokenOperations.writeAuthenticationTokenData({
              param: 'refreshToken',
              value: res.data.refreshToken,
            })
          );
          setTimeout(() => setIsLoading(false), 2300);
        } else if (res?.status === 401) {
          dispatch(userOperations.logout());
          AlertMessage(
            'ERROR',
            'Too many active sessions found. Please relogin'
          );
        }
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
    URL = `${webviewUrl}?view=details&sellerWorkspaceId=${payload.sellerWorkspaceId}&orderId=${orderId}&token=${token}&isWeb=true&mode=${mode}`;
  } else {
    URL = `${webviewUrl}?${queryParams}&timeStamp=${timeStamp}&isWeb=true&mode=${mode}`;
  }

  const downloadOrder = async (orderNum, type, refId) => {
    setIsLoading(true);
    let workspaceId =
      channelType === 'P'
        ? linkedWorkspace?.principalWorkspaceId
        : user.workspaceId;
    let object = {
      orderId: parseInt(orderNum),
      downloadContentType: type,
    };
    // responseType: format === 'application/json' ? 'json' : 'arraybuffer',
    const response = await Api.get(
      `orders/download/${workspaceId}?orderId=${parseInt(
        orderNum
      )}&downloadContentType=${type}`,
      { responseType: 'blob' }
    );
    const { downloadContentType, status, taskType, createdDate } =
      response.data;

    if (type === 'pdf') {
      DocumentDownloaderWeb.downloadPdf(response.data, `${refId}.${type}`);
    } else {
      DocumentDownloaderWeb.downloadText(response.data, `${refId}.${type}`);
    }
    setIsLoading(false);
    // props.downloadOrder({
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
    src: 'http://localhost:4200/empty-order?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMmRiZTRjZjEtN2JhZS00ODE0LWIxMDQtZjcxZTMyNzAyM2M2In0sImlhdCI6MTY3MjIzMjM0OSwiZXhwIjoxNjc0NjUxNTQ5fQ.9ufnWjfcA2gM1Pdl02f8qkVrTDXhD8fiMx46ncix4Gc',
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
                backgroundColor: '#21222b',
              }}
            >
              {show && (
                <View
                  style={{
                    zIndex: 999,
                    height: 73,
                    padding: 5,
                    backgroundColor: '#2D2F39',
                  }}
                >
                  {salesPage ? (
                    <SalesHeader PrincipalTabSearch="" />
                  ) : (
                    <PrincipalHeader PrincipalTabSearch="" />
                  )}
                </View>
              )}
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
        {/* {isOpenModal && (
          <View style={styles.modal}>
            <TouchableOpacity style={{flex: 1}} />
            <View
              style={{
                flex: 0.6,
              }}>
              <IframeComm
                attributes={orderDetailsAttributes}
                // postMessageData={postMessageData}
                // handleReady={onReady}
                handleReceiveMessage={onReceiveMessage}
              />
            </View>
          </View>
        )} */}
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

const mapStateToProps = ({}, props) => {
  let id = props.route?.params?.id ?? '';
  let getPendingOrderDownloadTasks =
    downloadsOperations.getPendingOrderDownloadTasks(id);
  let downloadedFiles = downloadsOperations.getAllDownloads();
  let user = userOperations.getUser();
  // @ts-ignore
  let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // console.log('pendingLedgerDownloadTasks', getPendingOrderDownloadTasks);
  return {
    getPendingOrderDownloadTasks,
    downloadedFiles,
    id,
    workspaceData,
  };
};

const mapDispatchToProps = {
  downloadOrder: downloadsOperations.createDownloadTask,
  logout: userOperations.logout,
};

export default connect(mapStateToProps, mapDispatchToProps)(OrdersAppWebView);
