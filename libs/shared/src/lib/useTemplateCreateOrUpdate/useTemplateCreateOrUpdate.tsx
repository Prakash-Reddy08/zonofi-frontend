import React, { useEffect, useMemo, useState } from 'react';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { wabaTemplateConfig } from './wabaTemplateConfig';
import {
  getLastUpdated,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useTemplateCustomMutation,
  useTemplatListMutation,
  WabaTemplateResponse,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileUploadOutput } from '@zonofi/common';

export type WhatsappTemplateDrawerState = {
  open: boolean;
  screen: 'view' | 'add' | 'edit' | '';
};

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
    ],
  });

  const defaultWabaTemplateResponse: WabaTemplateResponse = {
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
    status: '',
    displayName: '',
    profilePic: null,
    projectId: '',
    branch: '',
    tag: '',
    esLinkID: null,
    info: null,
    wabaTemplates: [],
    pagination: {
      total: 0,
      page: 0,
      limit: 0,
      totalPages: 0,
    },
  };

  const [templateDetails, setTemplateDetails] = useState({});
  const [updatedDate, setUpdatedDate] = useState<string>('');
  const [uploadedFile, setUploadedFile] = useState<
    FileUploadOutput | any | undefined
  >();
  const [wabaTemplateDetails, setWabaTemplateDetails] =
    useState<WabaTemplateResponse>(defaultWabaTemplateResponse);

  console.log('InitialJson : ', initialJson);

  //   Apis
  const [getTemplateListData, getTemplateListDataResponse] =
    useTemplatListMutation();
  const [templateCustom, templateCustomResponse] = useTemplateCustomMutation();

  // Helpers
  const getDaysSinceLastUpdate = (lastUpdatedTime: string): number => {
    const lastUpdate = new Date(lastUpdatedTime);
    const now = new Date();
    const differenceInTime = now.getTime() - lastUpdate.getTime();
    return Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
  };

  //   Handlers
  const handleGetTemplateById = async (id: string) => {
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
            (template) => template?.templateId === templateId
          );
        console.log('templateFound : ', templateFound);
        setTemplateDetails(templateFound);
        setUpdatedDate(templateFound?.updatedDate);
        setWabaTemplateDetails(getTemplateListDataResponse?.data);
      }
    }
  }, [getTemplateListDataResponse]);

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
    templateCustom,
    updatedDate,
    templateCustomResponse,
    uploadedFile,
    setUploadedFile,
    wabaTemplateDetails,
    selectedPrincipal,
    screen,
  };
};
