import React, { Suspense, lazy, useEffect, useState } from 'react';
import { usePushNotificationService } from '@zonofi/seller-utilities';
import {
  dispatch,
  getIsAuthenticated,
  getPushNotificationToken,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updatePushNotificationToken,
  useAppSelector,
  useUpdateFCMTokenMutation,
  useGetLoggedInUserType,
  AppName,
  DevicePlatform,
} from '@zonofi/seller-rtk-store';
import { Environment } from '@zonofi/shared';
import { NotificationPermissionPopUp } from '@zonofi/seller-components';
import { getConfigValue } from '@zonofi/common';
import Helmet from 'react-helmet';

declare global {
  interface Window {
    FB2: any;
    fbAsyncInit2: () => void;
  }
}

// const LazyLoadedDistributorHome = lazy(() =>
//   import('@zonofi/seller-components').then(({ DistributorHome }) => ({
//     default: DistributorHome,
//   }))
// );

const LazyLoadedCompanyHome = lazy(() =>
  import('@zonofi/seller-components').then(({ CompanyHome }) => ({
    default: CompanyHome,
  }))
);

// const LazyLoadedHome = lazy(() =>
//   import('@zonofi/seller-components').then(({ Home }) => ({
//     default: Home,
//   }))
// );

const LazyLoadedZonoDigitalHome = lazy(() =>
  import('@zonofi/seller-components').then(({ ZonoDigitalHome }) => ({
    default: ZonoDigitalHome,
  }))
);
export const HomeLayout = () => {
  const userType = useGetLoggedInUserType();
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const userData = useAppSelector(getUserData);
  const [updateFCMToken, updateFCMTokenResponse] = useUpdateFCMTokenMutation();
  const { getClientToken, addMessageListener } = usePushNotificationService();
  const [showRequestPopUp, setShowRequestPopUp] = useState(false);

  addMessageListener(globalThis.sellerFirebaseMessaging);

  const updateToken = async () => {
    const clientToken = await getClientToken(
      globalThis.sellerFirebaseMessaging
    );
    if (clientToken !== null) {
      dispatch(updatePushNotificationToken(clientToken));
      updateFCMToken({
        appName: AppName.SELLER,
        token: clientToken,
        userId: userData?.id,
        devicePlatform: DevicePlatform.WEB,
        sellerWorkspaceId: workspaceId,
        // userType === 'distributor'
        //   ? selectedPrincipal?.principalWorkspaceId
        //   : workspaceId,
      });
    }
  };

  const onAllow = () => {
    setShowRequestPopUp(false);
    Notification.requestPermission().then((permission) => {
      if (permission === 'granted') {
        updateToken();
      }
    });
  };

  useEffect(() => {
    if (isZonoDigital && isAuthenticated && pushNotificationToken === '') {
      if (Notification.permission === 'default') {
        setShowRequestPopUp(true);
        // Notification.requestPermission().then(async (permission) => {
        //   if (permission === 'granted') {
        //     updateToken();
        //   }
        // });
      } else if (Notification.permission === 'granted') {
        updateToken();
      }
    }
  }, []);

  useEffect(() => {
    if (Notification.permission === 'granted') {
      updateToken();
    }
  }, [selectedPrincipal]);

  const podEnv = getConfigValue('ENV');

  const title = 'Zotok Campaign';
  const description = 'Description about Campaign';
  const imageUrl = '	https://www.zotok.ai/HomePageSlider/Slide_01.png';
  const urlll = 'https://google.com';

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const shareOnFacebook = () => {
    //@ts-ignore
    window.FB.login(
      (response) => {
        if (response.authResponse) {
          console.log('Logged in!', response);
          // After successful login, proceed to post
          postToFeedWithLink();
        } else {
          console.log('User cancelled login or did not fully authorize.');
        }
      },
      { scope: 'publish_to_groups,pages_manage_posts' }
    );
  };

  const postToFeedWithLink = () => {
    const link = 'https://app-qa.zono.digital/admin/thread'; // Replace with the actual URL containing Open Graph tags
    const message = 'Check out this amazing content!'; // Custom message to be included with the post
    //@ts-ignore
    window.FB.api('/me/feed', 'POST', { link, message }, (response) => {
      if (response && !response.error) {
        console.log('Post successfully created:', response);
      } else {
        console.error('Error posting to feed:', response.error);
      }
    });
  };

  // const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
  //   urlll
  // )}&quote=${encodeURIComponent(description)}`;
  // window.open(shareUrl, '_blank', 'width=600,height=400');
  // };

  // useEffect(() => {
  //   if (!window.FB2) {
  //     ((d: Document, s: string, id: string) => {
  //       const fjs = d.getElementsByTagName(s)[0] as HTMLScriptElement | null;
  //       if (d.getElementById(id)) return;
  //       console.log('sdk useCase');
  //       const js = d.createElement(s) as HTMLScriptElement;
  //       js.id = id;
  //       js.src = 'https://connect.facebook.net/en_US/sdk.js';

  //       // Ensure fjs and its parentNode are non-null before inserting the new script
  //       if (fjs && fjs.parentNode) {
  //         fjs.parentNode.insertBefore(js, fjs);
  //       }
  //     })(document, 'script', 'facebook-jssdk');
  //   }
  //   // window.fbAsyncInit = function () {
  //   //   window.FB.init({
  //   //     appId: '344418548727963', // Replace with your Facebook App ID
  //   //     autoLogAppEvents: true,
  //   //     xfbml: true,
  //   //     version: 'v10.0',
  //   //   });
  //   // };

  //   window.fbAsyncInit2 = function () {
  //     window.FB2.init({
  //       appId: '344418548727963', // Replace with your Facebook App ID
  //       autoLogAppEvents: true,
  //       xfbml: true,
  //       version: 'v10.0',
  //     });
  //   };
  // }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      

      {userType === 'distributor' ? (
        <LazyLoadedZonoDigitalHome />
      ) : (
        <LazyLoadedCompanyHome />
      )}
      <NotificationPermissionPopUp
        show={showRequestPopUp}
        onDeny={() => setShowRequestPopUp(false)}
        onAllow={onAllow}
      />
    </Suspense>
  );
};
