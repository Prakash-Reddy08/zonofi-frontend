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
  getWorkspace,
  logOut,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';

export const useAgentSetupScreen = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const [logoutApi] = useLogoutMutation();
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
        btnText: 'Train the Agent',
        isSelected: selectedStep === 1,
        isCompleted: false,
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
        heading: 'Test and Deploy Agent',
        description:
          'Before you activate agents for your customers, you can test it internally. It also helps you identify any obvious gaps in your training content.',
        btnText: 'Test the Agent',
        isSelected: selectedStep === 2,
        isCompleted: false,
        image: PNGS.TestAndDeploy,
        onBtnClick: () => {
          navigate(TEST_AGENT_ROUTES.TEST_AGENT.path);
        },
        onStepClick: () => onStepClick(2),
      },
      {
        stepNo: 3,
        totalTasks: 4,
        completedTasks: 0,
        heading: 'Provide Access to WhatsApp API’s',
        description:
          'Enable WhatsApp Business integration to provide 24/7 automated customer service',
        btnText: 'Setup Access',
        isSelected: selectedStep === 3,
        isCompleted: false,
        image: PNGS.Whatsapp,
        onBtnClick: () => {
          navigate(WABA_SETUP_ROUTES.WABA_REQUIREMENTS.path);
        },
        onStepClick: () => onStepClick(3),
      },
      {
        stepNo: 4,
        totalTasks: 4,
        completedTasks: 0,
        heading: 'Announce your Business',
        description:
          'Enable WhatsApp Business integration to provide 24/7 automated customer service',
        btnText: 'Announce',
        isSelected: selectedStep === 4,
        isCompleted: false,
        image: PNGS.Announce,
        onBtnClick: () => {},
        onStepClick: () => onStepClick(4),
      },
    ];
  }, [selectedStep]);

  const logoutUser = () => {
    logoutApi();
    dispatch(logOut());
  };

  const onStepClick = (step: number) => {
    setSelectedStep(step);
  };

  useEffect(() => {
    fetchWorkspacesReq();
  }, []);

  useEffect(() => {
    if (fetchWorkspacesRes?.isSuccess && fetchWorkspacesRes?.data) {
      dispatch(authenticate());
    }
  }, [fetchWorkspacesRes]);

  return {
    firmName: workspace?.businessDetails?.companyName || '',
    logoutUser,
    selectedStep,
    setSelectedStep,
    stepsObjects,
  };
};
