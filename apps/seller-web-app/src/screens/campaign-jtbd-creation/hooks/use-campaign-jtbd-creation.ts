import {
  getWorkspace,
  useAppSelector,
  useCreateCampaignMutation,
  useUploadOrgsWorkspaceDocumentsMutation,
  updateActionToastData,
  MultiToastType,
  CampaignTemplate,
  WhatsappTemplateData,
  CampaignMessage,
  CampaignDataProps,
  SelectedTemplate,
  useGetAllCampaignsMutation,
  useLazyGetBillingAndPlanDetailsQuery,
  PlanAndSubscriptionDetails,
  campaignInitialState,
  dispatch,
  updateCampaignData,
  updateIsPaymentModalOpen,
  useCreateTrialCampaignMutation,
  getIsTourActive,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  updateActiveTourTooltipIndex,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import _, { isEmpty } from 'lodash';
import {
  ALL_ROUTES,
  Strings,
  getDocumentAsync,
  getFileSize,
} from '@zonofi/shared';
import {
  checkIsValidFile,
  convertKebabToRegular,
  uploadVideoToS3,
} from '@zonofi/common';
import dayjs from 'dayjs';
import {
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
} from '@zonofi/seller-tour-stack';

export interface fileData {
  uri: string;
  type: string;
  data: any;
  fileName?: string;
}

const trialImages = [
  {
    id: 'trial-1',
    uri: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/trial-campaign-image-1.jpg',
  },
  {
    id: 'trial-2',
    uri: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/trial-campaign-image-2.png',
  },
  {
    id: 'trial-3',
    uri: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/trial-campaign-image-3.jpg',
  },
];

const getCampaignTemplateResponse = (
  responseData: WhatsappTemplateData[],
  templateType: SelectedTemplate,
  selectedLanguage: string,
  searchKey: string,
) => {
  let dataToUse =
    templateType === SelectedTemplate.CUSTOM
      ? responseData?.filter((x) => x?.isCustomized)
      : templateType === SelectedTemplate.ALL
        ? responseData
        : responseData?.filter((x) => !x?.isCustomized);

  const data =
    dataToUse?.map((campaign) => {
      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER',
      );
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY',
      );
      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL',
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

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];

      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1],
        ) ?? '';
      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
            campaign?.name?.includes('carousel')
          ? 'GALLERY'
          : 'LIST';
      const productList =
        carouselBody?.cards?.map((x) => {
          const imgUrl =
            x?.components?.find((y) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find((y) => y?.type === 'BODY');

          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];
          const carouselButtons =
            x?.components
              ?.find((y) => y?.type === 'BUTTONS')
              ?.buttons?.map((x) => x?.text) ?? [];
          const productDescription =
            x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';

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
          key as CampaignMessage,
        );

        return {
          id: isPredefined ? key : CampaignMessage.CUSTOM_MESSAGE,
          value: isPredefined ? key : value,
          msgId: isPredefined ? key : `customTemplate${index}`,
          isActive: false,
        };
      });

      const messages_ = campaignBody?.example?.body_text?.[0] ?? [];
      return {
        campaignTitle: convertKebabToRegular(
          campaign?.name
            ?.replace('_2_zono_digital_prod_v1', '')
            ?.replace('_zono_digital_qa_v1', '')
            ?.replace('zono_digital_qa', '')
            ?.replace('zono_digital_prod', ''),
        ),
        environment: 'all',
        campaignName: '',
        campaignDescription,
        templateDescription: campaignBody?.text ?? '',
        isfooterIncludes,
        footerText,
        headerDetails,
        buttons,
        productView,
        productList,
        messages,
        template: campaign,
        laguage: campaign?.language,
      };
    }) ?? [];

  let filteredData = data;

  if (!_.isEmpty(selectedLanguage)) {
    filteredData = filteredData?.filter((x) => x?.laguage === selectedLanguage);
  }
  if (searchKey?.length > 0) {
    filteredData = filteredData?.filter((x) =>
      x?.campaignTitle
        ?.toLowerCase()
        ?.replace(/\s/g, '')
        ?.includes(searchKey?.toLowerCase()?.replace(/\s/g, '')),
    );
  }

  if (templateType === SelectedTemplate.CAROUSEL) {
    return filteredData?.filter((x) => x?.productView === 'GALLERY');
  } else if (templateType === SelectedTemplate.ONE_FRAME) {
    return filteredData?.filter((x) => x?.productView === 'LIST');
  } else {
    return filteredData;
  }
};

