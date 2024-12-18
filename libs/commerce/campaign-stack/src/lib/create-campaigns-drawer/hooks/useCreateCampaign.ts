import {
  CampaignActionType,
  getWorkspace,
  useAppSelector,
  useCreateCampaignMutation,
  useUpdateCampaignMutation,
  useLazyGetCampaignDetailsQuery,
  useLazyGetCampaignCustomersQuery,
  useGetCampaignProductsMutation,
  showToast,
  dispatch,
  ErrorVariants,
  actionToastContent,
  updateActionToastData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { useNavigate, useSearchParams } from 'react-router-dom';
import _ from 'lodash';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { checkIsValidFile } from '@zonofi/common';
import { Template } from '../views/templates';
import moment from 'moment';

const steps = ['Details', 'Products', 'Customers', 'Preview'];
interface CreareCampaignProps {
  actionType: CampaignActionType;
  onClose: () => void;
  open: boolean;
  setRecentAddedCustomerIds?: (ids: string[]) => void;
  setRecentAddedProductIds?: (ids: string[]) => void;
  setIsDetailsUpdated?: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface fileData {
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
  whatsAddEnabled: false,
  messages: [],
  AddId: '',
  postId: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  productList: [],
};

export const useCreateCampaign = (props: CreareCampaignProps) => {
  const {
    onClose,
    actionType,
    open,
    setRecentAddedCustomerIds,
    setRecentAddedProductIds,
    setIsDetailsUpdated,
  } = props;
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
  const [error, setError] = useState('');
  const [base64Uri, setBase64Uri] = useState<string>('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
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
  const [selectedTemplate, setSelectedTemplate] = useState<Template>();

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

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
    setFileData({
      uri: '',
      type: '',
      data: '',
    });
  };

  const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  React.useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setFileUploaded(true);
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails, ALLOWED_MIME_TYPES)) {
        setFileUploaded(true);
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setOpenUploadModal(true);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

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
    if (selectedTemplate) {
      const messages = selectedTemplate?.messages;
      while (messages.length < 4) {
        const index = messages.length;
        messages.push({ id: '', value: '', msgId: `message${index + 1}` });
      }
      if (
        selectedTemplate?.imageUri &&
        selectedTemplate?.imageUri?.length > 0
      ) {
        setFileUploaded(true);
      }
      setCampaignData({
        ...campaignData,
        campaignName: selectedTemplate?.campaignName ?? '',
        campaignDescription: selectedTemplate?.campaignDescription ?? '',
        productView: selectedTemplate?.productView ?? '',
        imageUri: selectedTemplate?.imageUri,
        template: selectedTemplate?.template,
        messages: messages,
        productList: selectedTemplate?.productList,
        templateDescription: selectedTemplate?.templateDescription,
      });
    }
  }, [selectedTemplate]);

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

  const urlToBase64 = async (fileUrl: string) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();

      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = (error: any) =>
          reject(`Error converting to Base64: ${error}`);
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Error fetching file:', error);
    }
  };

  const onClickPublish = async (publishedNow: boolean) => {
    const formData = new FormData();

    if (
      actionType === CampaignActionType.CAMPAIGN_EDIT ||
      actionType === CampaignActionType.CREATE_CAMPAIGN
    ) {
      const messages = campaignData?.messages?.map((x) => x?.value) ?? [];
      const processedText =
        campaignData?.templateDescription
          ?.split('\n\n')
          .map((segment, index) => {
            return segment
              .replace(/\*?\{\{(\d)\}\}\*?/g, (_, number) => {
                const message = messages[parseInt(number) - 1] || '';
                return message
              })
              .replace(/\*/g, '');
          })
          ?.join(' ') ?? '';

      formData.append('name', campaignData?.campaignName);
      formData.append('description', processedText);
      formData.append('type', campaignData?.campaignType);
      formData.append(
        'startDate',
        `${campaignData?.startDate?.format(
          'YYYY-MM-DD'
        )} ${campaignData?.startTime?.format('HH:mm:ss')}` || ''
      );
      formData.append(
        'endDate',
        `${campaignData?.endDate?.format(
          'YYYY-MM-DD'
        )} ${campaignData?.endTime?.format('HH:mm:ss')}` || ''
      );
      //@ts-ignore
      formData.append('template', JSON.stringify(campaignData?.template));
      formData.append('imagePreview', campaignData?.productView);
    }

    //@ts-ignore
    formData.append('sendNow', publishedNow);

    // Filter out already assigned customer IDs
    const newCustomerIds = campaignData.customersIds?.filter(
      (id) => !campaignData.assignedCustomerIds?.includes(id)
    );

    if (newCustomerIds && !_.isEmpty(newCustomerIds)) {
      newCustomerIds.forEach((id) => {
        formData.append('customerIds[]', id);
      });
    }

    // Filter out already assigned product IDs
    const newProductIds = campaignData.productsIds?.filter(
      (id) => !campaignData.assignedProductIds?.includes(id)
    );

    if (newProductIds && !_.isEmpty(newProductIds)) {
      newProductIds.forEach((id) => {
        formData.append('productVariants[]', id);
      });
    }

    if (!(actionType === CampaignActionType.CREATE_CAMPAIGN)) {
      formData.append('id', params?.get('id') || '');
    }
    console.log(
      'imageUri',
      campaignData?.imageUri,
      !_.isEmpty(campaignData?.imageUri)
    );
    if (!_.isEmpty(fileData?.uri) || !_.isEmpty(campaignData?.imageUri)) {
      if (fileData?.uri && !_.isEmpty(fileData?.uri)) {
        console.log('base64Uri', fileData?.uri);
        const file = base64ToFile(
          fileData?.uri,
          uploadedFileDetails?.name?.slice(0, 25) ?? 'image.png'
        );
        formData.append('files', file);
      } else {
        await urlToBase64(campaignData?.imageUri ?? '').then((base64Uri) => {
          console.log('base64Uri', base64Uri);
          const file = base64ToFile(
            base64Uri as string,
            uploadedFileDetails?.name?.slice(0, 25) ?? 'image.png'
          );
          formData.append('files', file);
        });
      }
    }

    if (campaignData?.whatsAddEnabled) {
      formData.append('adId', campaignData?.AddId || '');
      formData.append('postId', campaignData?.postId || '');
    }

    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      if (actionType === CampaignActionType.CUSTOMER_EDIT) {
        setRecentAddedCustomerIds &&
          setRecentAddedCustomerIds(campaignData?.customersIds ?? []);
        setRecentAddedProductIds && setRecentAddedProductIds([]);
        setIsDetailsUpdated && setIsDetailsUpdated(false);
      }
      if (actionType === CampaignActionType.PRODUCT_EDIT) {
        setRecentAddedProductIds &&
          setRecentAddedProductIds(campaignData?.productsIds ?? []);
        setRecentAddedCustomerIds && setRecentAddedCustomerIds([]);
        setIsDetailsUpdated && setIsDetailsUpdated(false);
      }
      if (actionType === CampaignActionType.CREATE_CAMPAIGN) {
        setSuccessModal(true);
      }
      if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
        setRecentAddedCustomerIds && setRecentAddedCustomerIds([]);
        setRecentAddedProductIds && setRecentAddedProductIds([]);
        setIsDetailsUpdated && setIsDetailsUpdated(true);
      }
      if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
        const actionToastContentData = actionToastContent({
          actionPerformed: 'edited',
          entity: 'campaign',
        });
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.title,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
      }
      if (actionType === CampaignActionType.CUSTOMER_EDIT) {
        const actionToastContentData = actionToastContent({
          actionPerformed: 'updated',
          entity: 'customers',
        });
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.title,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
      }
      if (actionType === CampaignActionType.PRODUCT_EDIT) {
        const actionToastContentData = actionToastContent({
          actionPerformed: 'updated',
          entity: 'products',
        });
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.title,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
      }
    }
  }, [createCampaignResponse]);

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;
        setBase64Uri(result?.output[0].uri as string);

        setFileData({
          uri: result?.output[0].uri as string,
          type: result?.output[0].file.type,
          data: result?.output[0].data,
        });

        setUploadedFileDetails(file);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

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
    updatedCampaignId: createCampaignResponse?.data?.id,
    navigate,
    error,
    setError,
    fileSize,
    setFileSize,
    openFileSelector,
    cancelUpload,
    base64Uri,
    setSelectedTemplate,
    selectedTemplate,
  };
};
