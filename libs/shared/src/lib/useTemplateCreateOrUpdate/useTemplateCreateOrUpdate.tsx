import React, { useEffect, useMemo, useState } from 'react';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { wabaTemplateConfig } from './wabaTemplateConfig';
import {
  ComponentTypeEnum,
  ConnectedUsersStatusEnum,
  dispatch,
  getLastUpdated,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  TemplateListResponse,
  updateTemplateCategory,
  updateTemplateComponents,
  updateTemplateLanguage,
  updateTemplateName,
  useAppSelector,
  useLazyGetTemplateWithIdQuery,
  useTemplateCustomMutation,
  useTemplatListMutation,
  useUploadOrgsWorkspaceDocumentsMutation,
  WabaTemplateResponse,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileUploadOutput } from '@zonofi/common';
import { getFileType } from '../helpers';

export type WhatsappTemplateDrawerState = {
  open: boolean;
  screen: 'view' | 'add' | 'edit' | '';
};

const placeholder =
  'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg';

export const useTemplateCreateOrUpdate = () => {
  //  URL Params
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const wabaId = searchParams.get('wabaId');
  const templateId = searchParams.get('templateId');
  const pageNo = searchParams.get('pageNo');
  const pageSize = searchParams.get('pageSize');
  const platformFlag = searchParams.get('platformFlag');
  const screen = searchParams.get('screen') as 'view' | 'add' | 'edit';

  //  Redux States
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const lastUpdated = useAppSelector(getLastUpdated);

  const navigate = useNavigate();

  //   Local States
  const [initialJson, setinitialJson] = useState<any>({
    name: 'my_first_template',
    category: 'MARKETING',
    language: 'en',
    components: [
      {
        type: 'HEADER',
        format: 'IMAGE',
        example: {
          header_handle: [
            'https://sample-videos.com/img/Sample-png-image-500kb.png',
          ],
        },
      },
      {
        type: 'BODY',
        text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
        example: {
          body_text: [['Romit']],
        },
      },
      {
        type: 'BUTTONS',
        buttons: [
          {
            type: 'PHONE_NUMBER',
            text: 'Call Us',
            phone_number: '917089379345',
          },
          {
            type: 'URL',
            text: 'Visit',
            url: 'https://redington.com/{{1}}',
            example: ['https://redington.com/events'],
          },
        ],
      },
      {
        type: 'FOOTER',
        text: 'This portion is the header. Use it as required',
      },
      {
        type: 'CAROUSEL',
        cards: [
          {
            components: [
              {
                type: 'HEADER',
                format: 'IMAGE',
                example: {
                  header_handle: [
                    'https://sample-videos.com/img/Sample-png-image-500kb.png',
                  ],
                },
              },
              {
                type: 'BODY',
                text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
                example: {
                  body_text: [['Romit']],
                },
              },
              {
                type: 'BUTTONS',
                buttons: [
                  {
                    type: 'PHONE_NUMBER',
                    text: 'Call Us',
                    phone_number: '917089379345',
                  },
                  {
                    type: 'URL',
                    text: 'Visit',
                    url: 'https://redington.com/{{1}}',
                    example: ['https://redington.com/events'],
                  },
                ],
              },
              {
                type: 'FOOTER',
                text: 'This portion is the header. Use it as required',
              },
            ],
          },
          {
            components: [
              {
                type: 'HEADER',
                format: 'IMAGE',
                example: {
                  header_handle: [
                    'https://sample-videos.com/img/Sample-png-image-500kb.png',
                  ],
                },
              },
              {
                type: 'BODY',
                text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
                example: {
                  body_text: [['Romit']],
                },
              },
              {
                type: 'BUTTONS',
                buttons: [
                  {
                    type: 'PHONE_NUMBER',
                    text: 'Call Us',
                    phone_number: '917089379345',
                  },
                  {
                    type: 'URL',
                    text: 'Visit',
                    url: 'https://redington.com/{{1}}',
                    example: ['https://redington.com/events'],
                  },
                ],
              },
              {
                type: 'FOOTER',
                text: 'This portion is the header. Use it as required',
              },
            ],
          },
        ],
      },
    ],
  });

  const defaultWabaTemplateResponse: TemplateListResponse = {
    id: '',
    createdDate: '',
    updatedDate: '',
    workspaceId: '',
    wabaId: '',
    whatsappPhoneNoId: null,
    whatsappPhoneNo: '',
    namespaceId: null,
    userToken: '',
    provider: '',
    sid: null,
    qualityRating: null,
    messageLimit: null,
    isDefault: false,
    active: false,
    status: '' as ConnectedUsersStatusEnum,
    displayName: '',
    profilePic: null,
    projectId: '',
    branch: '',
    tag: '',
    esLinkID: null,
    info: null,
    wabaTemplates: [],
    refreshedMessageLimit: null,
    refreshedQualityRating: null,
    pagination: {
      total: 0,
      page: 0,
      limit: 0,
      totalPages: 0,
      startRecord: 0,
      endRecord: 0,
    },
    metaBusinessToken: '',
    isShared: false,
    isDeleted: false,
    deletedAt: null,
    authCode: null,
    isCoexistence: false,
    isCatalogueSyncEnable: false,
    fbmId: '',
  };

  const [templateDetails, setTemplateDetails] = useState({});
  const [updatedDate, setUpdatedDate] = useState<string>('');
  const [uploadedFile, setUploadedFile] = useState<
    FileUploadOutput | any | undefined
  >();
  const [cardUploadedFile, setCardUploadedFile] = useState<
    FileUploadOutput | any | undefined
  >();
  const [wabaTemplateDetails, setWabaTemplateDetails] =
    useState<TemplateListResponse>(defaultWabaTemplateResponse);
  const [headerMedia, setHeaderMedia] = useState<{
    url: string;
    type: File['type'];
    file: File | null;
  } | null>(null);
  const [isCarouselCampaign, setIsCarouselCampaign] = useState<boolean>(false);

  console.log('InitialJson : ', initialJson);

  //   Apis
  const [getTemplateListData, getTemplateListDataResponse] =
    useTemplatListMutation();
  const [templateCustom, templateCustomResponse] = useTemplateCustomMutation();
  const [getPresignedUrl, getPresignedUrlRespnse] =
    useUploadOrgsWorkspaceDocumentsMutation();
  const [getTemplateWithId, getTemplateWithIdResponse] =
    useLazyGetTemplateWithIdQuery();

  // Helpers
  const getDaysSinceLastUpdate = (lastUpdatedTime: string): number => {
    const lastUpdate = new Date(lastUpdatedTime);
    const now = new Date();
    const differenceInTime = now.getTime() - lastUpdate.getTime();
    return Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
  };

  //   Handlers
  const handleGetTemplateById = async (templateId: string) => {
    await getTemplateListData({
      sellerWorkspaceId: workspaceId,
      payload: {
        wabaId: wabaId,
        platformFlag: platformFlag === '1' ? true : false,
        sellerWorkSpaceId: workspaceId,
        pageNo: Number(pageNo),
        pageSize: Number(pageSize),
      },
    });
    await getTemplateWithId({
      sellerWorkspaceId: workspaceId,
      templateId: templateId,
    });
  };

  const navigateBack = () => {
    navigate(-1);
  };

  //   useMemos
  const memoizedInitialJson = useMemo(() => {
    return initialJson;
  }, [initialJson]);

  //   useEffects
  useEffect(() => {
    if (templateId) {
      (async () => {
        await handleGetTemplateById(templateId);
      })();
    }
  }, [templateId]);

  useEffect(() => {
    if (getTemplateListDataResponse && getTemplateListDataResponse?.isSuccess) {
      if (
        getTemplateListDataResponse?.data &&
        getTemplateListDataResponse?.data?.wabaTemplates
      ) {
        const templateFound =
          getTemplateListDataResponse?.data?.wabaTemplates?.find(
            (template) => template?.id === templateId
          );
        setWabaTemplateDetails(getTemplateListDataResponse?.data);
      }

      if (getTemplateWithIdResponse && getTemplateWithIdResponse?.isSuccess) {
        console.log('templateFound : ', getTemplateWithIdResponse?.data);
        setTemplateDetails(getTemplateWithIdResponse?.data);
        setUpdatedDate(getTemplateWithIdResponse?.data?.updatedDate);
        dispatch(
          updateTemplateName(
            getTemplateWithIdResponse?.data?.templateName ||
              getTemplateWithIdResponse?.data?.templateDetails?.name ||
              getTemplateWithIdResponse?.data?.templateBody?.name
          )
        );
        dispatch(
          updateTemplateLanguage(
            getTemplateWithIdResponse?.data?.language ||
              getTemplateWithIdResponse?.data?.templateDetails?.language ||
              getTemplateWithIdResponse?.data?.templateBody?.language
          )
        );
        dispatch(
          updateTemplateCategory(
            getTemplateWithIdResponse?.data?.category ||
              getTemplateWithIdResponse?.data?.templateDetails?.category ||
              getTemplateWithIdResponse?.data?.templateBody?.category
          )
        );

        const isCarouselCampaign =
          getTemplateWithIdResponse?.data?.templateData?.components?.some(
            (component: any) => component?.type === ComponentTypeEnum.CAROUSEL
          );
        setIsCarouselCampaign(isCarouselCampaign);
        dispatch(
          updateTemplateComponents(
            getTemplateWithIdResponse?.data?.templateData?.components
          )
        );
      }
    }
  }, [getTemplateListDataResponse, getTemplateWithIdResponse]);

  useEffect(() => {
    if (
      getTemplateWithIdResponse &&
      getTemplateWithIdResponse?.data?.templateData
    )
      console.log(
        'getTemplateWithIdResponse?.data?.templateData?.components',
        getTemplateWithIdResponse?.data?.templateData?.components?.find(
          (component) => component?.type === ComponentTypeEnum.HEADER
        )?.example?.header_handle?.[0]
      );
    const url = getTemplateWithIdResponse?.data?.templateData?.components?.find(
      (component) => component?.type === ComponentTypeEnum.HEADER
    )?.example?.header_handle?.[0];
    setHeaderMedia({
      url: url,
      type:
        getFileType(url) ||
        'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg',
      file: null,
    });
  }, [getTemplateWithIdResponse]);

  return {
    initialJson: memoizedInitialJson,
    setInitialJson: setinitialJson,
    pageNo,
    getTemplateListDataResponse,
    templateDetails,
    setTemplateDetails,
    workspaceId,
    id: templateId,
    wabaTemplateConfig,
    wabaId,
    navigateBack,
    lastUpdated,
    getTemplateWithIdResponse,
    templateCustom,
    updatedDate,
    templateCustomResponse,
    uploadedFile,
    setUploadedFile,
    cardUploadedFile,
    setCardUploadedFile,
    wabaTemplateDetails,
    selectedPrincipal,
    screen,
    headerMedia,
    setHeaderMedia,
    isCarouselCampaign,
  };
};
