import { updateAgentFlowProgress } from '../../../components/src/agent-setup/gandalf-firebase-controller';
import { useLocation, useNavigate } from 'react-router-dom';
import { AGENT_SETUP_ROUTE, TEST_AGENT_ROUTES } from '../navigation';
import { useMemo, useState } from 'react';

export const useTestAgentScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const [showPerfomanceDialogue, setShowPerfomanceDialogue] =
    useState<boolean>(false);

  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);

  const navigateToHome = async () => {
    await updateAgentFlowProgress(2);
    navigate(AGENT_SETUP_ROUTE.path);
  };

  const navigateToTestAgent = () => {
    navigate(TEST_AGENT_ROUTES.TEST_AGENT.path);
  };

  const navigateToAgentReady = () => {
    navigate(TEST_AGENT_ROUTES.DEPLOY_AGENT.path);
  };

  return {
    navigateToAgentReady,
    navigateToHome,
    navigateToTestAgent,
    showPerfomanceDialogue,
    stepFromPath,
  };
};
