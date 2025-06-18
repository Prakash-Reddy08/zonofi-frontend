import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AGENT_SETUP_ROUTE, BUILD_KNOWLEDGE_ROUTES } from '../navigation';

export const useBuildKnowledgeScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const [s3Keys, setS3Keys] = useState<string[]>([]);

  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);

  const updateS3Keys = (keys: string[]) => {
    setS3Keys(keys);
  };

  const navigateToHome = () => {
    navigate(AGENT_SETUP_ROUTE.path);
  };

  const onAgentSuccess = () => {
    navigate(BUILD_KNOWLEDGE_ROUTES.AGENT_READY.path);
  };

  const navigateToTestAgent = () => {
    navigate('/testAgent');
  };

  return {
    navigateToHome,
    navigateToTestAgent,
    onAgentSuccess,
    s3Keys,
    stepFromPath,
    updateS3Keys,
  };
};
