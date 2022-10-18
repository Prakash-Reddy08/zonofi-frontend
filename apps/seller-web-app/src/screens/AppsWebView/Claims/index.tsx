// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { BackHandler, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused, useLinkTo, useNavigation } from '@react-navigation/native';
import IframeComm from 'react-iframe-comm';
import { connect } from 'react-redux';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import {
  authenticationTokenOperations,
  channelsOperations,
  dispatch,
  linkedWorkspacesOperations,
  userOperations,
  useAppSelector,
  getSelectedPrincipal
} from '@zonofi/seller-store';
import { AlertMessage, PrincipalHeader } from '@zonofi/seller-components';
import { Api, createUUID, envConfig } from '@zonofi/seller-helpers';

const APPS_ENDPOINT = envConfig.getConfigValue('APPS_ENDPOINT');

const ClaimsAppWebView = (props) => {
  const linkTo = useLinkTo();
  const isFocused = useIsFocused();
  const [timeStamp, setTimeStamp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const webviewRef = useRef(null);
  const [webviewRoute, setWebviewRoute] = useState('/');
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  let linkedWorkspaceId =(props?.route ? props?.route.params?.id : props?.id) || selectedPrincipal?.id;
  let claimId = props?.route?.params?.claimId;
  let workspaceId = props?.route
    ? props?.route?.params?.workspaceId
    : props?.workspaceId;
  let inviteId = props?.route
    ? props?.route?.params?.inviteId
    : props?.inviteId;
  const token = authenticationTokenOperations.getAllTokens().token;
  const userWorkspaceId = props?.user.workspaceId;

  let channel = channelsOperations
    .getAllChannels()
    ?.find(
      (x) => x.linkedWorkspaceId === linkedWorkspaceId && x.appId === 'CLMAPP01'
    );

  let channelType = channel?.linkedWorkspaceId === '' ? 'C' : 'P';
  let linkedWorkspace = linkedWorkspacesOperations.getLinkedWorkspaceById(
    channel?.linkedWorkspaceId || selectedPrincipal?.id
  );
  const [show, setShow] = useState(true);
  let user = userOperations.getUser();
  const navigation = useNavigation();
  const [index, setIndex] = useState(1);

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

  const onChannelPress = (item) => {
    props.navigation.setParams({ claimId: null });
    linkTo(`/admin/channels/chat?channelID=${item.id}`);
  };

  const hardwareBackPress = () => {
    if (webviewRoute === '/') {
      props.navigation.goBack();
    } else {
      webviewRef.current.goBack();
    }
    return true;
  };

  const webviewUrl = `${APPS_ENDPOINT}claims/index.html`;
  // const webviewUrl = 'http://localhost:3002/apps/claims/index.html';

  let payload = {};
  payload.token = token;
  payload.workspaceId =
    channelType === 'P'
      ? linkedWorkspace?.principalWorkspaceId
      : user.workspaceId;
  payload.inviteId = linkedWorkspace?.inviteId;
  payload.userWorkspaceId = userWorkspaceId;

  const params = _pickBy(payload, _identity);

  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');

  const onReceiveMessage = (event) => {
    const data = event?.data;
    if (data?.goBack) {
      if (props?.navigation) {
        window.history.back();
      } else {
        linkTo(`/admin/channels/chat?channelID=${id}`);
      }
      setShow(true);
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
      buildLocalStorage(data?.modeType);
    }
    if (data?.isRegistered) {
      linkTo(`/admin/settings?isRegistered=${data?.isRegistered}`);
    }
    if (data.hideHeader) {
      setShow(false);
    }
  };

  const buildLocalStorage = async (type) => {
    await AsyncStorage.setItem('modeType', type);
  };

  let URL;
  URL = `${webviewUrl}`;
  if (claimId && claimId !== 'null') {
    URL = `${webviewUrl}?view=activities&claimId=${claimId}&token=${token}&inviteId=${inviteId}&workspaceId=${workspaceId}&userWorkspaceId=${userWorkspaceId}&isWeb=true`;
  } else {
    URL = `${webviewUrl}?${queryParams}&isWeb=true`;
  }

  // console.log('QUERY PARAMS', queryParams);
  // console.log('URL -- ', URL);
  // console.log('URL Props -- ', props);
  const attributes = {
    src: `${URL}`,
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };

  const postMessageData = { isLoading: isLoading };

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
                    // borderColor:"red",
                    // borderWidth:1,
                    padding: 5,
                    backgroundColor: '#2D2F39',
                  }}
                >
                  <PrincipalHeader PrincipalTabSearch="" />
                </View>
              )}
              <IframeComm
                attributes={attributes}
                key={index}
                postMessageData={postMessageData}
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
const mapDispatchToProps = {
  logout: userOperations.logout,
};
const mapStateToProps = () => {
  let user = userOperations.getUser();
  return {
    user,
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(ClaimsAppWebView);
