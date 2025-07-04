import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { usePushNotificationService } from '@zonofi/seller-utilities';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import {
  dispatch,
  getIsAuthenticated,
  getPushNotificationToken,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updatePushNotificationToken,
  useAppSelector,
  useUpdateFCMTokenMutation,
  useGetLoggedInUserType,
  AppName,
  DevicePlatform,
  getUserId,
  getWorkspaces,
  getWorkspace,
  updateIsTourActive,
  getTourDataFromFirbase,
} from '@zonofi/seller-rtk-store';
import {
  CompanyHome,
  HomeScreenNew,
  NotificationPermissionPopUp,
  ZonoDigitalHome,
} from '@zonofi/seller-components';
import {
  getTourProgress,
  initializeUserChecklist,
  initializeUserWorkspace,
} from '@zonofi/seller-tour-stack';
import { fetchJTBDData, WelcomeModal } from '@zonofi/jtbd-3.0-stack';

declare global {
  interface Window {
    FB2: any;
    fbAsyncInit2: () => void;
  }
}

export const HomeLayout: React.FC = () => {
  const userType = useGetLoggedInUserType();
  const USER_ID = useAppSelector(getUserId);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const dataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const userId = useAppSelector(getUserId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const { getClientToken, addMessageListener } = usePushNotificationService();
  const [showRequestPopUp, setShowRequestPopUp] = useState(false);
  const [newSellerName, setNewSellerName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [openWelcomeModal, setOpenWelcomeModal] = useState<boolean>(true);

  const workspace = useAppSelector(getWorkspace);
  const workspaces = useAppSelector(getWorkspaces);

  addMessageListener(globalThis.sellerFirebaseMessaging);

  const allStepsCompleted = useMemo(() => {
    console.log('dataFromFirebase: ', dataFromFirebase);
    const temp = [...dataFromFirebase];
    if (temp && temp?.length !== 0) {
      return (
        temp
          ?.sort((a, b) => a?.order - b?.order)
          ?.filter((i) => i?.status === 'completed')?.length ===
        dataFromFirebase.length
      );
    }
    return false;
  }, [dataFromFirebase]);

  const showHomeScreenTour = useMemo(() => {
    if (workspace && workspaces && USER_ID) {
      console.log('workspaces response : ', workspace);
      setNewSellerName(workspace?.spaceName);
      if (
        workspaces?.[0]?.isSelfService &&
        workspaces?.[0]?.isSellerTeamOwner &&
        !allStepsCompleted &&
        isAuthenticated
      ) {
        return true;
      }
    }
    return false;
  }, [workspace, workspaces, USER_ID, allStepsCompleted, isAuthenticated]);

  const updateToken = async () => {
    const clientToken = await getClientToken(
      globalThis.sellerFirebaseMessaging
    );
    if (clientToken !== null) {
      dispatch(updatePushNotificationToken(clientToken));
      updateFCMToken({
        appName: AppName.SELLER,
        token: clientToken,
        userId: userId,
        devicePlatform: DevicePlatform.WEB,
        sellerWorkspaceId: workspaceId,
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
    if (isAuthenticated && pushNotificationToken === '') {
      if (Notification.permission === 'default') {
        setShowRequestPopUp(true);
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

  useEffect(() => {
    if (['principal', 'cfa'].includes(userType)) {
      const fetchData = async () => {
        try {
          await initializeUserChecklist(userId);
          await initializeUserWorkspace(userId);
          fetchJTBDData().then((data) => {
            console.log('JTBD Data:', data);
          });
          setIsLoading(false);
          getTourProgress();
        } catch (error) {
          console.error('Error fetching data:', error);
          setIsLoading(false);
          getTourProgress();
          fetchJTBDData().then((data) => {
            console.log('JTBD Data:', data);
          });
        }
      };

      fetchData();
      console.log('making tour false in useChecklistCard for home-screen');
      dispatch(updateIsTourActive(false));
    }
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {
        userType === 'distributor' ? (
          <ZonoDigitalHome />
        ) : (
          // showHomeScreenTour ? (
          //   <HomeScreenNew newSellerName={newSellerName} isLoading={isLoading} />
          // ) : (
          <>
            {openWelcomeModal && (
              <WelcomeModal
                onClose={() => {
                  setOpenWelcomeModal(false);
                }}
              />
            )}
            <CompanyHome />
          </>
        )
        // )
      }
      <NotificationPermissionPopUp
        show={showRequestPopUp}
        onDeny={() => setShowRequestPopUp(false)}
        onAllow={onAllow}
      />
    </Suspense>
  );
};