export const useCampaignJtbdCreation = () => {
  const workspace = useAppSelector(getWorkspace);

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

  const [selectedTrialImage, setSelectedTrialImage] = useState('');
  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);
  const [warningModal, setWarningModal] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
    fileName: '',
  });
  const [getPresignedUrl] = useUploadOrgsWorkspaceDocumentsMutation();
  const [getCampaignList, campaignListResponse] = useGetAllCampaignsMutation();
  const [createTrialCampaignReq, createTrialCampaignRes] =
    useCreateTrialCampaignMutation();
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<CampaignTemplate>();

  const [getCreditAndBillilngAPI, getCreditAndBillilngAPIResponse] =
    useLazyGetBillingAndPlanDetailsQuery();

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
    setFileData({
      uri: '',
      type: '',
      data: '',
    });
    setSelectedTrialImage('');
  };

  const onCloseActionDrawer = () => {
    // onClose && onClose();
    cancelUpload();
    setSelectedTrialImage('');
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

  const getAllowedMemeTypes = () => {
    return ['image/jpeg', 'image/png'];
  };

  const getFileUploadOptions = () => {
    setOpenUploadModal(true);
  };

  const getCreditAndBillilngAPICall = () => {
    getCreditAndBillilngAPI({
      sellerWorkspaceId: workspace.id,
    });
  };

  const createTrialCampaign = () => {
    createTrialCampaignReq({
      params: {
        sellerWorkspaceId: workspace?.id,
      },
    });
  };

  //useMemos
  const planDetails: PlanAndSubscriptionDetails = useMemo(() => {
    return getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails;
  }, [getCreditAndBillilngAPIResponse]);

  // useEffects
  useEffect(() => {
    getCreditAndBillilngAPICall();
    dispatch(updateActiveTourTooltipIndex(13));
  }, []);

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
    getCampaignList({
      sellerWorkspaceId: workspace.id,
      workspaceId: workspace.id,
      body: {
        imagePreview: ['LIST'],
      },
      params: {},
    });
  }, []);

  useEffect(() => {
    if (campaignListResponse?.data && campaignListResponse?.isSuccess) {
      const data_ = campaignListResponse?.data?.data?.find((x) =>
        x?.name?.includes('Trial'),
      );
      if (data_ && !isEmpty(data_.customers)) {
        const data = getCampaignTemplateResponse(
          [data_.template],
          SelectedTemplate.ALL,
          'en',
          '',
        );
        onChange('messages', data?.[0]?.messages);
        onChange('selectedCampaignId', data_.id);
        setSelectedTemplate(data?.[0]);
      } else {
        createTrialCampaign();
      }
    }
  }, [campaignListResponse]);

  useEffect(() => {
    let dateError = '';
    const start = !_.isEmpty(campaignData?.startDate)
      ? dayjs(
          `${campaignData?.startDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(campaignData?.startTime)
              ? campaignData?.startTime?.format('HH:mm:ss')
              : '00:00:00'
          }`,
          'YYYY-MM-DD HH:mm:ss',
        )
      : '';
    const end = !_.isEmpty(campaignData?.endDate)
      ? dayjs(
          `${campaignData?.endDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(campaignData?.endTime)
              ? campaignData?.endTime?.format('HH:mm:ss')
              : '00:00:00'
          }`,
          'YYYY-MM-DD HH:mm:ss',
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
        // campaignName: selectedTemplate?.campaignName ?? '',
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

  useEffect(() => {
    if (
      createTrialCampaignRes?.isSuccess &&
      createTrialCampaignRes?.data?.statusCode === 201
    ) {
      getCampaignList({
        sellerWorkspaceId: workspace.id,
        workspaceId: workspace.id,
        body: {
          imagePreview: ['LIST'],
        },
        params: {},
      });
    }
  }, [createTrialCampaignRes]);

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

  const onClickPublish = async (
    publishedNow: boolean,
    s3Url?: string,
    campId?: string,
  ) => {
    const formData = new FormData();

    const campaignBody = campaignData?.template?.components?.find(
      (x) => x?.type === 'BODY',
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

    formData.append('type', campaignData?.campaignType);
    formData.append('template', JSON.stringify(template));
    formData.append(
      'imagePreview',
      campaignData?.productView === 'CUSTOM'
        ? 'CUSTOM'
        : campaignData?.productView,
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

    if (campId && !_.isEmpty(campId)) {
      formData.append('id', campId);
    } else if (
      campaignData?.selectedCampaignId &&
      !_.isEmpty(campaignData?.selectedCampaignId)
    ) {
      formData.append('id', campaignData?.selectedCampaignId);
    }

    if (
      fileData?.uri &&
      !_.isEmpty(fileData?.uri) &&
      _.isUndefined(s3Url) &&
      _.isEmpty(selectedTrialImage)
    ) {
      if (_.isUndefined(s3Url)) {
        UploadFileToS3(campaignData?.selectedCampaignId);
        return;
      }
    }
    if (!_.isEmpty(selectedTrialImage)) {
      formData.append('urls[]', selectedTrialImage);
    } else if (s3Url && !_.isEmpty(s3Url)) {
      formData.append('urls[]', s3Url);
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
      if (createCampaignResponse?.data?.id) {
        onChange('selectedCampaignId', createCampaignResponse?.data?.id);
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
        }),
      );
    }
  }, [createCampaignResponse]);

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;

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

  const isSendCampaignLoading = createCampaignResponse?.isLoading;
  const isPlanActive = useAppSelector(getWorkspace)?.isActivePlan;
  const isTourActive = useAppSelector(getIsTourActive);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const trialCampaignAction = () => {
    const imageUri = !_.isEmpty(fileData?.uri)
      ? fileData?.uri
      : selectedTrialImage;

    if (isTourActive) {
      console.log(
        'tourDataFromFirebase, activeChecklistItemIndex',
        tourDataFromFirebase?.find(
          (item) => item?.order === activeChecklistItemIndex,
        ),
        activeChecklistItemIndex,
      );
      const checklistItemId = tourDataFromFirebase?.find(
        (tour) => tour.order === activeChecklistItemIndex,
      )?.id;
      checklistItemId && updateTourProgress(checklistItemId);
    } else {
      updateTourItemsThroughNormalFlow(isTourActive, tourDataFromFirebase, 7);
    }

    if (isPlanActive) {
      dispatch(
        updateCampaignData({
          ...campaignData,
          isSubscribed: true,
          imageUri,
          selectedTemplate,
        }),
      );
      onClickPublish(false);
      navigate(ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path);
    } else {
      dispatch(
        updateCampaignData({ ...campaignData, isSubscribed: false, imageUri }),
      );
      onClickPublish(false);
      dispatch(updateIsPaymentModalOpen(true));
    }
  };

  return {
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
    setSelectedTemplate,
    selectedTemplate,
    isSendCampaignLoading,
    trialImages,
    selectedTrialImage,
    setSelectedTrialImage,
    trialCampaignAction,
  };
};
