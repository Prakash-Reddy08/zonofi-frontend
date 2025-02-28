import React, { useCallback, useEffect, useState } from 'react';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { useReactTableCell } from '@zonofi/seller-utilities';
import { wabaTemplateConfig } from './wabaTemplateConfig';
import { GetStatus, KebabMenu } from '@zonofi/zo-components';
import { SHARED_SVGS, TexWithTruncate } from '@zonofi/shared';
import {
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useTemplatListMutation,
  WabaTemplateResponse,
} from '@zonofi/seller-rtk-store';
import { useLocation } from 'react-router-dom';

export type WhatsappTemplateDrawerState = {
  open: boolean;
  screen: '' | 'add' | 'edit';
};

export const useWhatsappTemplate = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [whatsappTemplateDrawer, setWhatsappTemplateDrawer] =
    useState<WhatsappTemplateDrawerState>({
      open: false,
      screen: 'add',
    });
  const pagination = useAppSelector(getPaginationKey);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');
  const [initialJson, setinitialJson] = useState({});
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  console.log(pageNo, setPageNo, 'return the pageNo setPageNo');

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

  const [wabaTemplateList, setWabaTemplateList] =
    useState<WabaTemplateResponse>(defaultWabaTemplateResponse);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [getTemplateListData, getTemplateListDataResponse] =
    useTemplatListMutation();
  const columns = useReactTableCell(
    wabaTemplateConfig,
    () => {},
    '',
    () => {},
    ''
  );

  useEffect(() => {
    if (getTemplateListDataResponse?.isSuccess) {
      const data = getTemplateListDataResponse?.data;
      if (data) {
        setWabaTemplateList(data);
      }
    }
  }, [getTemplateListDataResponse]);

  const handleGetTemplateList = async () => {
    console.log(workspaceId, 'return the selectedPrincpal');
    getTemplateListData({
      sellerWorkspaceId: workspaceId,
      payload: {
        wabaId: id,
        platformFlag: selectedTab === 0 ? true : false,
        sellerWorkSpaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  };

  const wabaTemplatesAction = (status: any) => {
    return [
      {
        text: 'Duplicate',
        icon: SHARED_SVGS?.CloneIcon,
        fontColor: '#262626',
        onClick: (id) => {},
      },
    ];
  };

  const navgiteToWhatsapp = () => {
    setWhatsappTemplateDrawer({
      open: true,
      screen: 'edit',
    });
  };

  const getColor = (status: string) => {
    switch (status) {
      case 'Modified':
        return { bgColor: '#FFEBC2', fontColor: '#734D00' };
      case 'Rejected':
        return { bgColor: '#F7CFC5', fontColor: '#631805' };
      case 'Active':
        return { bgColor: '#CCEFE0', fontColor: '#135439' };
      case 'In Review':
        return { bgColor: '#F0F0F0', fontColor: '#1F1F1F' };
      default:
        return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
    }
  };
  const dummyData: any[] = [
    {
      id: '1',
      templateName: 'Welcome Message',
      language: 'English',
      status: 'Modified',
      whatsappPhoneNo: '+1234567890',
      lastEdited: '5days ago',
    },
    {
      id: '2',
      templateName: 'Order Confirmation',
      language: 'Spanish',
      status: 'Rejected',
      whatsappPhoneNo: '+1987654321',
      lastEdited: '5days ago',
    },
    {
      id: '3',
      templateName: 'Support Reply',
      language: 'French',
      status: 'Active',
      whatsappPhoneNo: '+1122334455',
      lastEdited: '5days ago',
    },
  ];
  useEffect(() => {
    handleGetTemplateList();
  }, [pageNo, pageSize, selectedTab]);

  const getRowData = () => {
    return (
      wabaTemplateList?.wabaTemplates?.map((item, key) => ({
        // sNo: key + 1,
        sNo: key + 1 + (pageNo - 1) * pageSize,
        templateName: (
          <div className="whatsapp-getRow">
            <div
              className="whatsapp-getRow-container"
              onClick={() => {
                navgiteToWhatsapp();
              }}
            >
              <span className="whatsapp-getRow-container-text">
                {item?.templateDetails?.name}
              </span>
              {/* <div className="whatsapp-getRow-container-recent">
                <span className="whatsapp-getRow-container-recent-text">
                  New
                </span>
              </div> */}
            </div>
            <span className="whatsapp-getRow-text">
              {item?.templateDetails?.category}
            </span>
          </div>
        ),
        Language: (
          <div className="whatsapp-getRow-language">
            <span className="whatsapp-getRow-language-text">
              {item?.language}
            </span>
            <TexWithTruncate
              title={item?.templateDetails?.components[0]?.text}
              truncateValue={60}
            />
          </div>
        ),
        status: (
          <GetStatus
            text={item?.status}
            bgColor={getColor(item?.status).bgColor}
            fontColor={getColor(item?.status).fontColor}
          />
        ),
        lastEdited: item?.updatedDate,
        action: (
          <div className="whatsapp-manager-kebab-menu">
            <KebabMenu
              options={wabaTemplatesAction(item?.status)}
              CamId={item?.id}
            />
          </div>
        ),
      })) ?? []
    );
  };
  return {
    getRowData,
    columns,
    setWhatsappTemplateDrawer,
    whatsappTemplateDrawer,
    wabaTemplateList,
    initialJson,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    getTemplateListDataResponse,
    setSelectedTab,
    selectedTab,
  };
};
