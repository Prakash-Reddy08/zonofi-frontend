import { useMemo, useState } from 'react';
import { StepObject } from './interface';
import { useNavigate } from 'react-router-dom';
import { PNGS } from '../assets';

export const useAgentSetupScreen = () => {
  const navigate = useNavigate();
  const [selectedStep, setSelectedStep] = useState<number>(1);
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
          navigate('/buildKnowledge');
        },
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
        onBtnClick: () => {},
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
          navigate('/wabaSetup');
        },
      },
      {
        stepNo: 4,
        totalTasks: 4,
        completedTasks: 0,
        heading: 'Announce your Business',
        description:
          'Enable WhatsApp Business integration to provide 24/7 automated customer service',
        btnText: 'Setup Access',
        isSelected: selectedStep === 4,
        isCompleted: false,
        image: PNGS.Announce,
        onBtnClick: () => {},
      },
    ];
  }, [selectedStep]);

  return {
    selectedStep,
    setSelectedStep,
    stepsObjects,
  };
};
