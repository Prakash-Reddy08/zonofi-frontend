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
} from '@zonofi/zono-money-store';
import {
  CatalogueView,
  defaultDateRangeValue,
  SESSION,
} from '@zonofi/seller-hub';
import { useFirebasePushNotifications } from './firebase-push-notifications';
import {
  i18nService,
  SupportedCurrency,
  SupportedLanguage,
} from '@zonofi/i18n';

/**
 * App Initialization – Step-based flow
 *
 * STEP 1: One-shot URL-based auth (token, ids)
 * STEP 2: Resolve workspace & permissions
 * STEP 3: Cleanup auth query params
 * STEP 4: Global side-effects (orientation, unload, i18n)
 *
 */

export const useAppInitialization = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const token = useAppSelector(getToken);
  const workspaceDetails = useAppSelector(getWorkspace);
  const workspaceId = workspaceDetails?.id ?? '';

  const [fetchWorkspaces, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getConfigAPI] = useGetConfigDetailsMutation();
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();

  const originalUrlPath = useRef<string | null>(null);
  const handledUrlTokenRef = useRef<string | null>(null);
  const [shouldCleanupParams, setShouldCleanupParams] = useState(false);

  // Initialize Firebase Push Notifications
  useFirebasePushNotifications();

  // ---------- STEP 0: ENTRY SOURCE (ONE-SHOT) ----------

  useEffect(() => {
    // Already initialized → do nothing
    if (sessionStorage.getItem(SESSION.ENTRY_SOURCE_KEY)) return;

    const source = searchParams.get('source');
    const isExternal = source === 'external';

    sessionStorage.setItem(
      SESSION.ENTRY_SOURCE_KEY,
      isExternal ? 'external' : 'internal'
    );

    // Clean URL (important!)
    if (source) {
      const params = new URLSearchParams(searchParams);
      params.delete('source');

      navigate(
        {
          pathname: location.pathname,
          search: params.toString(),
        },
        { replace: true }
      );
    }
  }, [searchParams, navigate, location.pathname]);

  // ---------- STEP 1: URL AUTH CONTEXT (ONE-SHOT) ----------

  const queryContext = {
    token: searchParams.get('token'),
    sellerWorkspaceId: searchParams.get('sellerWorkspaceId'),
    teamMemberId: searchParams.get('teamMemberId'),
    customerId: searchParams.get('customerId'),
  };

  useEffect(() => {
    if (!queryContext.token) return;

    // Prevent re-processing same URL token
    if (handledUrlTokenRef.current === queryContext.token) return;
    handledUrlTokenRef.current = queryContext.token;

    originalUrlPath.current = location.pathname;

    dispatch(logOut());
    dispatch(OnGuestUserAuthenticated(queryContext.token));
    setShouldCleanupParams(true);
  }, [queryContext.token, location.pathname]);

  useEffect(() => {
    if (queryContext.teamMemberId) {
      dispatch(updateTeamMemberId(queryContext.teamMemberId));
    }

    if (queryContext.customerId) {
      dispatch(updateCustomerId(queryContext.customerId));
    }
  }, [queryContext.teamMemberId, queryContext.customerId]);

  // ---------- RESET URL-AUTH STATE ON LOGOUT / TOKEN LOSS ----------

  useEffect(() => {
    if (!token) {
      handledUrlTokenRef.current = null;
      setShouldCleanupParams(false);
    }
  }, [token]);

  // ---------- STEP 2: WORKSPACE RESOLUTION ----------

  const resolveWorkspace = useCallback(async () => {
    const workspaces = await fetchWorkspaces().unwrap();
    if (!workspaces || isEmpty(workspaces)) return;

    const currentWorkspace =
      workspaces.find((w) => w.id === queryContext.sellerWorkspaceId) ??
      workspaces[0];

    dispatch(updateWorkspace(currentWorkspace));
    dispatch(updateWorkspaces(workspaces));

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
    } catch (err) {
      console.error('Failed to fetch catalog config', err);
    }

    try {
      const permissions = await getUserPermissionsReq().unwrap();
      if (!isEmpty(permissions)) {
        dispatch(updateUserPermissions(permissions));
      }
    } catch (err) {
      console.error('Failed to fetch user permissions', err);
    }

    dispatch(authenticate());
  }, [
    fetchWorkspaces,
    getConfigAPI,
    getUserPermissionsReq,
    queryContext.sellerWorkspaceId,
  ]);

  useEffect(() => {
    if (token && isAuthenticated && !workspaceId) {
      resolveWorkspace();
    }
  }, [token, isAuthenticated, workspaceId, resolveWorkspace]);

  // ---------- STEP 3: CLEANUP AUTH PARAMS ----------

  useEffect(() => {
    if (!shouldCleanupParams || !isAuthenticated || !workspaceId) return;

    const params = new URLSearchParams(searchParams);
    params.delete('token');
    params.delete('sellerWorkspaceId');

    if (originalUrlPath.current) {
      navigate(`${originalUrlPath.current}?${params.toString()}`, {
        replace: true,
      });
    }

    setShouldCleanupParams(false);
  }, [
    shouldCleanupParams,
    isAuthenticated,
    workspaceId,
    navigate,
    searchParams,
  ]);

  // ---------- STEP 4: GLOBAL SIDE EFFECTS ----------

  useEffect(() => {
    const handleOrientationChange = () => {
      const raw =
        window.screen.orientation?.type || ScreenOrientationType.PORTRAIT;

      dispatch(
        updateScreenOrientation(
          raw.includes('landscape')
            ? ScreenOrientationType.LANDSCAPE
            : ScreenOrientationType.PORTRAIT
        )
      );
    };

    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);
    handleOrientationChange();

    return () => {
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.removeEventListener('resize', handleOrientationChange);
    };
  }, []);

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
    if (!workspaceDetails) return;

    i18nService.updateConfig({
      currency: workspaceDetails.defaultCurrencyCode as SupportedCurrency,
      language: workspaceDetails.isoLanguageCode as SupportedLanguage,
      timezone: workspaceDetails.timeZone,
    });
  }, [workspaceDetails]);

  return {
    isLoading:
      fetchWorkspacesRes.isLoading || (isAuthenticated && isEmpty(workspaceId)),
    originalUrlPath: originalUrlPath.current,
  };
};
