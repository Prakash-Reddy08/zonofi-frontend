import {
  addWorkspace,
  authenticate,
  dispatch,
  getIsAuthenticated,
  persistor,
  store,
  updateRefreshToken,
  updateToken,
  updateUser,
  useLazyGetUserChannelGroupsQuery,
  updateCurrentChannel,
  useLazyGetWorkspaceQuery,
  updateSimulatorInviteId,
} from '@zonofi/seller-rtk-store';

import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import { useAppSelector } from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
import './app.scss';
import React, { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';

import { BrowserRouter } from 'react-router-dom';
import { useIframeParams } from '../hooks/useIframeParams';
import { DebugAssets } from '../debug-assets';
import { loadFonts } from '../font-loader';

export default function App() {
  useEffect(() => {
    // Load fonts when app starts
    loadFonts().then((result) => {
      console.log('Font loading result:', result);
    });
  }, []);

  return (
    <ReduxProvider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <DebugAssets />
        <Simulator />
      </PersistGate>
    </ReduxProvider>
  );
}

const Simulator = () => {
  // const userId = '4c7c8188-2fdb-4906-b288-f6d190a6d235';

  // Use the custom hook to get iframe parameters
  const {
    urlParams,
    hashParams,
    parentParams,
    isInIframe,
    getParam,
    getAllParams,
  } = useIframeParams();

  // Log all available parameters
  useEffect(() => {
    console.log('Is in iframe:', isInIframe);
    console.log('URL Search Params:', urlParams);
    console.log('URL Hash Params:', hashParams);
    console.log('Parent Params:', parentParams);
    console.log('All Params:', getAllParams());
    console.log('Current URL:', window.location.href);

    // Example: Get specific parameters
    const customerId = getParam('customerId');
    const workspaceId = getParam('workspaceId');
    const theme = getParam('theme');

    console.log('Customer ID:', customerId);
    console.log('Workspace ID:', workspaceId);
    console.log('Theme:', theme);
  }, [urlParams, hashParams, parentParams, isInIframe, getParam, getAllParams]);

  const sellerWorkspaceId = urlParams?.sellerWorkspaceId;
  const channelId = urlParams?.channelId;
  const inviteId = urlParams?.inviteId;
  const userId = urlParams?.userId;
  const token = urlParams?.token;
  const refreshToken = urlParams?.refreshToken;

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  const [getWorkspacesReq, getWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {
    console.log(
      'test: params: ',
      isAuthenticated,
      token,
      inviteId,
      refreshToken
    );
    if (!isAuthenticated && token) {
      dispatch(updateToken(token));
      dispatch(updateRefreshToken(refreshToken));
      dispatch(updateCurrentChannel(channelId));
      dispatch(updateSimulatorInviteId(inviteId));
      dispatch(authenticate());
      getWorkspacesReq();

      // dispatch(updateUser({
      //   id: userId,
      //   token: token,
      //   refreshToken: refreshToken,
      // }));
    }
    // if (!isAuthenticated && !token) {
    //   dispatch(authenticate());
    //   dispatch(
    //     updateToken(
    //       'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNGM3YzgxODgtMmZkYi00OTA2LWIyODgtZjZkMTkwYTZkMjM1Iiwid29ya3NwYWNlSWQiOm51bGwsIndvcmtzcGFjZVJvbGVzIjpbImN1c3RvbWVyIl19LCJpYXQiOjE3NTc0MjAxNDcsImV4cCI6MTc1NzQyMTM0N30.nCrshJxxyYQfvdy850PDmeNIFvtnLK2hVhzJthcKXlc'
    //     )
    //   );
    //   dispatch(
    //     updateRefreshToken(
    //       'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNGM3YzgxODgtMmZkYi00OTA2LWIyODgtZjZkMTkwYTZkMjM1Iiwid29ya3NwYWNlSWQiOm51bGwsIndvcmtzcGFjZVJvbGVzIjpbImN1c3RvbWVyIl19LCJpYXQiOjE3NTc0MjAxNDcsImV4cCI6MTc1OTgzOTM0N30.M1C5INdG1xY6sFb5M1ylSSVC35xxbxHHrqOZolGuWP0'
    //     )
    //   );
    //   dispatch(
    //     addWorkspace([
    //       {
    //         id: 'de0a1dc6-6593-4a1d-8604-7603ff733690',
    //         teamOwnerInviteId: '4060182c-c92d-417c-91bb-7c73ad346353',
    //         spaceName: 'Cs App Test Company',
    //         code: 'CS A19728',
    //         location: null,
    //         address: {
    //           address1: '',
    //           address2: '',
    //           city: '',
    //           state: '',
    //           postcode: '',
    //         },
    //         userId: '4c7c8188-2fdb-4906-b288-f6d190a6d235',
    //         profilePic: null,
    //         timeZone: 'Asia/Kolkata',
    //         isBuyer: null,
    //         isSeller: true,
    //         businessCategory: 'BRAND_OR_MANUFACTURER',
    //         industry: 'AGRICULTURE',
    //         defaultCurrencyCode: 'INR',
    //         isoLanguageCode: 'en',
    //         isoCountryCode: 'IN',
    //         businessDetails: {
    //           id: '11b22e41-679a-41b1-b8c1-742262301507',
    //           companyName: 'Cs App Test Company',
    //           companyEmail: '',
    //           gstin: '',
    //           businessPAN: '',
    //           mobile: '0915757575757',
    //           physicalAddress: {
    //             apartment: '',
    //             neighborhood: '',
    //             suburb: '',
    //             city: '',
    //             state: '',
    //             country: '',
    //             postcode: '',
    //           },
    //           gstPortalUserName: '',
    //           legalName: 'CS App Test Company',
    //           workspaceId: 'de0a1dc6-6593-4a1d-8604-7603ff733690',
    //           createdDate: '2025-09-09T12:16:41.000Z',
    //           updatedDate: '2025-09-09T12:16:41.000Z',
    //           isSandBox: false,
    //           isAutoInvoiceComm: true,
    //           communicationHierarchy: '',
    //           routeHierarchy: '',
    //           companyRefCode: '',
    //         },
    //         role: 'adm',
    //         isSelfService: true,
    //         isSellerTeamOwner: true,

    //         //@ts-ignore
    //         user: {
    //           firstName: 'Cs App Test Contact',
    //           lastName: '',
    //           mobile: '0915757575757',
    //           city: '',
    //           role: 'adm',
    //           profilePic: '',
    //           contentType: '',
    //           address: '',
    //           email: '',
    //           isVerified: true,
    //           token:
    //             'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNGM3YzgxODgtMmZkYi00OTA2LWIyODgtZjZkMTkwYTZkMjM1Iiwid29ya3NwYWNlSWQiOiJkZTBhMWRjNi02NTkzLTRhMWQtODYwNC03NjAzZmY3MzM2OTAiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTc1NzQyMDIwMCwiZXhwIjoxNzU3NDIxNDAwfQ.OasW3RnXPaQPOsw-PhrS6VSuMtFh6plKrVRLbmUW96c',
    //           refreshToken: '',
    //           integrationToken: '',
    //           subtitle: '',
    //           registeredOn: '2025-09-09T12:15:48.000Z',
    //           id: '4c7c8188-2fdb-4906-b288-f6d190a6d235',
    //           userType: 'seller',
    //           isEmailVerified: false,
    //         },
    //         gstValidityEndDate: null,
    //         balance: 0.0,
    //         isActivePlan: false,
    //         whatsappConfigs: [],
    //       },
    //     ])
    //   );
    //   dispatch(
    //     updateUser({
    //       mobile: '0915757575757',
    //       firstName: '',
    //       lastName: '',
    //       email: null,
    //       id: '4c7c8188-2fdb-4906-b288-f6d190a6d235',
    //       role: null,
    //       profilePic: '',
    //       contentType: '',
    //       systemFirstName: '',
    //       systemLastName: '',
    //       city: null,
    //       subtitle: null,
    //       registeredOn: '2025-09-09T12:15:48.000Z',
    //       address: null,
    //       userType: '',
    //       token:
    //         'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNGM3YzgxODgtMmZkYi00OTA2LWIyODgtZjZkMTkwYTZkMjM1Iiwid29ya3NwYWNlSWQiOm51bGwsIndvcmtzcGFjZVJvbGVzIjpbImN1c3RvbWVyIl19LCJpYXQiOjE3NTc0MjAxNDcsImV4cCI6MTc1NzQyMTM0N30.nCrshJxxyYQfvdy850PDmeNIFvtnLK2hVhzJthcKXlc',
    //       refreshToken:
    //         'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNGM3YzgxODgtMmZkYi00OTA2LWIyODgtZjZkMTkwYTZkMjM1Iiwid29ya3NwYWNlSWQiOm51bGwsIndvcmtzcGFjZVJvbGVzIjpbImN1c3RvbWVyIl19LCJpYXQiOjE3NTc0MjAxNDcsImV4cCI6MTc1OTgzOTM0N30.M1C5INdG1xY6sFb5M1ylSSVC35xxbxHHrqOZolGuWP0',
    //       isVerified: true,
    //       integrationToken: null,
    //       isEmailVerified: false,
    //       workspaceId: null,
    //       workspaceRoles: ['adm'],
    //       isOtpValid: true,
    //     })
    //   );
    // }
  }, [isAuthenticated, token]);

  useEffect(() => {
    if (getWorkspacesRes?.isSuccess && getWorkspacesRes?.data) {
      dispatch(updateUser(getWorkspacesRes?.data?.[0]?.user));
      getUserChannelGroups({
        sellerWorkspaceId: getWorkspacesRes?.data?.[0]?.id,
      });
    }
  }, [getWorkspacesRes]);

  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };

  return (
    <PubNubProvider client={pubnub}>
      <BrowserRouter>
        <div className="app-container">
          <div
            style={{
              width: '100%',
              height: '100%',
            }}
          >
            {/* <Button
              onClick={handleClick}
              ref={setAnchor}
              aria-describedby="placement-popper"
              style={{
                position: 'fixed',
                bottom: 20,
                right: 30,
              }}
            >
              Open Chat
            </Button> */}
            {/* <BasePopup
              id="placement-popper"
              open={Boolean(anchor)}
              anchor={anchor}
              placement={'top-end'}
              offset={4}
            > */}
            <MobileWhatsappSimulator />
            {/* </BasePopup> */}
          </div>
        </div>
      </BrowserRouter>
    </PubNubProvider>
  );
};
