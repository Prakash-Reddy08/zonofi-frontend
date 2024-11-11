import React, { useState } from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign-drawer.scss';
import { DrawerWrapperNew } from '@zonofi/ui-components';
import { useCreateCampaign } from './hooks/useCreateCampaign';
import { SuccessModal, WarningModal } from '@zonofi/shared';

interface CreateCampaignDrawerProps {
  open: boolean;
  onClose: () => void;
}

export interface CampaignDataProps {
  campaignName: string;
  campaignDescription: string;
  campaignType: string;
  productView: string;
  productsIds: string[];
  customersIds: string[];
  uri: string;
  fileError: boolean;
  uploadFile: File | undefined;
  publishNow: string;
}

const campaignInitialState: CampaignDataProps = {
  customersIds: [],
  productsIds: [],
  campaignName: '',
  campaignDescription: '',
  campaignType: 'ORDER',
  productView: 'LIST',
  uri: '',
  uploadFile: undefined,
  fileError: false,
  publishNow: '1',
};

export const CreateCampaignDrawer: React.FC<CreateCampaignDrawerProps> = ({
  open,
  onClose,
}) => {
  const [campaignData, setCampaignData] =
    React.useState<CampaignDataProps>(campaignInitialState);
  const [warningModal, setWarningModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const onCloseActionDrawer = () => {
    setCampaignData(campaignInitialState);
    setCurrentStep('Details');
    onClose();
  };
  const { currentStep, steps, setCurrentStep, onClickPublish } =
    useCreateCampaign({ campaignData, setSuccessModal });

  const onChange = (key: string, val: any) => {
    setCampaignData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  // console.log('campaignData', campaignData);
  return (
    <>
      <DrawerWrapperNew
        width="800px"
        open={open}
        onClose={() => setWarningModal(true)}
        variant="default"
      >
        <div className="create-campaign-drawer">
          <CampaignHeader
            onClose={() => setWarningModal(true)}
            currentStep={currentStep}
            steps={steps}
            onClick={() =>
              setCurrentStep(steps[steps.indexOf(currentStep) - 1])
            }
          />
          <Campaign
            currentStep={currentStep}
            campaignData={campaignData}
            onChange={onChange}
          />
          <CampaignFooter
            campaignData={campaignData}
            currentStep={currentStep}
            onClick={() =>
              setCurrentStep(steps[steps.indexOf(currentStep) + 1])
            }
            onClickPublish={() => {
              onClickPublish();
              onCloseActionDrawer();
            }}
            onChange={onChange}
          />
        </div>
      </DrawerWrapperNew>
      <WarningModal
        open={warningModal}
        onClose={() => setWarningModal(false)}
        heading="Discard Creating Campaign"
        content="All unsaved data will be lost if you discard this campaign"
        primaryButton={{
          text: 'Discard',
          onPress: () => {
            setWarningModal(false);
            onCloseActionDrawer();
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal(false),
        }}
      />
      <SuccessModal
        open={successModal}
        onClose={() => setSuccessModal(false)}
        heading={
          campaignData.publishNow === '1'
            ? 'Campaign Published'
            : 'Campaign Saved'
        }
        content={
          campaignData.publishNow === '1'
            ? 'You have successfully published campaign'
            : 'Campaign saved successfully! You can publish it from the campaign list or detailed view.'
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => setSuccessModal(false),
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setSuccessModal(false),
        }}
      />
    </>
  );
};
