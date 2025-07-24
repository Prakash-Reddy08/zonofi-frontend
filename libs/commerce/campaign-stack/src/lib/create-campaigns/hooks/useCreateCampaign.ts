import {
  CampaignActionType,
  getWorkspace,
  useAppSelector,
  useCreateCampaignMutation,
  useLazyGetCampaignDetailsQuery,
  useUploadOrgsWorkspaceDocumentsMutation,
  dispatch,
  actionToastContent,
  updateActionToastData,
  MultiToastType,
  CampaignTemplate,
  WhatsappTemplateData,
  CampaignMessage,
  CampaignDataProps,
  RepeatTypeEnum,
  TriggerFinders,
  getActionToastData,
  updateSearchActive,
  updateSearchKey,
  Product,
  useGetCampaignCustomTemplatesMutation,
  SelectedTemplate,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import _ from 'lodash';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { checkIsValidFile, uploadVideoToS3 } from '@zonofi/common';
import dayjs from 'dayjs';
import { useTemplates } from './useTemplates';
import { getCampaignTemplateResponse } from './useTemplates';

const steps = ['Template', 'Details', 'Products', 'Customers', 'Preview'];
interface CreateCampaignProps {
  actionType: CampaignActionType;
  onClose: () => void;
  setRecentAddedCustomerIds?: (ids: string[]) => void;
  setRecentAddedProductIds?: (ids: string[]) => void;
  setIsDetailsUpdated?: React.Dispatch<React.SetStateAction<boolean>>;
  setIsScheduled?: React.Dispatch<React.SetStateAction<boolean>>;
  customerRefresh?: () => void;
  productRefresh?: () => void;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
  setSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
  successModal?: boolean;
  setCampaignId?: React.Dispatch<React.SetStateAction<string>>;
  productsData?: Product[];
  isTrialCampaign?: boolean;
  onPublishTrialCampaign?: () => void;
}

export interface fileData {
  uri: string;
  type: string;
  data: any;
  fileName?: string;
}

const campaignInitialState: CampaignDataProps = {
  customersIds: [],
  selectedCampaignId: '',
  draftCustomerIds: [],
  draftProductIds: [],
  productsIds: [],
  assignedCustomerIds: [],
  assignedProductIds: [],
  assignedParsedCustomerIds: [],
  assignedParsedProductIds: [],
  campaignName: '',
  campaignDescription: '',
  templateDescription: '',
  scheduleId: '',
  campaignType: 'ORDER',
  productView: 'LIST',
  uri: '',
  imageUri: '',
  uploadFile: undefined,
  fileError: false,
  publishNow: false,
  whatsAddEnabled: false,
  scheduleEnable: false,
  messages: [],
  AddId: '',
  postId: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  totalCustomers: 0,
  totalProducts: 0,
  productList: [],
  productsData: [],
  dateError: '',
  buttons: [],
  headerDetails: {
    campaignHeaderFormat: '',
    headerText: '',
    dataUrl: '',
  },
  footerText: '',
  campaignFrequencyEnable: false,
  campaignFrequency: {
    startDate: '',
    startTime: '',
    repeatFrequency: '1',
    repeatType: RepeatTypeEnum.DAY,
    endDate: '',
    weekDays: '',
    triggerOnDay: '',
    triggerOnWeekDay: '',
    isTriggerOnDay: true,
  },
};

const trialImages = [
  {
    id: 'trial-1',
    uri: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/trial-campaign-image-1.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIA4CMSZ232KBB7KNVM%2F20250723%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250723T125419Z&X-Amz-Expires=300&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEO3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiAhwYUp3FluYluwW4f1EdlXXpR3FcEOpR6Hq2gl%2F6zkJQIhAPs6nr7eN8iAzLDSoVVd7QjI3pgFOQZbFxJHt2aSMjh8Ku8CCBYQBBoMODI5NzczNDM2NjYwIgxImiBTT9oZbAZ4PaAqzAKDNUykQdk1T%2FErRIku%2FnQigRtej4axsmgxcmGczZS1I4IVxH4xjz4s2mMKmeVKz5%2BadE4JTyQAGsqtChXqHvvQQx6srCjNFXhpJDYYBeM7fSQbQ6XDeS2pcSAqDdIl0NN40xcM9AkXYCMYpv5hKQcKn2CcGGagTqkAy5ssMivlZd7jElRDkIQv5JzDj8kU9BCAzeGPgkjUs3oFwY%2FkS%2Fx8EwXT0%2BFt5lilQblFS98ZR0zsShFVueECkE4Gy9Bdw%2BlTP1wIN5W%2BgkysVWH%2F%2FnhCkspBr3TPlo7hATBsZRQDP9sCyviinsvCXkyIPqvk1Y0C06pKRmPaddMxu6P42QM61WFxey6uNUE9HVd%2BXwcvKFIPEB2UiWDmFp5ReNk%2FVSW5CLFQQAQwmrO2jjqss4cgeEgK%2F89Gucv%2Fsv8bWVxtpaDUWWhLw0ojsjXspDDR24LEBjqtAvNoKmde0NOv4tDLp4jG5N7RPpvV8LTWb%2FJdQHi7szFzBQ1ymjr8QcT8LWH40iYQH%2B%2FFmQ6ihmv2e12Yvfcs8IInwwivCj7S3XHssy9WCz9vgEknaW8xHyjr3KQJrr6sZHMeEYaESYuWx6a4odExUZZH8vEG96zERs5SzqIaBvRFgz5dhFE44y32PMcuZEkGv4ZSye6xHK7mq7ru4MTvfzKxJkYhkUHDMp7kZGQxtM2YgbCXH9qUjNXcgoEwLCR7%2FrhVYjXtvteWpPv48NAN0q2KXbIwB5GkH456YdnRocOIql5d87PRoABtwQSFZgZBUlppPYhPwpMiWO7URZc8B2L9G2cppeNUrYqBq5zTSxs5%2FF2psFLEZ0IRtBr4zfvz0Z9ZL8yHohHC2nzrsLo%3D&X-Amz-Signature=a7e05186fed55becdfd6b61a924824b0ef2a708040be5964dd86cccf2a32cb76&X-Amz-SignedHeaders=host&response-content-disposition=inline',
  },
  {
    id: 'trial-2',
    uri: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/trial-campaign-image-2.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIA4CMSZ232KBB7KNVM%2F20250723%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250723T125511Z&X-Amz-Expires=300&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEO3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiAhwYUp3FluYluwW4f1EdlXXpR3FcEOpR6Hq2gl%2F6zkJQIhAPs6nr7eN8iAzLDSoVVd7QjI3pgFOQZbFxJHt2aSMjh8Ku8CCBYQBBoMODI5NzczNDM2NjYwIgxImiBTT9oZbAZ4PaAqzAKDNUykQdk1T%2FErRIku%2FnQigRtej4axsmgxcmGczZS1I4IVxH4xjz4s2mMKmeVKz5%2BadE4JTyQAGsqtChXqHvvQQx6srCjNFXhpJDYYBeM7fSQbQ6XDeS2pcSAqDdIl0NN40xcM9AkXYCMYpv5hKQcKn2CcGGagTqkAy5ssMivlZd7jElRDkIQv5JzDj8kU9BCAzeGPgkjUs3oFwY%2FkS%2Fx8EwXT0%2BFt5lilQblFS98ZR0zsShFVueECkE4Gy9Bdw%2BlTP1wIN5W%2BgkysVWH%2F%2FnhCkspBr3TPlo7hATBsZRQDP9sCyviinsvCXkyIPqvk1Y0C06pKRmPaddMxu6P42QM61WFxey6uNUE9HVd%2BXwcvKFIPEB2UiWDmFp5ReNk%2FVSW5CLFQQAQwmrO2jjqss4cgeEgK%2F89Gucv%2Fsv8bWVxtpaDUWWhLw0ojsjXspDDR24LEBjqtAvNoKmde0NOv4tDLp4jG5N7RPpvV8LTWb%2FJdQHi7szFzBQ1ymjr8QcT8LWH40iYQH%2B%2FFmQ6ihmv2e12Yvfcs8IInwwivCj7S3XHssy9WCz9vgEknaW8xHyjr3KQJrr6sZHMeEYaESYuWx6a4odExUZZH8vEG96zERs5SzqIaBvRFgz5dhFE44y32PMcuZEkGv4ZSye6xHK7mq7ru4MTvfzKxJkYhkUHDMp7kZGQxtM2YgbCXH9qUjNXcgoEwLCR7%2FrhVYjXtvteWpPv48NAN0q2KXbIwB5GkH456YdnRocOIql5d87PRoABtwQSFZgZBUlppPYhPwpMiWO7URZc8B2L9G2cppeNUrYqBq5zTSxs5%2FF2psFLEZ0IRtBr4zfvz0Z9ZL8yHohHC2nzrsLo%3D&X-Amz-Signature=92a9e1b13ab4582749cdec88c291bfafc76f0400884ffe295b26ce4a9a46fcc5&X-Amz-SignedHeaders=host&response-content-disposition=inline',
  },
  {
    id: 'trial-3',
    uri: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/trial-campaign-image-3.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIA4CMSZ232KBB7KNVM%2F20250723%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250723T125614Z&X-Amz-Expires=300&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEO3%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiAhwYUp3FluYluwW4f1EdlXXpR3FcEOpR6Hq2gl%2F6zkJQIhAPs6nr7eN8iAzLDSoVVd7QjI3pgFOQZbFxJHt2aSMjh8Ku8CCBYQBBoMODI5NzczNDM2NjYwIgxImiBTT9oZbAZ4PaAqzAKDNUykQdk1T%2FErRIku%2FnQigRtej4axsmgxcmGczZS1I4IVxH4xjz4s2mMKmeVKz5%2BadE4JTyQAGsqtChXqHvvQQx6srCjNFXhpJDYYBeM7fSQbQ6XDeS2pcSAqDdIl0NN40xcM9AkXYCMYpv5hKQcKn2CcGGagTqkAy5ssMivlZd7jElRDkIQv5JzDj8kU9BCAzeGPgkjUs3oFwY%2FkS%2Fx8EwXT0%2BFt5lilQblFS98ZR0zsShFVueECkE4Gy9Bdw%2BlTP1wIN5W%2BgkysVWH%2F%2FnhCkspBr3TPlo7hATBsZRQDP9sCyviinsvCXkyIPqvk1Y0C06pKRmPaddMxu6P42QM61WFxey6uNUE9HVd%2BXwcvKFIPEB2UiWDmFp5ReNk%2FVSW5CLFQQAQwmrO2jjqss4cgeEgK%2F89Gucv%2Fsv8bWVxtpaDUWWhLw0ojsjXspDDR24LEBjqtAvNoKmde0NOv4tDLp4jG5N7RPpvV8LTWb%2FJdQHi7szFzBQ1ymjr8QcT8LWH40iYQH%2B%2FFmQ6ihmv2e12Yvfcs8IInwwivCj7S3XHssy9WCz9vgEknaW8xHyjr3KQJrr6sZHMeEYaESYuWx6a4odExUZZH8vEG96zERs5SzqIaBvRFgz5dhFE44y32PMcuZEkGv4ZSye6xHK7mq7ru4MTvfzKxJkYhkUHDMp7kZGQxtM2YgbCXH9qUjNXcgoEwLCR7%2FrhVYjXtvteWpPv48NAN0q2KXbIwB5GkH456YdnRocOIql5d87PRoABtwQSFZgZBUlppPYhPwpMiWO7URZc8B2L9G2cppeNUrYqBq5zTSxs5%2FF2psFLEZ0IRtBr4zfvz0Z9ZL8yHohHC2nzrsLo%3D&X-Amz-Signature=3859face83fa2c5abcc3070ce2df7a2bb55ca2a63296a8c298992068a169cc66&X-Amz-SignedHeaders=host&response-content-disposition=inline',
  },
];

export const useCreateCampaign = (props: CreateCampaignProps) => {
  const {
    onClose,
    actionType,
    setRecentAddedCustomerIds,
    setRecentAddedProductIds,
    setIsDetailsUpdated,
    setIsScheduled,
    customerRefresh,
    productRefresh,
    setActionType,
    setSuccessModal,
    successModal,
    setCampaignId,
    productsData,
    isTrialCampaign,
    onPublishTrialCampaign,
  } = props;
  const workspace = useAppSelector(getWorkspace);
  const [currentStep, setCurrentStep] = useState<string>(steps[0]);
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [createDraftCampaign, createDraftCampaignResponse] =
    useCreateCampaignMutation();
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [selectedTrialImage, setSelectedTrialImage] = useState('');
  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);
  const [warningModal, setWarningModal] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [error, setError] = useState('');
  const [base64Uri, setBase64Uri] = useState<string>('');
  const [openCustomerUploadDrawer, setOpenCustomerUploadDrawer] =
    useState(false);
  const [openProductUploadDrawer, setOpenProductUploadDrawer] = useState(false);
  const [showTemplateSelectWarning, setShowTemplateSelectWarning] =
    useState(false);
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
    fileName: '',
  });
  const actionToastData = useAppSelector(getActionToastData);
  const [getCustomTemplatesAPI, getCustomTemplatesResponse] =
    useGetCampaignCustomTemplatesMutation();

  const [getPresignedUrl] = useUploadOrgsWorkspaceDocumentsMutation();
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<CampaignTemplate>();
  const [openCustomersDrawer, setOpenCustomersDrawer] =
    useState<boolean>(false);
  const [openProductsDrawer, setOpenProductsDrawer] = useState(false);
  const [params] = useSearchParams();
  const campaignId = params?.get('id') || '';

  const {
    templateData,
    selectedTemplate_,
    setSelectedTemplate_,
    templates,
    isTemplatesLoading,
    languagePopup,
    setLanguagePopup,
    selectedLanguage,
    setSelectedLanguage,
    handleKeyEnter,
    isNoRecords,
  } = useTemplates(actionType);

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
    setFileData({
      uri: '',
      type: '',
      data: '',
    });
  };

  const onCloseActionDrawer = () => {
    if (actionType === CampaignActionType.CREATE_CAMPAIGN) {
      setCurrentStep('Details');
    }
    setOpenCustomerUploadDrawer(false);
    onClose && onClose();
    cancelUpload();
    setCampaignData(campaignInitialState);
  };

  const onChange = (key: string, val: any) => {
    setCampaignData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const getCampaignDetails = () => {
    getCampaign({
      workspaceId: workspace.id,
      campaignId,
      sellerWorkspaceId: workspace.id,
    });
  };

  const getAllowedMemeTypes = () => {
    if (campaignData?.productView === 'CUSTOM') {
      switch (campaignData?.headerDetails?.campaignHeaderFormat) {
        case 'IMAGE':
          return ['image/jpeg', 'image/png'];
        case 'VIDEO':
          return ['video/mp4'];
        case 'DOCUMENT':
          return [
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'text/csv',
            'application/pdf',
            'text/plain',
          ];
        default:
          return [];
      }
    } else {
      return ['image/jpeg', 'image/png'];
    }
  };

  const getFileUploadOptions = () => {
    if (
      (campaignData?.productView === 'CUSTOM' &&
        campaignData?.headerDetails?.campaignHeaderFormat === 'IMAGE') ||
      campaignData?.productView === 'LIST'
    ) {
      setOpenUploadModal(true);
    } else {
      setFileUploaded(true);
    }
  };

  React.useEffect(() => {
    if (!uploadedFileDetails) return;
    if (uploadedFileDetails) {
      const { name, type } = uploadedFileDetails;
      const ext = name.split('.').pop()?.toLowerCase();

      const fileSize = getFileSize(uploadedFileDetails.size);
      const videoValidation =
        campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' &&
        fileSize.size > 16;
      const imageValidation =
        campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE' &&
        fileSize.size > 5;
      const docformatValidation =
        campaignData.headerDetails?.campaignHeaderFormat === 'DOCUMENT' &&
        fileSize.size > 100;

      const errorMsg =
        campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO'
          ? Strings.VIDEO_SIZE_EXCEEDED_ERROR
          : campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE'
          ? Strings.IMAGE_SIZE_EXCEEDED_ERROR
          : Strings.DOC_SIZE_EXCEEDED_ERROR;

      console.log(uploadedFileDetails?.type, 'check47');
      if (
        (videoValidation || imageValidation || docformatValidation) &&
        fileSize.unit === 'mb'
      ) {
        setFileUploaded(true);
        setError(errorMsg);
      } else if (
        !checkIsValidFile(uploadedFileDetails, getAllowedMemeTypes()) ||
        (type === 'image/jpeg' && ext === 'jpg')
      ) {
        setFileUploaded(true);
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        getFileUploadOptions();
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  useEffect(() => {
    if (actionType === CampaignActionType.TEMPLATE_VIEW) {
      setCurrentStep(steps[0]);
    } else if (actionType === CampaignActionType.CREATE_CAMPAIGN) {
      setCurrentStep(steps[1]);
    } else if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
      getCampaignDetails();
      setCurrentStep(steps[1]);
    } else if (actionType === CampaignActionType.CUSTOMER_EDIT) {
      getCampaignDetails();
      setCurrentStep(steps[3]);
    } else if (actionType === CampaignActionType.PRODUCT_EDIT) {
      getCampaignDetails();
      setCurrentStep(steps[2]);
    }
  }, [actionType]);

  useEffect(() => {
    if (isTrialCampaign) {
      setCurrentStep('Details');
      getCustomTemplatesAPI({
        sellerWorkspaceId: workspace.id,
        searchName: 'send_campaign_template',
      });
    }
  }, []);

  useEffect(() => {
    if (
      getCustomTemplatesResponse?.data &&
      getCustomTemplatesResponse?.isSuccess
    ) {
      const data = getCampaignTemplateResponse(
        getCustomTemplatesResponse?.data,
        SelectedTemplate.ALL,
        'en',
        ''
      );
      setSelectedTemplate(data[0]);
    }
  }, [getCustomTemplatesResponse]);

  useEffect(() => {
    if (
      getCampaignDetailsResponse?.data &&
      getCampaignDetailsResponse?.isSuccess
    ) {
      const data_ = getCampaignDetailsResponse?.data?.data;

      if (data_?.source && !_.isEmpty(data_?.source)) {
        setFileUploaded(true);
      }
      const campaign = JSON.parse(data_?.template) as WhatsappTemplateData;
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY'
      );

      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER'
      );

      const footerText =
        campaign?.components?.find((x) => x?.type === 'FOOTER')?.text ?? '';
      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      const buttons =
        campaign?.components
          ?.find((x) => x?.type === 'BUTTONS')
          ?.buttons?.map((x) => x?.text) ?? [];

      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };

      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL'
      );

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1]
        ) ?? '';

      const productList =
        carouselBody?.cards?.map((x) => {
          const imgUrl =
            x?.components?.find((y) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find((y) => y?.type === 'BODY');
          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];

          const productDescription =
            x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';
          const carouselButtons =
            x?.components
              ?.find((y) => y?.type === 'BUTTONS')
              ?.buttons?.map((x) => x?.text) ?? [];

          return {
            imgUrl,
            productDescription: productDescription,
            carouselButtons,
            messages: bodyTextValues?.map((x, index) => ({
              id: `message${index}`,
              value: x,
            })),
          };
        }) ?? [];

      const messages = (bodyTextValues ?? []).map((value, index) => {
        const key = value.replace(/^{{|}}$/g, '');

        const isPredefined = Object.values(CampaignMessage).includes(
          key as CampaignMessage
        );

        return {
          id: isPredefined ? key : CampaignMessage.CUSTOM_MESSAGE,
          value: isPredefined ? key : value,
          msgId: `customTemplate${index}`,
          isActive: false,
        };
      });

      let dateError = '';
      const start = !_.isEmpty(data_?.startDate)
        ? dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss')
        : '';
      const end = !_.isEmpty(data_.endDate)
        ? dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss')
        : '';
      const now = dayjs(); // Current date and time
      if (
        (typeof start !== 'string' && start.isBefore(now)) ||
        (typeof end !== 'string' && end.isBefore(now))
      ) {
        dateError =
          'Both Start Date and End Date must be future than the current date and time';
      } else if (
        typeof start !== 'string' &&
        typeof end !== 'string' &&
        start.isAfter(end)
      ) {
        dateError = 'Start Date cannot be later than End Date';
      }

      setCampaignData({
        ...campaignData,
        campaignName: data_?.campaignName ?? '',
        campaignDescription: campaignDescription ?? '',
        messages,
        campaignType: data_.type,
        productView: data_.productView,
        templateDescription: campaignBody?.text ?? '',
        productsIds: [],
        customersIds: [],
        imageUri: data_?.source,
        status: data_?.status,
        scheduleId: data_?.schedule?.scheduleId,
        fileError: false,
        publishNow: false,
        headerDetails,
        buttons,
        footerText,
        isfooterIncludes,
        AddId: data_?.adId,
        postId: data_?.postId,
        whatsAddEnabled: data_.isCTWAEnabled,
        campaignFrequencyEnable: !_.isNull(data_.schedule?.repeatFrequency)
          ? true
          : false,
        campaignFrequency: {
          ...(!_.isEmpty(data_.startDate)
            ? { startDate: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
            : { startDate: '' }),
          ...(!_.isEmpty(data_.startDate)
            ? { startTime: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
            : { startTime: '' }),
          ...(!_.isEmpty(data_.endDate)
            ? { endDate: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
            : { endDate: '' }),
          repeatFrequency: '1',
          isTriggerOnDay: true,
          repeatType: data_.repeatType ?? RepeatTypeEnum.DAY,
          weekDays: data_.weekDays ?? '',
          triggerOnDay: data_.triggerOnDay,
          triggerOnWeekDay: data_.triggerOnDay,
        },
        scheduleEnable:
          _.isNull(data_.schedule?.repeatFrequency) &&
          !_.isEmpty(data_.startDate),
        productList,
        ...(!_.isEmpty(data_.startDate)
          ? { startDate: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
          : { startDate: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endDate: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
          : { endDate: '' }),
        ...(!_.isEmpty(data_.startDate)
          ? { startTime: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
          : { startTime: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endTime: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
          : { endTime: '' }),
        template: campaign,
        dateError,
        ...(productsData && { productsData }),
      });
    }
  }, [getCampaignDetailsResponse]);

  useEffect(() => {
    let dateError = '';
    const start = !_.isEmpty(campaignData?.startDate)
      ? dayjs(
          `${campaignData?.startDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(campaignData?.startTime)
              ? campaignData?.startTime?.format('HH:mm:ss')
              : '00:00:00'
          }`,
          'YYYY-MM-DD HH:mm:ss'
        )
      : '';
    const end = !_.isEmpty(campaignData?.endDate)
      ? dayjs(
          `${campaignData?.endDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(campaignData?.endTime)
              ? campaignData?.endTime?.format('HH:mm:ss')
              : '00:00:00'
          }`,
          'YYYY-MM-DD HH:mm:ss'
        )
      : '';

    const now = dayjs(); // Current date and time
    if (
      (typeof start !== 'string' && start.isBefore(now)) ||
      (typeof end !== 'string' && end.isBefore(now))
    ) {
      dateError =
        'Note: Both Start Date and End Date must be earlier than the current date and time';
    } else if (
      typeof start !== 'string' &&
      typeof end !== 'string' &&
      start.isAfter(end)
    ) {
      dateError = 'Note: Start Date cannot be later than End Date';
    }

    onChange('dateError', dateError);
  }, [
    campaignData?.startDate,
    campaignData?.startTime,
    campaignData?.endDate,
    campaignData?.endTime,
  ]);

  useEffect(() => {
    if (selectedTemplate) {
      setCampaignData({
        ...campaignData,
        campaignName: selectedTemplate?.campaignName ?? '',
        campaignDescription: selectedTemplate?.campaignDescription ?? '',
        productView: selectedTemplate?.productView ?? '',
        template: selectedTemplate?.template,
        messages: selectedTemplate?.messages,
        productList: selectedTemplate?.productList,
        templateDescription: selectedTemplate?.templateDescription,
        buttons: selectedTemplate?.buttons,
        headerDetails: selectedTemplate?.headerDetails,
        isfooterIncludes: selectedTemplate?.isfooterIncludes,
        footerText: selectedTemplate?.footerText,
        postId: '',
        AddId: '',
        scheduleId: '',
        whatsAddEnabled: false,
        scheduleEnable: false,
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
        selectedCampaignId: '',
      });
    }
  }, [selectedTemplate]);

  useEffect(() => {
    if (!_.isEmpty(selectedTrialImage)) {
      setFileUploaded(true);
    } else {
      setFileUploaded(false);
    }
  }, [selectedTrialImage]);

  const UploadFileToS3 = (campaignId: string) => {
    let presignedUrl: string = '';
    getPresignedUrl({
      sellerWorkspaceId: workspace.id,
      body: {
        documentType: 'campaigns',
        entityId: `${campaignId}/${fileData?.fileName}`,
        mimeType: fileData?.type,
      },
    })
      .unwrap()
      .then(async (response) => {
        presignedUrl = response?.presignedUrl?.presignedUrl;
        try {
          console.log('Uploading ', uploadedFileDetails);
          await uploadVideoToS3(presignedUrl, {
            type: fileData?.type,
            uri: fileData?.uri,
          });
          console.log('Uploaded To S3');
          const urlObject = new URL(presignedUrl);
          const url = urlObject.origin + urlObject?.pathname;
          onClickPublish(false, url, campaignId);
        } catch (e) {
          console.error(e);
        }
      })
      .catch((e) => {
        console.log('Error getting presigned URL : ', e);
      });
  };

  useEffect(() => {
    if (
      createDraftCampaignResponse?.isSuccess &&
      createDraftCampaignResponse?.data
    ) {
      UploadFileToS3(createDraftCampaignResponse?.data?.id);
      onChange('selectedCampaignId', createDraftCampaignResponse?.data?.id);
      setCampaignId && setCampaignId(createDraftCampaignResponse?.data?.id);
    }
  }, [createDraftCampaignResponse]);

  const onClickPublish = async (
    publishedNow: boolean,
    s3Url?: string,
    campId?: string
  ) => {
    const formData = new FormData();

    const campaignBody = campaignData?.template?.components?.find(
      (x) => x?.type === 'BODY'
    );

    const modifiedComponent =
      campaignData?.template?.components?.map((x) => {
        if (x?.type === 'HEADER' && x?.format === 'TEXT') {
          return { ...x, text: campaignData?.headerDetails?.headerText };
        } else {
          return x;
        }
      }) ?? [];

    const template = {
      ...campaignData?.template,
      components: modifiedComponent,
    };

    if (
      actionType === CampaignActionType.CAMPAIGN_EDIT ||
      currentStep === 'Details'
    ) {
      // const messages = campaignData?.messages?.map((x) => x?.value) ?? [];
      formData.append('name', campaignData?.campaignName);
      formData.append('type', campaignData?.campaignType);
      formData.append('template', JSON.stringify(template));
      formData.append(
        'imagePreview',
        campaignData?.productView === 'CUSTOM'
          ? 'CUSTOM'
          : campaignData?.productView
      );
      if (campaignData?.whatsAddEnabled) {
        //@ts-ignore
        formData.append('isCTWAEnabled', true);
        formData.append('adId', campaignData?.AddId || '');
        formData.append('postId', campaignData?.postId || '');
      } else {
        //@ts-ignore
        formData.append('isCTWAEnabled', false);
      }
      if (fileData?.uri && !_.isEmpty(fileData?.uri) && _.isUndefined(s3Url)) {
        //@ts-ignore
        formData.append('sendNow', false);
        if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
          UploadFileToS3(campaignId || campaignData?.selectedCampaignId || '');
          return;
        } else {
          if (_.isUndefined(s3Url)) {
            createDraftCampaign({
              workspaceId: workspace.id,
              sellerWorkspaceId: workspace.id,
              body: formData,
            });
            return;
          }
        }
      }
    }
    if (s3Url && !_.isEmpty(s3Url)) {
      formData.append('urls[]', s3Url);
    }

    if (
      campId &&
      !_.isEmpty(campId) &&
      actionType !== CampaignActionType.CAMPAIGN_EDIT
    ) {
      formData.append('id', campId);
    }

    if (
      currentStep === 'Preview' ||
      actionType === CampaignActionType.CAMPAIGN_EDIT
    ) {
      if (campaignData?.scheduleEnable) {
        //@ts-ignore
        formData.append('isRecurring', true);
        if (!_.isEmpty(campaignData?.startDate)) {
          formData.append(
            'startDate',
            `${campaignData?.startDate?.format('YYYY-MM-DD')} ${
              !_.isEmpty(campaignData?.startTime)
                ? campaignData?.startTime?.format('HH:mm:ss')
                : '00:00:00'
            }` || ''
          );
        }

        if (!_.isEmpty(campaignData?.endDate)) {
          formData.append(
            'endDate',
            `${campaignData?.endDate?.format('YYYY-MM-DD')} ${
              !_.isEmpty(campaignData?.endTime)
                ? campaignData?.endTime?.format('HH:mm:ss')
                : '00:00:00'
            }` || ''
          );
        }
      } else {
        //@ts-ignore
        formData.append('isRecurring', false);
      }
    }

    if (campaignData?.campaignFrequencyEnable) {
      //@ts-ignore
      formData.append('isRecurring', true);
      if (campaignData?.campaignFrequency?.startDate) {
        formData.append(
          'startDate',
          `${campaignData?.campaignFrequency?.startDate?.format(
            'YYYY-MM-DD'
          )} ${
            !_.isEmpty(campaignData?.campaignFrequency?.startTime)
              ? campaignData?.campaignFrequency?.startTime?.format('HH:mm:ss')
              : '00:00:00'
          }` || ''
        );
      }

      if (campaignData?.campaignFrequency?.endDate) {
        formData.append(
          'endDate',
          `${campaignData?.campaignFrequency?.endDate?.format(
            'YYYY-MM-DD'
          )} 00:00:00` || ''
        );
      }
      formData.append(
        'repeatFrequency',
        campaignData?.campaignFrequency?.repeatFrequency ?? ''
      );
      formData.append(
        'repeatType',
        campaignData?.campaignFrequency?.repeatType?.toUpperCase() ?? ''
      );

      if (campaignData?.scheduleId && !_.isEmpty(campaignData?.scheduleId)) {
        formData.append('scheduleId', campaignData?.scheduleId);
      }

      if (
        campaignData?.campaignFrequency?.repeatType === RepeatTypeEnum.MONTH
      ) {
        if (campaignData?.campaignFrequency?.isTriggerOnDay) {
          formData.append(
            'triggerOnDay',
            campaignData?.campaignFrequency?.triggerOnDay
          );
        } else {
          formData.append(
            'triggerOnDay',
            TriggerFinders[
              campaignData?.campaignFrequency
                ?.triggerOnWeekDay as keyof typeof TriggerFinders
            ] ?? ''
          );
          formData.append(
            'weekDays',
            TriggerFinders[
              campaignData?.campaignFrequency
                ?.weekDays as keyof typeof TriggerFinders
            ] ?? ''
          );
        }
      } else if (
        campaignData?.campaignFrequency?.repeatType === RepeatTypeEnum.WEEK
      ) {
        formData.append(
          'weekDays',
          campaignData?.campaignFrequency?.weekDays ?? ''
        );
      }
    }

    if (actionType === CampaignActionType.CUSTOMER_EDIT) {
      // Filter out already assigned customer IDs
      const newCustomerIds = campaignData.customersIds?.filter(
        (id) => !campaignData.assignedCustomerIds?.includes(id)
      );
      if (newCustomerIds && !_.isEmpty(newCustomerIds)) {
        newCustomerIds.forEach((id) => {
          formData.append('customerIds[]', id);
        });
      }
    }

    if (actionType === CampaignActionType.PRODUCT_EDIT) {
      // Filter out already assigned product IDs
      const newProductIds = campaignData.productsIds?.filter(
        (id) => !campaignData.assignedProductIds?.includes(id)
      );
      if (newProductIds && !_.isEmpty(newProductIds)) {
        newProductIds.forEach((id) => {
          formData.append('productVariants[]', id);
        });
      }
    }

    if (
      actionType === CampaignActionType.CAMPAIGN_EDIT ||
      !_.isEmpty(campaignData?.selectedCampaignId) ||
      campaignId
    ) {
      formData.append(
        'id',
        campaignId || campaignData?.selectedCampaignId || ''
      );
    }

    //@ts-ignore
    formData.append('sendNow', publishedNow);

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
        customerRefresh && customerRefresh();
      }
      if (actionType === CampaignActionType.PRODUCT_EDIT) {
        setRecentAddedProductIds &&
          setRecentAddedProductIds(campaignData?.productsIds ?? []);
        setRecentAddedCustomerIds && setRecentAddedCustomerIds([]);
        setIsDetailsUpdated && setIsDetailsUpdated(false);
        productRefresh && productRefresh();
      }
      if (createCampaignResponse?.data?.id) {
        onChange('selectedCampaignId', createCampaignResponse?.data?.id);
        setCampaignId && setCampaignId(createCampaignResponse?.data?.id);
      }
      if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
        setRecentAddedCustomerIds && setRecentAddedCustomerIds([]);
        setRecentAddedProductIds && setRecentAddedProductIds([]);
        setIsScheduled &&
          setIsScheduled(createCampaignResponse?.data?.isScheduled ?? false);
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
            title: actionToastContentData.description,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
        getCampaignDetails();
      }
      if (actionType === CampaignActionType.CUSTOMER_EDIT) {
        const actionToastContentData = actionToastContent({
          actionPerformed: 'updated',
          entity: 'customers',
        });
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.description,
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
            title: actionToastContentData.description,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
      }
      if (currentStep === 'Preview') {
        onCloseActionDrawer();
        setActionType && setActionType(CampaignActionType?.TEMPLATE_VIEW);
        dispatch(updateSearchActive(false));
        dispatch(updateSearchKey(''));
        setSuccessModal && setSuccessModal(true);
        cancelUpload();
        setCampaignData(campaignInitialState);
      }
    } else if (createCampaignResponse.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            //@ts-ignore
            createCampaignResponse?.error?.data?.message ??
            'Failed to Send Campaign',
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [createCampaignResponse]);

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;
        setBase64Uri(result?.output[0].uri as string);

        const uri = result?.output[0].uri;
        const rawName =
          file?.name ||
          uri.substring(uri.lastIndexOf('/') + 1) ||
          'unknown_file';

        const fileName = rawName.includes('.')
          ? rawName.substring(0, rawName.lastIndexOf('.'))
          : rawName;

        const sanitizedFileName =
          fileName?.replace(/[^a-zA-Z0-9]/g, '') || 'file';

        setFileData({
          uri: result?.output[0].uri as string,
          type: result?.output[0].file.type,
          data: result?.output[0].data,
          fileName: sanitizedFileName,
        });

        setUploadedFileDetails(file);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const getCampaignFrequencyText = () => {
    const datePart = dayjs(
      campaignData?.campaignFrequency?.startDate,
      'DD/MM/YYYY HH:mm:ss'
    )?.format('DD/MM/YYYY');
    const timePart = dayjs(
      campaignData?.campaignFrequency?.startTime,
      'HH:mm:ss'
    )?.format('HH:mm:ss');
    const dateTimeString = `${datePart} ${
      timePart === 'Invalid Date' ? '00:00:00' : timePart
    }`;

    const startDate = dayjs(dateTimeString, 'DD/MM/YYYY HH:mm:ss')?.format(
      'DD/MM/YYYY hh:mm A'
    );
    switch (campaignData?.campaignFrequency?.repeatType) {
      case RepeatTypeEnum.DAY:
        return campaignData?.campaignFrequency?.repeatFrequency === '1'
          ? `Occurs every day starting ${startDate}`
          : `Occurs every ${campaignData?.campaignFrequency?.repeatFrequency} days starting ${startDate}
        `;
      case RepeatTypeEnum.WEEK:
        return campaignData?.campaignFrequency?.repeatFrequency === '1' ||
          campaignData?.campaignFrequency?.repeatFrequency === ''
          ? `Occurs every ${campaignData?.campaignFrequency?.weekDays
              .split('')
              .map(
                (char) => TriggerFinders[char as keyof typeof TriggerFinders]
              )
              .join(', ')} starting ${startDate}`
          : `	
         Occurs every 3 weeks on ${campaignData?.campaignFrequency?.weekDays
           .split('')
           .map((char) => TriggerFinders[char as keyof typeof TriggerFinders])
           .join(', ')} starting ${startDate}`;
      case RepeatTypeEnum.MONTH:
        return campaignData?.campaignFrequency?.isTriggerOnDay
          ? campaignData?.campaignFrequency?.repeatFrequency === '1' ||
            campaignData?.campaignFrequency?.repeatFrequency === ''
            ? `Occurs every month on day ${campaignData?.campaignFrequency?.triggerOnDay} starting ${startDate}`
            : `Occurs every ${campaignData?.campaignFrequency?.repeatFrequency} months on day ${campaignData?.campaignFrequency?.triggerOnDay} starting ${startDate}`
          : campaignData?.campaignFrequency?.repeatFrequency === '1' ||
            campaignData?.campaignFrequency?.repeatFrequency === ''
          ? `Occurs every month on ${campaignData?.campaignFrequency?.triggerOnWeekDay} ${campaignData?.campaignFrequency?.weekDays} starting ${startDate}
          `
          : `Occurs every ${campaignData?.campaignFrequency?.repeatFrequency} months on ${campaignData?.campaignFrequency?.triggerOnWeekDay} ${campaignData?.campaignFrequency?.weekDays} starting ${startDate}`;
      default:
        return '';
    }
  };

  const isSendCampaignLoading = createCampaignResponse?.isLoading;

  const trialCampaignAction = () => {
    onPublishTrialCampaign && onPublishTrialCampaign();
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
    openCustomerUploadDrawer,
    setOpenCustomerUploadDrawer,
    openCustomersDrawer,
    setOpenCustomersDrawer,
    openProductsDrawer,
    setOpenProductsDrawer,
    openProductUploadDrawer,
    setOpenProductUploadDrawer,
    showTemplateSelectWarning,
    setShowTemplateSelectWarning,
    templateData,
    selectedTemplate_,
    setSelectedTemplate_,
    templates,
    isTemplatesLoading,
    languagePopup,
    setLanguagePopup,
    selectedLanguage,
    setSelectedLanguage,
    handleKeyEnter,
    isNoRecords,
    getCampaignFrequencyText,
    actionToastData,
    isSendCampaignLoading,
    trialImages,
    selectedTrialImage,
    setSelectedTrialImage,
    trialCampaignAction,
  };
};
