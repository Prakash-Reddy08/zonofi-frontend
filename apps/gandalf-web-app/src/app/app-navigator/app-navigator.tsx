import {
  Routes,
  Route,
  Navigate,
  useSearchParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import {
  BuildKnowledgeScreen,
  LoginSignupScreen,
  RetrainAgentScreen,
  SignupHomeScreen,
  SignupLaunchScreen,
  SignupOnboardingScreen,
  TestAgentScreen,
  WabaSetupScreen,
} from '../screens';
import { usePreviousPath } from './use-previous-path';
import {
  AGENT_SETUP_ROUTE,
  BUILD_KNOWLEDGE_ROUTES,
  SIGNUP_ONBOARDING,
  SIGNUP_ROUTES,
  TEST_AGENT_ROUTES,
  WABA_SETUP_ROUTES,
} from '@zonofi/gandalf-utilities';
import React from 'react';
import {
  getIsAuthenticated,
  useAppSelector,
  onAuthSuccess,
  authenticate,
  dispatch,
  useLazyGetUserChannelGroupsQuery,
  getWorkspaceId,
  getUserId,
  finService,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { ViewSampleFileScreen } from '../screens/view-sample-file-screen/view-sample-file-screen';
import { JTBDTourController } from '@zonofi/gandalf-components';

export const AppNavigator = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [searchParams] = useSearchParams();
  const encodedAuthData = searchParams.get('data');
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserId);
  const location = useLocation();
  const previousPath = usePreviousPath();

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  React.useEffect(() => {
    if (encodedAuthData) {
      const decodedString = atob(encodedAuthData);
      const parsedData = JSON.parse(decodedString);

      dispatch(onAuthSuccess(parsedData));
      dispatch(authenticate());
      navigate(AGENT_SETUP_ROUTE.path);
    }
  }, [encodedAuthData]);

  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();

  React.useEffect(() => {
    if (workspaceId) {
      getUserChannelGroups({ sellerWorkspaceId: workspaceId });
    }
  }, [workspaceId]);

  React.useEffect(() => {
    if (
      isAuthenticated &&
      location.pathname === SIGNUP_ONBOARDING.TEST_AGENT.path &&
      previousPath !== SIGNUP_ONBOARDING.TEST_AGENT.path
    ) {
      finService.trackEvent(TrackEventType.SIGNUP_ONBOARDING_STARTED);
    }
  }, [isAuthenticated, location.pathname]);

  return (
    <PubNubProvider client={pubnub}>
      <div className="app-container">
        {isAuthenticated ? (
          <Routes>
            <Route
              path={SIGNUP_ONBOARDING.TEST_AGENT.path}
              element={<SignupOnboardingScreen />}
            />
            <Route
              path={SIGNUP_ONBOARDING.RETRAIN_AGENT.path}
              element={<RetrainAgentScreen />}
            />
            <Route
              path={SIGNUP_ONBOARDING.VIEW_SAMPLE_FILE.path}
              element={<ViewSampleFileScreen />}
            />
            <Route
              path={SIGNUP_ONBOARDING.SIGNUP_LAUNCH.path}
              element={<SignupLaunchScreen />}
            />
            <Route
              path={SIGNUP_ONBOARDING.SIGNUP_HOME.path}
              element={<SignupHomeScreen />}
            />
            {/* <Route path={AGENT_SETUP_ROUTE.path} element={<AgentSetupScreen />} /> */}

            {Object.values(BUILD_KNOWLEDGE_ROUTES).map((route) => (
              <Route path={route.path} element={<BuildKnowledgeScreen />} />
            ))}
            {Object.values(WABA_SETUP_ROUTES).map((route) => (
              <Route path={route.path} element={<WabaSetupScreen />} />
            ))}
            {Object.values(TEST_AGENT_ROUTES).map((route) => (
              <Route path={route.path} element={<TestAgentScreen />} />
            ))}
            <Route
              path="/facebook-redirect-handler"
              element={<WabaSetupScreen />}
            />
            <Route
              path="*"
              element={
                <Navigate to={SIGNUP_ONBOARDING.TEST_AGENT.path} replace />
              }
            />
          </Routes>
        ) : (
          <Routes>
            {Object.values(SIGNUP_ROUTES).map((route) => (
              <Route path={route.path} element={<LoginSignupScreen />} />
            ))}
            <Route
              path="/facebook-redirect-handler"
              element={<WabaSetupScreen />}
            />
            <Route path="/get-started" element={<LoginSignupScreen />} />
            <Route path="*" element={<Navigate to="/get-started" replace />} />
          </Routes>
        )}
        {/* <JTBDTourController /> */}
      </div>
    </PubNubProvider>
  );
};
