import React, { useState, useRef, useEffect } from 'react';
import { BackHandler, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  // useIsFocused,
  // useLinkTo,
  // useNavigation,
} from '@react-navigation/native';
import IframeComm from 'react-iframe-comm';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import {
  dispatch,
  store,
  getAllTokens,
  getAllChannels,
  logOut,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  useAppSelector,
  getLinkedWorkspaces,
  getToken,
  Api,
} from '@zonofi/seller-rtk-store';
import { AlertMessage } from '@zonofi/seller-components';
import { getConfigValue } from '@zonofi/shared';
import { createUUID } from '@zonofi/seller-utilities';
import { useNavigate } from 'react-router-dom';

const APPS_ENDPOINT = getConfigValue('APPS_ENDPOINT');


const ClaimsAppWebView = (props) => {
  // const linkTo = useLinkTo();
  // const isFocused = useIsFocused();
  const navigate = useNavigate();
  const [timeStamp, setTimeStamp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const webviewRef = useRef(null);
  const [webviewRoute, setWebviewRoute] = useState('/');
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const tokens = getAllTokens(store.getState());

  const linkedWorkspaceId = linkedWorkspace?.id;
  const claimId = props?.route?.params?.claimId;
  const workspaceId = useAppSelector(getWorkspaceId);

  const inviteId = selectedPrincipal?.inviteId;

  const channel = getAllChannels()?.find(
    (x) => x.linkedWorkspaceId === linkedWorkspaceId && x.appId === 'CLMAPP01'
  );
  const accessToken = getToken(store.getState());
  const channelType = channel?.linkedWorkspaceId === '' ? 'C' : 'P';
  const [show, setShow] = useState(true);
  // const navigation = useNavigation();
  const [index, setIndex] = useState(1);

  useEffect(() => {
    if (selectedPrincipal) {
      // navigation.setParams({
      //   id: selectedPrincipal?.id,
      // });
      setIndex((index) => index + 1);
    }
  }, [selectedPrincipal]);

  useEffect(() => {
   
      const uuid = createUUID();
      setTimeStamp(uuid);
   
    return () => setTimeStamp('');
  }, []);

  useEffect(() => {
    // Todo: add app back button handling
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [webviewRoute]);

  const onChannelPress = (item) => {
    props.navigation.setParams({ claimId: null });
    navigate(`/admin/channels/chat?channelID=${item.id}`);
    // linkTo(`/admin/channels/chat?channelID=${item.id}`);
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
  // const webviewUrl = 'http://localhost:3000/apps/claims/index.html';

  const payload = {
    token: accessToken,
    workspaceId: linkedWorkspace?.principalWorkspaceId,
    inviteId: linkedWorkspace?.inviteId,
    userWorkspaceId: workspaceId,
  };

  // if (!_.isUndefined(claimId) && claimId !== null) {
  //   payload = {...payload, claimId, view: 'activities'}
  // }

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
        // navigate(`/admin/communication/channels?channelID=${data.id}`);
        window.history.back();
      }
      setShow(true);
    }
    if (data?.isUnauthorized) {
      setIsLoading(true);
      // Api.post('regenerate/token', tokens).then((res) => {
      //   if (res?.status === 200) {
      //     dispatch(
      //       updateUserTokens({
      //         token: res.data.token,
      //         refreshToken: res.data.refreshToken,
      //       })
      //     );
      //     setTimeout(() => setIsLoading(false), 2300);
      //   } else if (res?.status === 401) {
      //     dispatch(logOut());
      //     AlertMessage(
      //       'ERROR',
      //       'Too many active sessions found. Please relogin'
      //     );
      //   }
      // });
    }
    if (data?.modeType) {
      buildLocalStorage(data?.modeType);
    }
    if (data?.isRegistered) {
      navigate(`/admin/settings?isRegistered=${data?.isRegistered}`)
      // linkTo(`/admin/settings?isRegistered=${data?.isRegistered}`);
    }
    if (data.hideHeader) {
      setShow(false);
    }
  };

  const buildLocalStorage = async (type) => {
    await AsyncStorage.setItem('modeType', type);
  };

  const URL = `${webviewUrl}?${queryParams}&isWeb=true`;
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
  return  renderWebView();
};

export default ClaimsAppWebView;
