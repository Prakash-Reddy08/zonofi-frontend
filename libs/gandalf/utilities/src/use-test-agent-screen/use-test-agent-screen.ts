import { updateAgentFlowProgress } from '../gandalf-firebase-controller';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AGENT_SETUP_ROUTE,
  TEST_AGENT_ROUTES,
  WABA_SETUP_ROUTES,
} from '../navigation';
import { useCallback, useMemo } from 'react';
import { TrackEventType } from '@zonofi/seller-rtk-store';
// @ts-expect-error - finService is exported from JavaScript file
import { finService } from '@zonofi/seller-rtk-store';

export const useTestAgentScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);

  const calculateCompletionPercentage = useCallback(() => {
    const totalSteps = 5;
    let completedSteps = 0;
    switch (stepFromPath) {
      case 'upgradeKnowledge':
        completedSteps = 2;
        break;
      case 'agentTraining':
        completedSteps = 3;
        break;
      case 'agentReady':
        completedSteps = 4;
        break;
      case 'deployAgent':
        completedSteps = 5;
        break;
      default:
        completedSteps = 1;
        break;
    }
    const res = Math.floor((completedSteps / totalSteps) * 100);
    if (typeof res === 'number') {
      return res;
    }
    return 0;
  }, [stepFromPath]);

  const deployAgentClick = async () => {
    await updateAgentFlowProgress(2);
    navigate(WABA_SETUP_ROUTES.DEPLOY_AGENT_BOT_ADVANTAGES.path);
  };

  const navigateToHome = () => {
    navigate(AGENT_SETUP_ROUTE.path);
  };

  const navigateToTestAgent = () => {
    // finService.trackEvent(TrackEventType.SIGNUP_ONBOARDING_STARTED);
    navigate(TEST_AGENT_ROUTES.TEST_AGENT.path);
  };

  const navigateToAgentReady = () => {
    finService.trackEvent(TrackEventType.SIGNUP_TESTED_KNOWLEDGE);
    navigate(TEST_AGENT_ROUTES.DEPLOY_AGENT.path);
  };

  return {
    calculateCompletionPercentage,
    deployAgentClick,
    navigateToAgentReady,
    navigateToHome,
    navigateToTestAgent,
    stepFromPath,
  };
};
