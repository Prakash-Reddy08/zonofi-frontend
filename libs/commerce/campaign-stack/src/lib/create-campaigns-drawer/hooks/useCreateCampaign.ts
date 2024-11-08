import {
  getWorkspace,
  useAppSelector,
  useCreateCampaignMutation,
  useUpdateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';

const steps = ['Details', 'Products', 'Customers'];
interface CreareCampaignProps {
  campaignData: CampaignDataProps;
  setSuccessModal: (val: boolean) => void;
}
export const useCreateCampaign = (props: CreareCampaignProps) => {
  const { campaignData, setSuccessModal } = props;
  const workspace = useAppSelector(getWorkspace);
  const [currentStep, setCurrentStep] = useState(steps[0]);
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();

  const base64ToFile = (dataURI: string, fileName: string) => {
    const base64String = dataURI.split(',')[1];
    const binaryString = window.atob(base64String);
    const len = binaryString.length;
    const byteArray = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([byteArray], { type: 'image/png' });
    const filename = fileName.replace(/\.[^/.]+$/, '') + '.png';
    return new File([blob], filename, { type: 'image/png' });
  };

  const onClickPublish = () => {
    const formData = new FormData();
    formData.append('name', campaignData?.campaignName);
    formData.append('description', campaignData?.campaignDescription);
    formData.append('type', campaignData?.campaignType);
    formData.append('imagesPreview', campaignData?.productView);
    formData.append('type', campaignData?.campaignType);
    formData.append('sendNow', campaignData.publishNow);
    campaignData.customersIds?.forEach((id) => {
      formData.append('customerIds[]', id);
    });
    campaignData.productsIds?.forEach((id) => {
      formData.append('productVariants[]', id);
    });

    const file = base64ToFile(
      campaignData?.uri,
      campaignData?.uploadFile?.name?.slice(0, 25) ?? 'image.png'
    );
    formData.append('files', file);
    createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      setSuccessModal(true);
    }
  }, [createCampaignResponse]);

  return {
    steps,
    currentStep,
    setCurrentStep,
    onClickPublish,
  };
};
