import { Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import {
  AgentSetupScreen,
  BuildKnowledgeScreen,
  LoginSignupScreen,
  TestAgentScreen,
  WabaSetupScreen,
} from '../screens';
import {
  AGENT_SETUP_ROUTE,
  BUILD_KNOWLEDGE_ROUTES,
  SIGNUP_ROUTES,
  TEST_AGENT_ROUTES,
  WABA_SETUP_ROUTES,
} from '@zonofi/gandalf-utilities';
import {
  authenticate,
  dispatch,
  getIsAuthenticated,
  onAuthSuccess,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

export const AppNavigator = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [searchParams] = useSearchParams();

  const encodedAuthData = searchParams.get('data');

  useEffect(() => {
    if (encodedAuthData) {
      console.log('encoded auth data : ');
      const decodedString = atob(encodedAuthData);
      const parsedData = JSON.parse(decodedString);

      dispatch(onAuthSuccess(parsedData));
      dispatch(authenticate());
    }
  }, [encodedAuthData]);

  return (
    <div className="app-container">
      {isAuthenticated ? (
        <Routes>
          <Route path={AGENT_SETUP_ROUTE.path} element={<AgentSetupScreen />} />
          {Object.values(BUILD_KNOWLEDGE_ROUTES).map((route) => (
            <Route path={route.path} element={<BuildKnowledgeScreen />} />
          ))}
          {Object.values(WABA_SETUP_ROUTES).map((route) => (
            <Route path={route.path} element={<WabaSetupScreen />} />
          ))}
          <Route
            path={WABA_SETUP_ROUTES.WABA_LOADER.path}
            element={<WabaSetupScreen />}
          />
          {Object.values(TEST_AGENT_ROUTES).map((route) => (
            <Route path={route.path} element={<TestAgentScreen />} />
          ))}
          <Route
            path="/facebook-redirect-handler"
            element={<WabaSetupScreen />}
          />
          <Route
            path="*"
            element={<Navigate to={AGENT_SETUP_ROUTE.path} replace />}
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
