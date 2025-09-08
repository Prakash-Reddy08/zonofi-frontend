import { AgentFlowOptIn } from './../../../../seller/rtk-store/src/lib/agent/model';
import { useEffect, useMemo, useState } from 'react';
import { StepObject } from './interface';
import { useNavigate } from 'react-router-dom';
import { PNGS } from '../assets';
import {
  BUILD_KNOWLEDGE_ROUTES,
  TEST_AGENT_ROUTES,
  WABA_SETUP_ROUTES,
} from '../navigation';
import {
  authenticate,
  dispatch,
  getAgentDataFromFirebase,
  getWorkspace,
  logOut,
  TrackEventType,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useLogoutMutation,
  AgentFlowStep,
} from '@zonofi/seller-rtk-store';
// @ts-expect-error - finService is exported from JavaScript file
import { finService } from '@zonofi/seller-rtk-store';
import {
  getAgentFlowProgress,
  initializeAgentFlow,
  updateOptedInstatus,
} from '../gandalf-firebase-controller';

export const useAgentSetupScreen = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const [logoutApi] = useLogoutMutation();
  const agentDataFromFirebase = useAppSelector(getAgentDataFromFirebase);
  const [fetchWorkspacesReq, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();

  const stepsObjects: StepObject[] = useMemo(() => {
    return [
      {
        stepNo: 1,
        totalTasks: 4,
        completedTasks: 0,
        heading: 'Build Knowledge',
        description:
          'Agent can learn from your catalogue, product content, and brochures. Agent will answer your customers using this knowledge.',
        btnText:
          agentDataFromFirebase?.find(
            (i): i is AgentFlowStep => 'order' in i && i?.order === 1
          )?.status === 'completed'
            ? 'Completed'
            : 'Train the Agent',
        isSelected: selectedStep === 1,
        isCompleted: !!(
          agentDataFromFirebase?.find(
            (i): i is AgentFlowStep => 'order' in i && i?.order === 1
          )?.status === 'completed'
        ),
        image: PNGS.BuildKnowledge,
        onBtnClick: () => {
          navigate(BUILD_KNOWLEDGE_ROUTES.UPLOAD_KNOWLEDGE.path);
        },
        onStepClick: () => onStepClick(1),
      },
      {
        stepNo: 2,
        totalTasks: 2,
        completedTasks: 0,
        heading: 'Test Agent',
        description:
          'Before you activate agents for your customers, you can test it internally. It also helps you identify any obvious gaps in your training content.',
        btnText:
          agentDataFromFirebase?.find(
            (i): i is AgentFlowStep => 'order' in i && i?.order === 2
          )?.status === 'completed'
            ? 'Completed'
            : 'Test the Agent',
        isSelected: selectedStep === 2,
        isCompleted: !!(
          agentDataFromFirebase?.find(
            (i): i is AgentFlowStep => 'order' in i && i?.order === 2
          )?.status === 'completed'
        ),
        image: PNGS.TestAndDeploy,
        onBtnClick: () => {
          navigate(TEST_AGENT_ROUTES.TEST_AGENT.path);
        },
        onStepClick: () => onStepClick(2),
      },
      {
        stepNo: 3,
        totalTasks: 3,
        completedTasks: 0,
        heading: 'Deploy Bot on WhatsApp',
        description:
          'Deploy the agent to start interacting with real customers on your WhatsApp Business account using the trained knowledge.',
        btnText:
          agentDataFromFirebase?.find(
            (i): i is AgentFlowStep => 'order' in i && i?.order === 3
          )?.status === 'completed'
            ? 'Deployed'
            : 'Deploy Now',
        isSelected: selectedStep === 3,
        isCompleted: !!(
          agentDataFromFirebase?.find(
            (i): i is AgentFlowStep => 'order' in i && i?.order === 3
          )?.status === 'completed'
        ),
        image: PNGS.DeployAgent,
        onBtnClick: () => {
          navigate(WABA_SETUP_ROUTES.DEPLOY_AGENT_BOT_ADVANTAGES.path);
        },
        onStepClick: () => onStepClick(3),
      },
      // {
      //   stepNo: 4,
      //   totalTasks: 4,
      //   completedTasks: 0,
      //   heading: 'Announce your Business',
      //   description:
      //     'Enable WhatsApp Business integration to provide 24/7 automated customer service',
      //   btnText:
      //     agentDataFromFirebase?.find((i): i is AgentFlowStep => 'order' in i && i?.order === 4)?.status ===
      //     'completed'
      //       ? 'Completed'
      //       : 'Announce',
      //   isSelected: selectedStep === 4,
      //   isCompleted: !!(
      //     agentDataFromFirebase?.find((i): i is AgentFlowStep => 'order' in i && i?.order === 4)?.status ===
      //     'completed'
      //   ),
      //   image: PNGS.Announce,
      //   onBtnClick: () => {},
      //   onStepClick: () => onStepClick(4),
      // },
    ];
  }, [selectedStep, agentDataFromFirebase]);

  const logoutUser = () => {
    navigate('/login');
    logoutApi();
    dispatch(logOut());
  };

  const calculateCompletionPercentage = () => {
    if (agentDataFromFirebase && agentDataFromFirebase?.length === 0) {
      return 0;
    }

    const totalSteps = agentDataFromFirebase.filter(
      (value): value is AgentFlowStep => 'status' in value
    ).length;
    const completedSteps = agentDataFromFirebase.filter(
      (value): value is AgentFlowStep =>
        'status' in value && value.status === 'completed'
    ).length;
    console.log('completed Steps : ', completedSteps);
    const res = Math.floor((completedSteps / totalSteps) * 100);
    if (typeof res === 'number') {
      return res;
    }
    return 0;
  };

  const onStepClick = (step: number) => {
    setSelectedStep(step);
  };

  useEffect(() => {
    fetchWorkspacesReq();
    finService.trackEvent(TrackEventType.SIGNUP_ONBOARDING_STARTED);
  }, []);

  useEffect(() => {
    if (fetchWorkspacesRes?.isSuccess && fetchWorkspacesRes?.data) {
      dispatch(authenticate());
      console.log(
        'fetchWorkspacesRes?.data?.[0]?.userId',
        fetchWorkspacesRes?.data?.[0]?.userId,
        'now calling initializeAgentFlow'
      );
      initializeAgentFlow(fetchWorkspacesRes?.data?.[0]?.userId);
    }
  }, [fetchWorkspacesRes]);

  useEffect(() => {
    getAgentFlowProgress();
  }, []);

  useEffect(() => {
    if (agentDataFromFirebase) {
      const wabaSetupStatus = agentDataFromFirebase.find(
        (i): i is AgentFlowStep => 'order' in i && i?.order === 3
      )?.status;

      const optedInStatus = agentDataFromFirebase.find(
        (i): i is AgentFlowOptIn => 'optedIn' in i
      )?.optedIn;
      console.log('wabaSetupStatus : ', wabaSetupStatus);
      console.log('optedInStatus : ', optedInStatus);

      if (wabaSetupStatus === 'completed' && optedInStatus === false) {
        updateOptedInstatus();
      }
    }
  }, [agentDataFromFirebase]);

  return {
    calculateCompletionPercentage,
    firmName: workspace?.businessDetails?.companyName || '',
    logoutUser,
    selectedStep,
    setSelectedStep,
    stepsObjects,
  };
};
