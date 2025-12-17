import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { isEmpty } from 'lodash';
import {
  dispatch,
  OnGuestUserAuthenticated,
  updateCustomerId,
  updateTeamMemberId,
  updateScreenOrientation,
  ScreenOrientationType,
  updateAppliedDateRange,
  clearSelectedItemIds,
  useAppSelector,
  getToken,
  useLazyGetWorkspaceQuery,
  updateWorkspace,
  useGetConfigDetailsMutation,
  ConfigModule,
  updateCatalogConfig,
  getIsAuthenticated,
  useLazyGetUserPermissionsQuery,
  updateUserPermissions,
  authenticate,
  clearCollectPaymentSuccess,
  clearSelectedItemsMap,
  updateWorkspaces,
  getWorkspace,
  logOut,
  getUserData,
  useLazyTripClockInHistoryQuery,
  updateClockInInfo,
  updateFieldAutomationConfig,
  useLazyTripCheckInHistoryQuery,
  updateCheckInInfo,
  updateCustomerInfo,
  Address,
  getOfflineTripEvents,
} from '@zonofi/zono-money-store';
import {
  CatalogueView,
  defaultDateRangeValue,
  useNetworkContext,
  useSyncOfflineCheckEvents,
} from '@zonofi/seller-hub';
// import { useFirebasePushNotifications } from './firebase-push-notifications';
import {
  i18nService,
  SupportedCurrency,
  SupportedLanguage,
} from '@zonofi/i18n';

