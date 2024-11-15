import React, { useState } from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign-drawer.scss';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import { useCreateCampaign } from './hooks/useCreateCampaign';
import { SuccessModal, WarningModal } from '@zonofi/shared';
import { SHARED_SVGS } from '@zonofi/shared';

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

  const onCloseSetSuccessModal=()=>{
    setSuccessModal(false)
    setCampaignData(campaignInitialState)
  }

  console.log('campaignData', campaignData);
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
            onClickPublish={async (publishedNow:string) => {
              await onClickPublish(publishedNow);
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
        onClose={() => onCloseSetSuccessModal}
        heading={
          campaignData.publishNow === '1'
            ? 'Campaign Published'
            : 'Campaign Saved as Draft'
        }
        content={
          campaignData.publishNow === '1' ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center', // or 'center' if you want centered alignment
              }}
            >
              <p
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#595959',
                  fontFamily: 'Segeo UI',
                }}
              >
                You have successfully published campaign
              </p>
              <p
                style={{
                  backgroundColor: '#EBF6FD',
                  padding: 8,
                  gap: 4,
                  fontFamily: 'Segeo UI',
                }}
              >
                {`${campaignData?.productsIds.length} products  & ${campaignData?.customersIds?.length} customers are added to this campaign`}{' '}
              </p>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center', // or 'center' if you want centered alignment
              }}
            >
              <p
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#595959',
                  fontFamily: 'Segeo UI',
                }}
              >
                Campaign saved successfully! You can publish later from the
                campaign list or detailed view
              </p>
              <p
                style={{
                  backgroundColor: '#EBF6FD',
                  padding: 8,
                  gap: 4,
                  fontFamily: 'Segeo UI',
                }}
              >
                {`${campaignData?.productsIds?.length} products  & ${campaignData?.customersIds?.length} customers are added to this campaign`}{' '}
              </p>
            </div>
          )
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => onCloseSetSuccessModal,
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => onCloseSetSuccessModal,
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      />
    </>
  );
};
