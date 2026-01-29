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
  CampaignMessage,
  CampaignDataProps,
  RepeatTypeEnum,
  TriggerFinders,
  getActionToastData,
  updateSearchActive,
  updateSearchKey,
  Product,
  campaignInitialState,
  AdSource,
  CampaignItem,
  CampaignDetails,
  getNextHalfHourTime,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import _ from 'lodash';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { checkIsValidFile, uploadVideoToS3 } from '@zonofi/common';
import dayjs from 'dayjs';
import { useTemplates } from './useTemplates';
import { TemMemberListState } from './useTeamMembers';
import moment from 'moment';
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
  setTemplate?: React.Dispatch<React.SetStateAction<any>>;
  productsData?: Product[];
  selectedDraftCampaign?: CampaignItem;
}

export interface fileData {
  uri: string;
  type: string;
  data: any;
  fileName?: string;
}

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
    selectedDraftCampaign,
    successModal,
    setCampaignId,
    setTemplate,
    productsData,
  } = props;
  const location = useLocation();
  const workspace = useAppSelector(getWorkspace);

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [createDraftCampaign, createDraftCampaignResponse] =
    useCreateCampaignMutation();
  const [updateJourney, updateJourneyResponse] = useCreateCampaignMutation();
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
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
  const [teamMembers, setTeamMembers] = useState<TemMemberListState[]>([]);
  const [warningModalTemplate, setWarningModalTemplate] = useState(false);
  const [typebotPreviewDrawerOpen, setTypebotPreviewDrawerOpen] =
    React.useState(false);
  const [getPresignedUrl] = useUploadOrgsWorkspaceDocumentsMutation();
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<CampaignTemplate>();
  const [openCustomersDrawer, setOpenCustomersDrawer] =
    useState<boolean>(false);
  const [openProductsDrawer, setOpenProductsDrawer] = useState(false);
  const [openTeamMemberDrawer, setOpenTeamMemberDrawer] = useState(false);
  const [params, setSearchParams] = useSearchParams();
  const journeyId = params?.get('journeyId');
  const step = params?.get('step');
  const botName = params?.get('botName');
  const botId = params?.get('botId');
  const isClosingRef = React.useRef(false);

  const stripDeepLinkQueryParams = () => {
    isClosingRef.current = true;
    const nextParams = new URLSearchParams(params);
    if (journeyId) {
      nextParams.delete('journeyId');
    }
    if (botId) {
      nextParams.delete('botId');
    }
    if (botName) {
      nextParams.delete('botName');
    }
    if (step) {
      nextParams.delete('step');
    }
    setSearchParams(nextParams, { replace: true });
    setTimeout(() => {
      isClosingRef.current = false;
    }, 0);
  };

  // If the URL includes bot context (deep-link), seed it into campaign state on render.
  // This is intentionally conservative: it won't override a bot already set by
  // campaign details/draft selection.
  useEffect(() => {
    if (!botId) return;
    setCampaignData((prev) => {
      if (prev?.selectedBot?.botId) return prev;
      return {
        ...prev,
        botEnable: true,
        selectedBot: {
          botName: botName ?? '',
          botId,
          status: false,
          triggers: '',
        },
        selectedCampaignId: journeyId || prev?.selectedCampaignId || '',
      };
    });
  }, [botId, botName, journeyId]);

  const steps = React.useMemo(
    () =>
      journeyId
        ? ['Templates', 'Designer', 'Audience', 'Settings']
        : ['Templates', 'Details', 'Products', 'Audience', 'Settings'],
    [journeyId]
  );

  const [currentStep, setCurrentStep] = useState<string>(() => {
    return step && steps.includes(step) ? step : steps[0];
  });

  useEffect(() => {
    if (!step) return;
    if (!steps.includes(step)) return;
    if (step === currentStep) return;
    setCurrentStep(step);
  }, []);

  useEffect(() => {
    if (isClosingRef.current) return;
    if (params?.get('step') === currentStep) return;
    const nextParams = new URLSearchParams(params);
    nextParams.set('step', currentStep);
    setSearchParams(nextParams, { replace: true });
  }, [currentStep]);

  const campaignId =
    actionType === CampaignActionType.CREATE_CAMPAIGN
      ? selectedDraftCampaign
        ? selectedDraftCampaign.id
        : location?.pathname?.split('/')?.at(-1) === 'campaigns'
          ? campaignData?.selectedCampaignId || ''
          : location?.pathname?.split('/')?.at(-1) || ''
      : location?.pathname?.split('/')?.at(-1) || '';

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
    getTemplates,
    botLibraryData,
  } = useTemplates(actionType, currentStep);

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
    stripDeepLinkQueryParams();
    if (
      actionType === CampaignActionType.CREATE_CAMPAIGN &&
      _.isUndefined(selectedDraftCampaign)
    ) {
      setCurrentStep('Details');
    }
    if (selectedDraftCampaign) {
      setActionType && setActionType(CampaignActionType.TEMPLATE_VIEW);
      setCurrentStep('Template');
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
      campaignId: journeyId ?? campaignId,
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (selectedDraftCampaign && selectedDraftCampaign.id) {
      onChange('selectedCampaignId', selectedDraftCampaign.id);
    }
  }, [selectedDraftCampaign]);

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

  useEffect(() => {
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
    console.log(
      'triggered',
      actionType,
      location?.pathname?.split('/')?.at(-1) === 'campaigns',
      campaignId
    );
    if (actionType === CampaignActionType.TEMPLATE_VIEW) {
      if (journeyId) {
        getCampaignDetails();
      }
    } else if (actionType === CampaignActionType.CREATE_CAMPAIGN) {
      if (selectedDraftCampaign) {
        setCurrentStep('Audience');
      } else if (location?.pathname?.split('/')?.at(-1) === 'campaigns') {
        setCurrentStep('Details');
      } else if (campaignId) {
        getCampaignDetails();
        setCurrentStep('Details');
      }
    } else if (actionType === CampaignActionType.CUSTOMER_EDIT) {
      getCampaignDetails();
      setCurrentStep(steps[3]);
    } else if (actionType === CampaignActionType.PRODUCT_EDIT) {
      getCampaignDetails();
      setCurrentStep(steps[2]);
    }
  }, [actionType, selectedDraftCampaign]);

  useEffect(() => {
    if (
      getCampaignDetailsResponse?.data &&
      getCampaignDetailsResponse?.isSuccess
    ) {
      const data_ = getCampaignDetailsResponse?.data?.data;

      if (data_?.source && !_.isEmpty(data_?.source)) {
        setFileUploaded(true);
      }
      const campaign = data_?.template as any;
      const campaignBody = campaign?.components?.find(
        (x: any) => x?.type === 'BODY'
      );

      const headerBody = campaign?.components?.find(
        (x: any) => x?.type === 'HEADER'
      );

      const footerText =
        campaign?.components?.find((x: any) => x?.type === 'FOOTER')?.text ??
        '';
      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      const buttons =
        campaign?.components
          ?.find((x: any) => x?.type === 'BUTTONS')
          ?.buttons?.map((x: any) => x?.text) ?? [];

      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };

      const carouselBody = campaign?.components?.find(
        (x: any) => x?.type === 'CAROUSEL'
      );

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_match: string, indexStr: string) =>
            bodyTextValues[Number(indexStr) - 1]
        ) ?? '';
      const campaignDescription_ = journeyId
        ? (data_?.description ?? '')
        : (campaignDescription ?? '');

      const productList =
        carouselBody?.cards?.map((x: any) => {
          const imgUrl =
            x?.components?.find((y: any) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find(
            (y: any) => y?.type === 'BODY'
          );
          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];

          const productDescription =
            x?.components?.find((y: any) => y?.type === 'BODY')?.text ?? '';
          const carouselButtons =
            x?.components
              ?.find((y: any) => y?.type === 'BUTTONS')
              ?.buttons?.map((x: any) => x?.text) ?? [];

          return {
            imgUrl,
            productDescription: productDescription,
            carouselButtons,
            messages: bodyTextValues?.map((x: any, index: number) => ({
              id: `message${index}`,
              value: x,
            })),
          };
        }) ?? [];

      const messages = (bodyTextValues ?? []).map(
        (value: any, index: number) => {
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
        }
      );

      let dateError = '';

      const start = !_.isEmpty(data_?.startDate)
        ? dayjs(moment.utc(data_.startDate).tz('Asia/Kolkata').toDate())
        : '';

      const end = !_.isEmpty(data_.endDate)
        ? dayjs(moment.utc(data_.endDate).tz('Asia/Kolkata').toDate())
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
      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x: any) => x?.type === 'CAROUSEL') ||
            campaign?.name?.includes('carousel')
          ? 'GALLERY'
          : 'LIST';

      const teamMemberRes = data_?.teamMembers?.map((each) => {
        return { id: each?.memberId, name: each?.memberName };
      });

      setSelectedTemplate({
        ...selectedTemplate,
        productView: productView,
        templateDescription: campaignBody?.text ?? '',
        headerDetails,
        productList: productList ?? [],
        buttons,
        footerText,
        isfooterIncludes,
        messages,
        ...(data_?.template ? { template: campaign } : {}),
      });

      const dynamicSegmentIds =
        data_?.dynamicSegments?.map((x) => x?.segmentId) ?? [];
      const customerSegmentIds =
        data_?.customerGroups
          ?.filter((x) => x?.customerGroupType === 'segments')
          ?.map((x) => x?.customerGroupId) ?? [];
      const routeIds =
        data_?.customerGroups
          ?.filter((x) => x?.customerGroupType === 'routes')
          ?.map((x) => x?.customerGroupId) ?? [];
      const lifecycleIds =
        data_?.customerGroups
          ?.filter((x) => x?.customerGroupType === 'life_cycle')
          ?.map((x) => x?.customerGroupId) ?? [];

      setCampaignData({
        ...campaignData,
        campaignName: data_?.campaignName ?? '',
        campaignDescription: campaignDescription_ ?? '',
        messages,
        campaignType: data_.type,
        productView: productView,
        eventTriggers: data_.eventTriggers,
        templateDescription: campaignBody?.text ?? '',
        productsIds: [],
        customersIds: [],
        imageUri: data_?.source,
        status: data_?.status,
        scheduleId: data_?.schedule?.scheduleId,
        fileError: false,
        publishNow: false,
        headerDetails,
        adSource: data_.adSource,
        buttons,
        footerText,
        teamMemberEnable: data_?.teamMembers?.length > 0,
        teamMembers: teamMemberRes ?? [],
        isfooterIncludes,
        AddId: data_?.adId?.trim(),
        postId: data_?.postId?.trim(),
        whatsAddEnabled: data_.isCTWAEnabled,
        //@ts-ignore
        audienceType: data_.isCTWAEnabled
          ? 'ctwa'
          : !_.isNull(data_.eventTriggers)
            ? 'events'
            : _.isNull(data_.audienceType)
              ? 'static'
              : data_.audienceType,
        ...(data_.audienceType === 'dynamic_algo' ||
        data_.audienceType === 'dynamic_rule'
          ? {
              selectedTab:
                data_?.customerGroups?.[0]?.customerGroupType === 'routes'
                  ? 3
                  : data_?.customerGroups?.[0]?.customerGroupType === 'segments'
                    ? 2
                    : data_?.customerGroups?.[0]?.customerGroupType ===
                        'life_cycle'
                      ? 4
                      : data_.audienceType === 'dynamic_algo'
                        ? 1
                        : 0,
            }
          : {
              selectedTab: 0,
            }),
        dynamicSegmentIds,
        customerSegmentIds,
        routeIds,
        lifecycleIds,
        botEnable: botId
          ? true
          : data_.botId && !_.isNull(data_.botId) && !_.isEmpty(data_.botId)
            ? true
            : false,
        ...(data_.botId && !_.isNull(data_.botId) && !_.isEmpty(data_.botId)
          ? {
              selectedBot: {
                botName: botName ? botName : (data_.botDetails.name ?? ''),
                status: data_.botDetails.isEnabled,
                triggers: data_.botDetails.startConditionDescription ?? '',
                botId: botId ? botId : data_.botDetails.id,
              },
            }
          : {}),
        campaignFrequency: {
          ...(!_.isEmpty(data_.startDate)
            ? { startDate: start }
            : { startDate: moment().tz('Asia/Kolkata').format('YYYY-MM-DD') }),
          ...(!_.isEmpty(data_.startDate)
            ? { startTime: start }
            : { startTime: getNextHalfHourTime() }),
          ...(!_.isEmpty(data_.endDate)
            ? { endDate: end }
            : {
                endDate:
                  data_.audienceType === 'dynamic_algo'
                    ? moment()
                        .tz('Asia/Kolkata')
                        .add(100, 'years')
                        .format('YYYY-MM-DD')
                    : '',
              }),
          repeatFrequency: data_?.schedule?.repeatFrequency
            ? data_?.schedule?.repeatFrequency?.toString()
            : '1',
          isTriggerOnDay: true,
          repeatType: data_?.schedule?.repeatType
            ? RepeatTypeEnum[
                data_?.schedule?.repeatType as keyof typeof RepeatTypeEnum
              ]
            : RepeatTypeEnum.DAY,
          weekDays: data_?.schedule?.weekDays ?? '',
          triggerOnDay: data_?.schedule?.triggerOnDay ?? '',
          triggerOnWeekDay: data_?.schedule?.triggerOnDay ?? '',
        },
        scheduleEnable:
          _.isNull(data_.schedule?.repeatFrequency) &&
          !_.isNull(data_.schedule?.startDate) &&
          !_.isEmpty(data_.schedule?.startDate),
        campaignFrequencyEnable:
          !_.isUndefined(data_.schedule?.repeatFrequency) &&
          !_.isNull(data_.schedule?.repeatFrequency) &&
          !_.isNull(data_.schedule?.startDate) &&
          !_.isEmpty(data_.schedule?.startDate),
        productList,
        ...(!_.isEmpty(data_?.startDate)
          ? { startDate: start }
          : { startDate: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endDate: end }
          : {
              endDate:
                data_.audienceType === 'dynamic_algo'
                  ? moment()
                      .tz('Asia/Kolkata')
                      .add(100, 'years')
                      .format('YYYY-MM-DD')
                  : '',
            }),
        ...(!_.isEmpty(data_.startDate)
          ? { startTime: start }
          : { startTime: '' }),
        ...(!_.isEmpty(data_.endDate) ? { endTime: end } : { endTime: '' }),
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
      if (campaignId) {
        setCampaignData((prevState) => ({
          ...prevState,
          template: selectedTemplate?.template,
          messages: selectedTemplate?.messages,
          productList: selectedTemplate?.productList,
          productView: selectedTemplate?.productView ?? '',
          templateDescription: selectedTemplate?.templateDescription,
          buttons: selectedTemplate?.buttons,
          headerDetails: selectedTemplate?.headerDetails,
          isfooterIncludes: selectedTemplate?.isfooterIncludes,
          footerText: selectedTemplate?.footerText,
          ...((campaignId &&
            selectedTemplate?.template?.id !==
              getCampaignDetailsResponse?.data?.data?.template?.id) ||
          (campaignId && location?.pathname?.split('/')?.at(-1) === 'campaigns')
            ? { imageUri: '' }
            : {}),
        }));
      } else {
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
    }
  }, [selectedTemplate]);

  useEffect(() => {
    if (selectedDraftCampaign) {
      const data_ = selectedDraftCampaign;

      if (
        data_?.assets &&
        !_.isEmpty(data_?.assets) &&
        !_.isEmpty(data_?.assets?.[0]?.source)
      ) {
        setFileUploaded(true);
      }
      const campaign = data_?.template;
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
        campaignBody?.text?.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1]
        ) ?? '';

      const campaignDescription_ = journeyId
        ? (data_?.description ?? '')
        : (campaignDescription ?? '');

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

      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
            campaign?.name?.includes('carousel')
          ? 'GALLERY'
          : 'LIST';

      setCampaignData({
        ...campaignData,
        campaignName: data_?.name ?? '',
        campaignDescription: campaignDescription_ ?? '',
        messages,
        campaignType: data_.type,
        productView: productView,
        templateDescription: campaignBody?.text ?? '',
        productsIds: [],
        customersIds: [],
        imageUri: data_?.assets?.[0]?.source ?? '',
        status: data_?.status,
        fileError: false,
        publishNow: false,
        headerDetails,
        adSource: data_.adSource,
        buttons,
        footerText,
        isfooterIncludes,
        productList,
        template: campaign,
        ...(productsData && { productsData }),
      });
      setFileData({
        uri: data_?.assets?.[0]?.source ?? '',
        type: '',
        data: '',
        fileName: '',
      });
      setCampaignId && setCampaignId(data_.id);
      setTemplate && setTemplate(data_.template);
      setActionType && setActionType(CampaignActionType.CREATE_CAMPAIGN);
    }
  }, [selectedDraftCampaign]);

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
    } else if (createDraftCampaignResponse.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Failed to Send Campaign',
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [createDraftCampaignResponse]);

  const previewCompletedFn = () => {
    stripDeepLinkQueryParams();
    onCloseActionDrawer();
    setActionType && setActionType(CampaignActionType?.TEMPLATE_VIEW);
    dispatch(updateSearchActive(false));
    dispatch(updateSearchKey(''));
    if (!campaignData?.whatsAddEnabled) {
      setSuccessModal && setSuccessModal(true);
    }
    cancelUpload();
    setCampaignData(campaignInitialState);
  };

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
      currentStep === 'Details' ||
      currentStep === 'Templates'
    ) {
      // const messages = campaignData?.messages?.map((x) => x?.value) ?? [];
      if (!journeyId) {
        formData.append('name', campaignData?.campaignName);
        formData.append('template', JSON.stringify(template));
        formData.append('type', campaignData?.campaignType);
      }

      formData.append(
        'imagePreview',
        campaignData?.productView === 'CUSTOM'
          ? 'CUSTOM'
          : campaignData?.productView
      );

      if (fileData?.uri && !_.isEmpty(fileData?.uri) && _.isUndefined(s3Url)) {
        //@ts-ignore
        formData.append('sendNow', false);
        if (
          actionType === CampaignActionType.CAMPAIGN_EDIT ||
          campaignData?.selectedCampaignId
        ) {
          UploadFileToS3(campaignId || campaignData?.selectedCampaignId || '');
          return;
        } else {
          if (_.isUndefined(s3Url) && _.isUndefined(selectedDraftCampaign)) {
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
    if (
      campaignData?.selectedCampaignId ||
      !_.isEmpty(campaignId) ||
      journeyId
    ) {
      const idToAppend = String(
        campaignData?.selectedCampaignId || journeyId || campaignId || ''
      );
      formData.append('id', idToAppend);
    } else if (
      campId &&
      !_.isEmpty(campId) &&
      actionType !== CampaignActionType.CAMPAIGN_EDIT
    ) {
      formData.append('id', campId);
    }

    if (
      currentStep === 'Audience' ||
      actionType === CampaignActionType.CAMPAIGN_EDIT
    ) {
      if (campaignData?.audienceType === 'ctwa') {
        //@ts-ignore
        formData.append('isCTWAEnabled', true);
        formData.append('adSource', campaignData?.adSource ?? '');
        if (campaignData?.adSource !== AdSource.INDIAMART) {
          formData.append('adId', campaignData?.AddId?.trim() || '');
          formData.append('postId', campaignData?.postId?.trim() || '');
        }
      } else {
        if (campaignData?.audienceType === 'static') {
          campaignData?.audienceType &&
            formData.append('audienceType', campaignData?.audienceType);
          //@ts-ignore
          formData.append('isCTWAEnabled', false);
        }

        if (
          campaignData?.audienceType === 'dynamic_algo' ||
          campaignData?.audienceType === 'dynamic_rule'
        ) {
          campaignData?.audienceType &&
            formData.append(
              'audienceType',
              campaignData?.selectedTab === 1 ? 'dynamic_algo' : 'dynamic_rule'
            );
          //@ts-ignore
          formData.append('isCTWAEnabled', false);
          if (
            campaignData?.selectedTab === 0 ||
            campaignData?.selectedTab === 1
          ) {
            campaignData?.dynamicSegmentIds?.map((id) => {
              formData.append('dynamicSegmentIds[]', id);
            });
          }

          if (campaignData?.selectedTab === 2) {
            campaignData?.customerSegmentIds?.map((id) => {
              formData.append(
                'customerGroups[]',
                JSON.stringify({ id, type: 'segments' })
              );
            });
          }

          if (campaignData?.selectedTab === 3) {
            campaignData?.routeIds?.map((id) => {
              formData.append(
                'customerGroups[]',
                JSON.stringify({ id, type: 'routes' })
              );
            });
          }
          if (campaignData?.selectedTab === 4) {
            campaignData?.lifecycleIds?.map((id) => {
              formData.append(
                'customerGroups[]',
                JSON.stringify({ id, type: 'life_cycle' })
              );
            });
          }
        }

        if (campaignData?.audienceType === 'events') {
          formData.append('eventTriggers', 'CUSTOMER_CREATION');
        }
      }
    }

    if (s3Url && !_.isEmpty(s3Url)) {
      formData.append('urls[]', s3Url);
    }

    if (
      currentStep === 'Settings' ||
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
        if (
          !campaignData?.campaignFrequencyEnable &&
          campaignData?.selectedTab !== 1
        ) {
          //@ts-ignore
          formData.append('isRecurring', false);
        }
      }
    }

    if (
      currentStep === 'Settings' &&
      (campaignData?.campaignFrequencyEnable ||
        ((campaignData?.audienceType === 'dynamic_rule' ||
          campaignData?.audienceType === 'dynamic_algo') &&
          campaignData?.selectedTab === 1))
    ) {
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
        campaignData?.campaignFrequency?.repeatType?.toUpperCase() ?? 'DAY'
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

    if (
      (campaignData?.botEnable || (journeyId && !_.isEmpty(journeyId))) &&
      campaignData?.selectedBot?.botId &&
      !_.isEmpty(campaignData?.selectedBot?.botId)
    ) {
      formData.append('botId', campaignData?.selectedBot?.botId);
    } else if (
      actionType === CampaignActionType.CAMPAIGN_EDIT &&
      getCampaignDetailsResponse?.data?.data?.botId &&
      !_.isEmpty(getCampaignDetailsResponse?.data?.data?.botId)
    ) {
      //@ts-ignore
      formData.append('botId', null);
    }

    if (campaignData?.selectedBot?.botId)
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

    formData.append(
      'sendNow',
      //@ts-ignore
      campaignData?.audienceType === 'ctwa' ||
        campaignData?.audienceType === 'events'
        ? false
        : publishedNow
    );
    if (publishedNow && campaignData?.audienceType === 'ctwa') {
      previewCompletedFn();
      return;
    }

    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  const updateJourneyData = () => {
    const formData = new FormData();
    formData.append('name', campaignData?.campaignName);
    formData.append('description', campaignData?.campaignDescription);
    //@ts-ignore
    formData.append('sendNow', false);
    formData.append('id', journeyId ?? campaignData?.selectedCampaignId ?? '');
    updateJourney({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: formData,
    });
  };

  useEffect(() => {
    if (updateJourneyResponse.isSuccess) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Journey updated successfully',
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateJourneyResponse.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Failed to update Journey',
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [updateJourneyResponse]);

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      if (currentStep === 'Templates') {
        setCurrentStep('Details');
      } else if (currentStep === 'Details') {
        setCurrentStep('Products');
      }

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
      if (currentStep === 'Audience') {
        dispatch(updateSearchKey(''));
        dispatch(updateSearchActive(false));
        setCurrentStep(steps[steps.indexOf(currentStep) + 1]);
      }
      if (currentStep === 'Settings') {
        previewCompletedFn();
      }
    } else if (createCampaignResponse.isError) {
      let errorMessage;
      //@ts-ignore
      if (createCampaignResponse?.error?.data?.message) {
        //@ts-ignore
        if (typeof createCampaignResponse.error.data.message === 'string') {
          //@ts-ignore
          errorMessage = createCampaignResponse.error.data.message;
        } else if (
          //@ts-ignore
          typeof createCampaignResponse.error.data.message === 'object' &&
          //@ts-ignore
          createCampaignResponse.error.data.message?.message
        ) {
          //@ts-ignore
          errorMessage = createCampaignResponse.error.data.message.message;
        } else {
          errorMessage = 'Failed to Send Campaign';
        }
      } else {
        errorMessage = 'Failed to Send Campaign';
      }
      dispatch(
        updateActionToastData({
          visibility: true,
          title: errorMessage,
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

  return {
    steps,
    currentStep,
    setCurrentStep,
    onClickPublish,
    campaignData,
    currentCampaignTemplateId:
      getCampaignDetailsResponse?.data?.data?.template?.id,
    isCreationPage: location?.pathname?.split('/')?.at(-1) === 'campaigns',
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
    openTeamMemberDrawer,
    setOpenTeamMemberDrawer,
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
    teamMembers,
    setTeamMembers,
    warningModalTemplate,
    setWarningModalTemplate,
    isJourneyFlow: journeyId && !_.isEmpty(journeyId) ? true : false,
    journeyId,
    botLibraryData,
    typebotPreviewDrawerOpen,
    setTypebotPreviewDrawerOpen,
    updateJourneyData,
  };
};