export const useAppInitialization = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const token = useAppSelector(getToken);
  const workspaceDetails = useAppSelector(getWorkspace);
  const workspace = workspaceDetails?.id ?? '';
  const userData = useAppSelector(getUserData);
  const { inviteId: teamMemberId = '' } = userData;
  const offlineTripEvents = useAppSelector(getOfflineTripEvents);
  const { networkStatus: isOnline } = useNetworkContext();
  const { sync } = useSyncOfflineCheckEvents();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [fetchWorkspaces, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getConfigAPI] = useGetConfigDetailsMutation();
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const [fetchTodayCheckInHistory] = useLazyTripCheckInHistoryQuery();

  const [shouldClearParamsAfterAuth, setShouldClearParamsAfterAuth] =
    useState(false);
  const originalUrlPath = useRef<string | null>(null);

  // Initialize Firebase Push Notifications
  // useFirebasePushNotifications();

  // Extract query parameters
  const queryParams = {
    token: searchParams.get('token'),
    sellerWorkspaceId: searchParams.get('sellerWorkspaceId'),
    teamMemberId: searchParams.get('teamMemberId'),
    customerId: searchParams.get('customerId'),
  };

  const handleUserAuthentication = useCallback(async () => {
    try {
      const workspaces = await fetchWorkspaces().unwrap();

      if (!workspaces || isEmpty(workspaces)) return;

      const currentWorkspace =
        workspaces.find((w) => w.id === queryParams.sellerWorkspaceId) ??
        workspaces[0];

      dispatch(updateWorkspace(currentWorkspace));
      dispatch(updateWorkspaces(workspaces));
      dispatch(authenticate());

      // Fetch catalog config
      try {
        const configResponse = await getConfigAPI({
          workspaceId: currentWorkspace.id,
          module: ConfigModule.CATALOGUE,
          rollback: false,
        }).unwrap();

        dispatch(
          updateCatalogConfig(
            configResponse?.config.catalogueView ?? CatalogueView.ListView
          )
        );
      } catch (error) {
        console.error('Failed to fetch catalog config:', error);
      }

      try {
        const fieldAutomationConfig = await getConfigAPI({
          workspaceId: currentWorkspace.id,
          module: ConfigModule.FIELD_AUTOMATION,
          rollback: false,
        }).unwrap();
        const config = fieldAutomationConfig.config;
        const transformedConfig = Object.fromEntries(
          Object.entries(config).map(([key, value]) => [
            key,
            value === 'true' ? true : value === 'false' ? false : value,
          ])
        );
        dispatch(updateFieldAutomationConfig(transformedConfig));
      } catch (error) {
        console.error('Failed to fetch field automation config:', error);
      }

      // Fetch user permissions
      try {
        const permissionsResponse = await getUserPermissionsReq().unwrap();
        if (!isEmpty(permissionsResponse)) {
          dispatch(updateUserPermissions(permissionsResponse || []));
        }
      } catch (error) {
        console.error('Failed to fetch user permissions:', error);
      }
    } catch (error) {
      console.error('Failed to fetch workspaces:', error);
    }
  }, [
    queryParams.sellerWorkspaceId,
    fetchWorkspaces,
    getConfigAPI,
    getUserPermissionsReq,
  ]);

  // Handle URL parameters and authentication
  useEffect(() => {
    if (queryParams.token) {
      if (!originalUrlPath.current) {
        originalUrlPath.current = location.pathname;
      }
      dispatch(logOut());
      dispatch(OnGuestUserAuthenticated(queryParams.token));
      setShouldClearParamsAfterAuth(true);
      dispatch(authenticate());
    }

    if (queryParams.teamMemberId) {
      dispatch(updateTeamMemberId(queryParams.teamMemberId));
    }

    if (queryParams.customerId) {
      dispatch(updateCustomerId(queryParams.customerId));
    }
  }, [
    queryParams.token,
    queryParams.teamMemberId,
    queryParams.customerId,
    location.pathname,
  ]);

  // Handle workspace authentication
  useEffect(() => {
    if (token && isAuthenticated && (!workspace || isEmpty(workspace))) {
      handleUserAuthentication();
    }
  }, [token, isAuthenticated, workspace, handleUserAuthentication]);

  // Clear parameters after authentication
  useEffect(() => {
    if (shouldClearParamsAfterAuth && isAuthenticated && !isEmpty(workspace)) {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('token');
      newParams.delete('sellerWorkspaceId');

      if (originalUrlPath.current) {
        const targetPath = `${originalUrlPath.current}?${newParams.toString()}`;
        navigate(targetPath, { replace: true });
      }
      setShouldClearParamsAfterAuth(false);
    }
  }, [
    shouldClearParamsAfterAuth,
    isAuthenticated,
    workspace,
    navigate,
    searchParams,
  ]);

  // Handle orientation changes
  useEffect(() => {
    const handleOrientationChange = () => {
      const rawOrientation =
        window.screen.orientation?.type || ScreenOrientationType.PORTRAIT;
      const normalizedOrientation = rawOrientation.includes('landscape')
        ? ScreenOrientationType.LANDSCAPE
        : ScreenOrientationType.PORTRAIT;

      dispatch(updateScreenOrientation(normalizedOrientation));
    };

    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);
    handleOrientationChange();

    return () => {
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.removeEventListener('resize', handleOrientationChange);
    };
  }, []);

  // Handle page unload cleanup
  useEffect(() => {
    const handleBeforeUnload = () => {
      dispatch(updateAppliedDateRange(defaultDateRangeValue));
      dispatch(clearSelectedItemIds());
      dispatch(clearCollectPaymentSuccess());
      dispatch(clearSelectedItemsMap());
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  useEffect(() => {
    if (workspaceDetails) {
      i18nService.updateConfig({
        currency: workspaceDetails.defaultCurrencyCode as SupportedCurrency,
        language: workspaceDetails.isoLanguageCode as SupportedLanguage,
        timezone: workspaceDetails.timeZone,
      });
    }
  }, [workspaceDetails]);

  useEffect(() => {
    if (teamMemberId && workspace) {
      fetchTodayClockInHistory({
        sellerWorkspaceId: workspace,
        teamMemberId: teamMemberId,
        isActive: true,
      })
        .unwrap()
        .then((data) => {
          const record = data?.records?.[0];
          const activity = record?.dayActivity?.[0];
          if (activity?.clockIn) {
            dispatch(
              updateClockInInfo({
                tripId: activity?.tripId,
                clockIn: activity?.clockIn,
                clockInLocation: activity?.clockInLocation,
                clockOut: activity?.clockOut,
              })
            );
          } else {
            dispatch(updateClockInInfo(undefined));
          }
        });
    }
  }, [teamMemberId, workspace]);

  useEffect(() => {
    if (workspace) {
      fetchTodayCheckInHistory({
        sellerWorkspaceId: workspace,
        isActive: true,
      })
        .unwrap()
        .then((data) => {
          const visit = data?.visits?.[0];
          if (visit?.id) {
            dispatch(
              updateCheckInInfo({
                checkInId: visit?.id,
                customerId: visit?.customerDetails?.id,
                checkInTime: visit?.checkInTime,
                checkInLocation: {
                  lat: visit?.checkInLocation?.lat,
                  lng: visit?.checkInLocation?.lng,
                  address: visit?.checkInLocation?.address,
                },
              })
            );
            dispatch(
              updateCustomerInfo({
                customerAddress: visit?.customerDetails
                  ?.physicalAddress as Address,
                customerName: visit?.customerDetails?.name,
              })
            );
          } else {
            dispatch(updateCheckInInfo(undefined));
            dispatch(updateCustomerInfo(undefined));
          }
        });
    }
  }, [workspace]);

  useEffect(() => {
    if (isOnline && offlineTripEvents.length > 0) {
      sync(offlineTripEvents);
    }
  }, [isOnline, offlineTripEvents]);

  return {
    isLoading:
      fetchWorkspacesRes.isLoading && !isAuthenticated && isEmpty(workspace),
    originalUrlPath: originalUrlPath.current,
  };
};
