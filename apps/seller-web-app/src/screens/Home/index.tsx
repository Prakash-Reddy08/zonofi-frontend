import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { usePushNotificationService } from '@zonofi/seller-utilities';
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
  updateIsJTBDTourActive,
  getTourDataFromFirbase,
  getJTBDDataFromFirebase,
  JTBDTourData,
  useFetchEventsMutation,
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
  fetchJTBDData,
} from '@zonofi/seller-tour-stack';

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
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);

  const userId = useAppSelector(getUserId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const { getClientToken, addMessageListener } = usePushNotificationService();
  const [showRequestPopUp, setShowRequestPopUp] = useState(false);
  const [newSellerName, setNewSellerName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);
  const [isJtbd3Completed, setIsJtbd3Completed] = useState<boolean>(false);

  const workspace = useAppSelector(getWorkspace);
  const workspaces = useAppSelector(getWorkspaces);
  const [fetchEventsReq, fetchEventsRes] = useFetchEventsMutation();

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

  const events = useMemo(
    () =>
      jtbdData?.groups?.flatMap((group) =>
        group?.items?.map((item) => item?.event)
      ),
    [jtbdData]
  );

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
    const data = jtbdDataFromFirebase?.[0];
    const jtbdData = {
      title: data?.title,
      groups: data?.groups?.map((group) => {
        return {
          title: group?.title,
          order: group?.order,
          items: group?.items?.map((item) => {
            return {
              title: item?.title,
              event: item?.event,
              order: item?.order,
              stepId: item?.stepId,
              tooltipConfig: item?.tooltipConfig,
              navigateUrl: item?.navigateUrl,
            };
          }),
        };
      }),
    };
    setJtbdData(jtbdData);
  }, [jtbdDataFromFirebase]);

  useEffect(() => {
    fetchEventsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        events: events,
      },
    });
  }, [events]);

  useEffect(() => {
    if (fetchEventsRes?.isSuccess && fetchEventsRes?.data) {
      const eventSet = new Set(fetchEventsRes?.data?.map((res) => res.event));
      const validEvents = events?.filter((event) => event != null) || [];
      const allPresent = validEvents.every((expectedEvent) =>
        eventSet.has(expectedEvent)
      );
      setIsJtbd3Completed(allPresent);
    }
  }, [events, fetchEventsRes]);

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
          fetchJTBDData();
          setIsLoading(false);
          console.log('fetching data for tour from firebase');
          getTourProgress();
        } catch (error) {
          console.error('Error fetching data:', error);
          setIsLoading(false);
          getTourProgress();
          fetchJTBDData();
        }
      };

      fetchData();
      console.log('making tour false in useChecklistCard for home-screen');
      dispatch(updateIsJTBDTourActive(false));
    }
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {userType === 'distributor' ? (
        <ZonoDigitalHome />
      ) : showHomeScreenTour ? (
        <HomeScreenNew newSellerName={newSellerName} isLoading={isLoading} />
      ) : (
        <CompanyHome />
      )}
      <NotificationPermissionPopUp
        show={showRequestPopUp}
        onDeny={() => setShowRequestPopUp(false)}
        onAllow={onAllow}
      />
    </Suspense>
  );
};
