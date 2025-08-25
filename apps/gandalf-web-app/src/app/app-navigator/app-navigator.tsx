import {
  Routes,
  Route,
  Navigate,
  useSearchParams,
  useNavigate,
} from 'react-router-dom';
import {
  AgentSetupScreen,
  BuildKnowledgeScreen,
  LoginSignupScreen,
  RetrainAgentScreen,
  SignupOnboardingScreen,
  TestAgentScreen,
  WabaSetupScreen,
} from '../screens';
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
} from '@zonofi/seller-rtk-store';
import { usePubnubListener } from '@zonofi/chats-common/hooks/pubnub-listener';

export const AppNavigator = () => {
  usePubnubListener();
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [searchParams] = useSearchParams();
  const encodedAuthData = searchParams.get('data');
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);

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
  return (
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
    </div>
  );
};
