import React from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign-drawer.scss';
import { DrawerWrapperNew } from '@zonofi/ui-components';
import { useCreateCampaign } from './hooks/useCreateCampaign';

interface CreateCampaignDrawerProps {
  open: boolean;
  onClose: () => void;
}

export interface createCampaignDataProps {}

const campaignInitialState: createCampaignDataProps = {};

export const CreateCampaignDrawer: React.FC<CreateCampaignDrawerProps> = ({
  open,
  onClose,
}) => {
  const [campaignData, setCampaignData] =
    React.useState<createCampaignDataProps>(campaignInitialState);
  const { currentStep, steps, setCurrentStep } = useCreateCampaign();

  const onCloseActionDrawer = () => {
    onClose();
  };

  const onChange = (key: string, val: any) => {
    setCampaignData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };
  return (
    <DrawerWrapperNew
      width="800px"
      open={open}
      onClose={onCloseActionDrawer}
      variant="default"
    >
      <div className="create-campaign-drawer">
        <CampaignHeader
          currentStep={currentStep}
          steps={steps}
          onClick={() => setCurrentStep(steps[steps.indexOf(currentStep) - 1])}
        />
        <Campaign currentStep={currentStep} />
        <CampaignFooter
          currentStep={currentStep}
          onClick={() => setCurrentStep(steps[steps.indexOf(currentStep) + 1])}
        />
      </div>
    </DrawerWrapperNew>
  );
};
