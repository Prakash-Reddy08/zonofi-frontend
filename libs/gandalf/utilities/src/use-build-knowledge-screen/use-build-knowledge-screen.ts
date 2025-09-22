import { useCallback, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AGENT_SETUP_ROUTE,
  BUILD_KNOWLEDGE_ROUTES,
  TEST_AGENT_ROUTES,
} from '../navigation';
import { updateAgentFlowProgress } from '../gandalf-firebase-controller';
// import { TrackEventType, finService } from '@zonofi/seller-rtk-store';

export const useBuildKnowledgeScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const [s3Keys, setS3Keys] = useState<string[]>([]);

  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);

  const calculateCompletionPercentage = useCallback(() => {
    const totalSteps = 3;
    let completedSteps = 0;
    switch (stepFromPath) {
      case 'uploadKnowledge':
        completedSteps = 1;
        break;
      case 'agentTraining':
        completedSteps = 2;
        break;
      case 'agentReady':
        completedSteps = 3;
        break;
      default:
        break;
    }
    const res = Math.floor((completedSteps / totalSteps) * 100);
    if (typeof res === 'number') {
      return res;
    }
    return 0;
  }, [stepFromPath]);

  const updateS3Keys = (keys: string[]) => {
    setS3Keys(keys);
  };

  const navigateToHome = async () => {
    navigate(AGENT_SETUP_ROUTE.path);
  };

  const onAgentSuccess = () => {
    navigate(BUILD_KNOWLEDGE_ROUTES.AGENT_READY.path);
  };

  const navigateToTestAgent = async () => {
    // finService.trackEvent(TrackEventType.SIGNUP_ONBOARDING_STARTED);
    console.log('updating agent flow progress');
    navigate(TEST_AGENT_ROUTES.TEST_AGENT.path);
  };

  return {
    calculateCompletionPercentage,
    navigateToHome,
    navigateToTestAgent,
    onAgentSuccess,
    s3Keys,
    stepFromPath,
    updateS3Keys,
  };
};
