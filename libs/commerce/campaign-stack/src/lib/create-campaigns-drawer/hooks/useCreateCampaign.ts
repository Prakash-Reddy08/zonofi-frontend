import {
  CampaignActionType,
  getWorkspace,
  useAppSelector,
  useCreateCampaignMutation,
  useUpdateCampaignMutation,
  useLazyGetCampaignDetailsQuery,
  useLazyGetCampaignCustomersQuery,
  useGetCampaignProductsMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { useNavigate, useSearchParams } from 'react-router-dom';
import _ from 'lodash';

const steps = ['Details', 'Products', 'Customers'];
interface CreareCampaignProps {
  actionType: CampaignActionType;
  onClose: () => void;
  open: boolean;
  setRecentAddedCustomerIds?: (ids: string[]) => void;
}

interface fileData {
  uri: string;
  type: string;
  data: any;
}

const campaignInitialState: CampaignDataProps = {
  customersIds: [],
  productsIds: [],
  assignedCustomerIds: [],
  assignedProductIds: [],
  campaignName: '',
  campaignDescription: '',
  campaignType: 'ORDER',
  productView: 'LIST',
  uri: '',
  imageUri: '',
  uploadFile: undefined,
  fileError: false,
  publishNow: false,
};

export const useCreateCampaign = (props: CreareCampaignProps) => {
  const { onClose, actionType, open, setRecentAddedCustomerIds } = props;
  const workspace = useAppSelector(getWorkspace);
  const [currentStep, setCurrentStep] = useState<string>();
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);
  const [warningModal, setWarningModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });
  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const navigate = useNavigate();

  const getCustomerList = () => {
    fetchCampaignCustomer({
      id: params?.get('id') || '',
      workspaceId: workspace.id,
      pageNo: 1,
      pageSize: 2000,
      sellerWorkspaceId: workspace.id,
    });
  };

  const getProductList = () => {
    fetchCampaignProduct({
      campaignId: params?.get('id') || '',
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
    });
  };

  const onCloseActionDrawer = () => {
    if (actionType === CampaignActionType.CREATE_CAMPAIGN) {
      setCurrentStep('Details');
    }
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
    const campaignId = params?.get('id') || '';
    getCampaign({
      workspaceId: workspace.id,
      campaignId,
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (actionType === CampaignActionType.CREATE_CAMPAIGN) {
      setCurrentStep(steps[0]);
    } else if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
      getCampaignDetails();
      setCurrentStep(steps[0]);
    } else if (actionType === CampaignActionType.CUSTOMER_EDIT) {
      setCurrentStep(steps[2]);
      getCustomerList();
    } else if (actionType === CampaignActionType.PRODUCT_EDIT) {
      setCurrentStep(steps[1]);
      getProductList();
    }
  }, [actionType, open]);

  useEffect(() => {
    if (
      campaignProductsResponse?.data?.data?.products &&
      campaignProductsResponse?.isSuccess
    ) {
      const assignedProductIds =
        campaignProductsResponse?.data?.data?.products?.map((x) =>
          x?.productVariants?.[0]?.id?.toString()
        );

      setCampaignData({ ...campaignData, assignedProductIds });
    }
  }, [campaignProductsResponse]);

  useEffect(() => {
    if (
      getCampaignDetailsResponse?.data &&
      getCampaignDetailsResponse?.isSuccess
    ) {
      const data_ = getCampaignDetailsResponse?.data?.data;
      if (data_?.source && !_.isEmpty(data_?.source)) {
        setFileUploaded(true);
      }
      setCampaignData({
        campaignName: data_?.campaignName ?? '',
        campaignDescription: data_?.description ?? '',
        campaignType: data_.type,
        productView: data_.productView,
        productsIds: [],
        customersIds: [],
        imageUri: data_?.source,
        status: data_?.status,
        fileError: false,
        publishNow: false,
      });
    }
  }, [getCampaignDetailsResponse]);

  useEffect(() => {
    if (
      campaignCustomersResponse?.data?.data?.customers &&
      campaignCustomersResponse?.isSuccess
    ) {
      const assignedCustomerIds =
        campaignCustomersResponse?.data?.data?.customers?.map(
          (x) => x?.inviteId
        );
      setCampaignData({ ...campaignData, assignedCustomerIds });
    }
  }, [campaignCustomersResponse]);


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

    if (
      actionType === CampaignActionType.CAMPAIGN_EDIT ||
      actionType === CampaignActionType.CREATE_CAMPAIGN
    ) {
      formData.append('name', campaignData?.campaignName);
      formData.append('description', campaignData?.campaignDescription);
      formData.append('type', campaignData?.campaignType);
      formData.append('imagesPreview', campaignData?.productView);
    }

    //@ts-ignore
    formData.append('sendNow', publishedNow);

    if (campaignData?.customersIds && !_.isEmpty(campaignData?.customersIds)) {
      campaignData?.assignedCustomerIds?.forEach((id) => {
        formData.append('customerIds[]', id);
      });
      campaignData.customersIds?.forEach((id) => {
        formData.append('customerIds[]', id);
      });
    }

    if (campaignData?.productsIds && !_.isEmpty(campaignData?.productsIds)) {
      campaignData?.assignedProductIds?.forEach((id) => {
        formData.append('productVariants[]', id);
      });
      campaignData?.productsIds?.forEach((id) => {
        formData.append('productVariants[]', id);
      });
    }

    if (!(actionType === CampaignActionType.CREATE_CAMPAIGN)) {
      formData.append('id', params?.get('id') || '');
    }

    if (campaignData?.uploadFile) {
      const file = base64ToFile(
        campaignData?.uri ?? '',
        campaignData?.uploadFile?.name?.slice(0, 25) ?? 'image.png'
      );

      formData.append('files', file);
    }

    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      console.log('actionType', actionType)
      if (actionType === CampaignActionType.CUSTOMER_EDIT) {
        setRecentAddedCustomerIds &&
          setRecentAddedCustomerIds(campaignData?.customersIds ?? []);
      }
      setCampaignData(campaignInitialState);
      setSuccessModal(true);
    }
  }, [createCampaignResponse]);

  return {
    steps,
    currentStep,
    setCurrentStep,
    onClickPublish,
    campaignData,
    setCampaignData,
    warningModal,
    setWarningModal,
    onCloseActionDrawer,
    onChange,
    successModal,
    setSuccessModal,
    openUploadModal,
    setOpenUploadModal,
    fileUploaded,
    setFileUploaded,
    fileData,
    setFileData,
    uploadedFileDetails,
    setUploadedFileDetails,
    campaignInitialState,
    updatedCampaignId: createCampaignResponse?.data?.data?.id ?? '',
    navigate
  };
};
