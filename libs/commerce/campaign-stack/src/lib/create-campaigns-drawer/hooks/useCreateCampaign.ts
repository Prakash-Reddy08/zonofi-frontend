import {
  CampaignActionType,
  getWorkspace,
  useAppSelector,
  useCreateCampaignMutation,
  useUpdateCampaignMutation,
  useLazyGetCampaignDetailsQuery
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { useSearchParams } from 'react-router-dom';

const steps = ['Details', 'Products', 'Customers'];
interface CreareCampaignProps {
  actionType: CampaignActionType;
  onClose: () => void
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
  publishNow: true,
};

export const useCreateCampaign = (props: CreareCampaignProps) => {
  const { onClose, actionType } = props;
  const workspace = useAppSelector(getWorkspace);
  const [currentStep, setCurrentStep] = useState(steps[0]);
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [getCampaign, getCampaignDetailsResponse] =
  useLazyGetCampaignDetailsQuery();

  const [campaignData, setCampaignData] = useState<CampaignDataProps>(campaignInitialState);
const [warningModal, setWarningModal] = useState(false);
const [successModal, setSuccessModal] = useState(false);
const onCloseActionDrawer = () => {
  setCurrentStep('Details');
  onClose && onClose();
};
const [params] = useSearchParams();

const onChange = (key: string, val: any) => {
  setCampaignData((prevState) => {
    return {
      ...prevState,
      [key]: val,
    };
  });
};

const getCampaignDetails = () => {
  const campaignId = params?.get('id') || ''
  getCampaign({
    workspaceId: workspace.id,
    campaignId,
    sellerWorkspaceId: workspace.id,
  });
};


useEffect(() => {
    if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
      getCampaignDetails()
    }
},[])


useEffect(() => {
    if (getCampaignDetailsResponse?.data && getCampaignDetailsResponse?.isSuccess) {
      const data_ = getCampaignDetailsResponse?.data?.data
      setCampaignData({
        campaignName:  data_?.campaignName ?? '',
        campaignDescription: data_?.description ?? '',
        campaignType:  data_.type,
        productView: data_.productView,
        productsIds: [],
        customersIds: [],
        uri: data_?.source,
        fileError: false,
        publishNow: false
      })
    }
},[getCampaignDetailsResponse])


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

  const onClickPublish = async (publishedNow: boolean) => {
    const formData = new FormData();
    formData.append('name', campaignData?.campaignName);
    formData.append('description', campaignData?.campaignDescription);
    formData.append('type', campaignData?.campaignType);
    formData.append('imagesPreview', campaignData?.productView);
    //@ts-ignore
    formData.append('sendNow', publishedNow);

    campaignData.customersIds?.forEach((id) => {
      formData.append('customerIds[]', id);
    });
    campaignData.productsIds?.forEach((id) => {
      formData.append('productVariants[]', id);
    });

    const file = base64ToFile(
      campaignData?.uri ?? '',
      campaignData?.uploadFile?.name?.slice(0, 25) ?? 'image.png'
    );
    formData.append('files', file);

    await createCampaign({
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
    campaignData,
    warningModal, 
    setWarningModal,
    onCloseActionDrawer,
    onChange,
    successModal,
    setSuccessModal
  };
};
