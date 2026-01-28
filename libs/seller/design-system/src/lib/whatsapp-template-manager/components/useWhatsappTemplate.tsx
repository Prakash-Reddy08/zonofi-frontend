import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ConsumptionMetricsConfig,
  wabaTemplateConfig,
} from './wabaTemplateConfig';
import { GetStatus, GetString, KebabMenu } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  getAppliedFilters,
  getLastUpdated,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getRefreshTemplateList,
  getSelectedFilterIds,
  getWorkspaceId,
  Languages,
  ListInputItemOptions,
  TemplateCategory,
  TemplateFilterPayload,
  TemplateStatus,
  updateIsTemplateListLoading,
  updateLastUpdated,
  updateRefreshTemplateList,
  useAppSelector,
  useDeleteTemplateMutation,
  useSearchTemplateMutation,
  useTemplateCustomMutation,
  useTemplatListMutation,
  WabaTemplateResponse,
  useLazyGetConsumptionReportQuery,
  EpochScreenType,
  getEpochRangeWithScreen,
  useTemplatListRefreshMutation,
  WABACatalogueDetails,
  getWorkspace,
  useMakeWabaAsDefaultMutation,
  useToggleWhatsappCatalogueMutation,
  useReSyncWhatsappCatalogueMutation,
  MultiToastType,
  actionToastContent,
  updateActionToastData,
  useDisconnectWahaMutation,
  useDeleteWabaAccountMutation,
  useUpdateFBMDetailsMutation,
  useUpdateCatalogDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';
import { Tooltip } from '@mui/material';
import moment from 'moment';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getAmountByCurrencyCode } from '@zonofi/common';

export const useWhatsappTemplate = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');
  const pagination = useAppSelector(getPaginationKey);
  const refreshTemplateList = useAppSelector(getRefreshTemplateList);
  const workspace = useAppSelector(getWorkspace);
  const [makeWabaAsDefault, makeWabaAsDefaultResponse] =
    useMakeWabaAsDefaultMutation();
  const [toggleWhatsappCatalogueAPI, toggleWhatsappCatalogueAPIResponse] =
    useToggleWhatsappCatalogueMutation();
  const [updateFBMDetails, updateFBMDetailsResponse] =
    useUpdateFBMDetailsMutation();
  const [updateCatalogDetails, updateCatalogDetailsResponse] =
    useUpdateCatalogDetailsMutation();

  const [syncWhatsappCatalogueApi, syncWhatsappCatalogueApiResponse] =
    useReSyncWhatsappCatalogueMutation();
  const [disconnectWaba, DisconnectWabaResponse] = useDisconnectWahaMutation();
  const [deleteWabaAccountApi, deleteWabaAccountApiResponse] =
    useDeleteWabaAccountMutation();
  const [openWabaDetailsDrawer, setOpenWabaDetailsDrawer] = useState(false);
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });

  const [editFBM, setEditFBM] = useState(false);
  const [editCatalogue, setEditCatalogue] = useState(false);
  const [errorMsg, setErrorMsg] = useState({
    FBMId: '',
    pageID: '',
    catalogueID: '',
  });

  const [selectedTemplateTab, setSelectedTemplateTab] = useState(0);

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
  const [templateDetails, setTemplateDetails] = useState({});
  console.log('InitialJson : ', initialJson);
  const [tableData, setTableData] = useState<any>([]);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [updatedDate, setUpdatedDate] = useState<string>('');
  const [templateItemData, setTemplateItemData] = useState<string>('');

  const [metricPageSize, setMetricPageSize] = useState(pagination);
  const [metricPageNo, setMetricPageNo] = useState(1);
  const navigate = useNavigate();
  const consumptionMtricColors = ['#FFAB00', '#8C3CFF', '#0067FF', '#2ABB7F'];

  const templateTabs = [
    {
      tabName: 'Templates',
      tabIcon: SHARED_SVGS.TemplateIconComponent,
      tabWidth: 130,
    },
    {
      tabName: 'Consumption Metrics',
      tabIcon: SHARED_SVGS.LineChartComponent,
      tabWidth: 195,
    },
  ];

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
    facebookPageId: '',
    fbmId: '',
    catalogueName: '',
    catalogueID: '',
    productsSynced: 0,
    lastSyncedDate: '',
    catalogueStatus: '',
    pagination: {
      total: 0,
      page: 0,
      limit: 0,
      totalPages: 0,
    },
    refreshedMessageLimit: null,
    refreshedQualityRating: null,
    isCatalogueSyncEnable: false,
  };

  const [wabaTemplateList, setWabaTemplateList] =
    useState<WabaTemplateResponse>(defaultWabaTemplateResponse);
  const [catalogueDetails, setCatalogueDetails] =
    useState<WABACatalogueDetails>({} as WABACatalogueDetails);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const lastUpdated = useAppSelector(getLastUpdated);

  const [getTemplateListData, getTemplateListDataResponse] =
    useTemplatListMutation();
  const [getTemplateListDataRefresh, getTemplateListDataRefreshResponse] =
    useTemplatListRefreshMutation();
  const [deleteTemplateApi, deleteTemplateApiResponse] =
    useDeleteTemplateMutation();
  const [searchTemplateApi, searchTemplateApiResponse] =
    useSearchTemplateMutation();
  const [templateCustom, templateCustomResponse] = useTemplateCustomMutation();
  const [metricSummary, setMetricSummary] = useState<
    {
      label: string;
      value: number;
      charge: string;
    }[]
  >([]);

  const metricDateSelectRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CONSUMPTION_METRICS)
  );

  const [consumptionMetrics, consumptionMetricsResponse] =
    useLazyGetConsumptionReportQuery();

  const onChange = (key: string, val: any) => {
    setWabaTemplateList((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const defaultCurrencyCode = useAppSelector(getWorkspace)?.defaultCurrencyCode;
  const isINR = defaultCurrencyCode === 'INR';

  useEffect(() => {
    if (consumptionMetricsResponse?.isSuccess) {
      const consumptionMetricsData = consumptionMetricsResponse?.data;
      const updateSummary = [
        {
          label: 'Total Credits',
          value: consumptionMetricsData?.total_count,
          charge: `${getAmountByCurrencyCode(
            Number(consumptionMetricsData?.total_charge),
            isINR ? 'INR' : 'USD'
          )}`,
        },
        {
          label: 'Marketing Credits',
          value: consumptionMetricsData?.total_marketing_conversation_count,
          charge: `${getAmountByCurrencyCode(
            Number(consumptionMetricsData?.total_marketing_conversation_charge),
            isINR ? 'INR' : 'USD'
          )}`,
        },
        {
          label: 'Utility Credits',
          value: consumptionMetricsData?.total_utility_conversation_count,
          charge: `${getAmountByCurrencyCode(
            Number(consumptionMetricsData?.total_utility_conversation_charge),
            isINR ? 'INR' : 'USD'
          )}`,
        },

        {
          label: 'Service Credits',
          value: consumptionMetricsData?.total_service_conversation_count,
          charge: `${getAmountByCurrencyCode(
            Number(consumptionMetricsData?.total_service_conversation_charge),
            isINR ? 'INR' : 'USD'
          )}`,
        },
        {
          label: 'Authentication Credits',
          value: consumptionMetricsData?.total_auth_conversation_count,
          charge: `${getAmountByCurrencyCode(
            Number(consumptionMetricsData?.total_auth_conversation_charge),
            isINR ? 'INR' : 'USD'
          )}`,
        },
      ];
      setMetricSummary(updateSummary);
    }
  }, [consumptionMetricsResponse]);

  useEffect(() => {
    if (makeWabaAsDefaultResponse?.isSuccess) {
      (async () => {
        await handleGetTemplateList(filters);
      })();
      const actionToastContentData = actionToastContent({
        actionPerformed: 'updated',
        entity: 'whatsApp user',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (makeWabaAsDefaultResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Something Went Wrong',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [makeWabaAsDefaultResponse]);

  useEffect(() => {
    if (toggleWhatsappCatalogueAPIResponse?.isSuccess) {
      if (
        toggleWhatsappCatalogueAPIResponse?.originalArgs?.body
          ?.isCatalogueSyncEnable
      ) {
        syncWhatsappCatalogueApi({
          body: {
            wabaId:
              toggleWhatsappCatalogueAPIResponse?.originalArgs?.body?.wabaId ??
              '',
            workspaceId: workspaceId,
            catalogueName: wabaTemplateList?.catalogueName,
            provider: 'redington',
          },
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      } else {
        (async () => {
          await handleGetTemplateList(filters);
        })();
      }
    }
  }, [toggleWhatsappCatalogueAPIResponse]);

  useEffect(() => {
    if (syncWhatsappCatalogueApiResponse?.isSuccess) {
      setEditCatalogue(false);
      (async () => {
        await onRefreshTemplate();
      })();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            syncWhatsappCatalogueApiResponse?.data?.message ??
            'Catalog sync enabled successfully',
          description:
            syncWhatsappCatalogueApiResponse?.data?.message ??
            'Catalog sync enabled successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    }
  }, [syncWhatsappCatalogueApiResponse]);

  useEffect(() => {
    if (DisconnectWabaResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'disconnected',
        entity: 'whatsApp user',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      (async () => {
        await handleGetTemplateList(filters);
      })();
    } else if (DisconnectWabaResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: 'Something Went Wrong',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [DisconnectWabaResponse]);

  useEffect(() => {
    if (
      deleteWabaAccountApiResponse?.isSuccess &&
      deleteWabaAccountApiResponse?.data?.message ===
        'WaConfig deleted successfully'
    ) {
      (async () => {
        await handleGetTemplateList(filters);
      })();
    }
  }, [deleteWabaAccountApiResponse]);

  useEffect(() => {
    if (selectedTab === 2) {
      consumptionMetrics({
        sellerWorkspaceId: workspaceId,
        startDate: `${moment(metricDateSelectRange.startDate).format(
          'YYYY/MM/DD'
        )}`,
        endDate: `${moment(metricDateSelectRange.endDate).format(
          'YYYY/MM/DD'
        )}`,
      });
    }
  }, [selectedTab, metricPageNo, metricPageSize, metricDateSelectRange]);

  const columns = useReactTableCell(wabaTemplateConfig);

  const metricsConfig = useReactTableCell(ConsumptionMetricsConfig);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const getSelectedIds = useCallback(
    (key: any) => getSelectedFilterIds(appliedFilters, key),
    [appliedFilters]
  );

  const filters = useMemo(() => {
    const getSelectedStatus = getSelectedIds(
      ListInputItemOptions.TemplateStatus
    );
    const getSelectedCategory = getSelectedIds(
      ListInputItemOptions.TemplateCategory
    );
    const getSelectedLanguage = getSelectedIds(ListInputItemOptions.Language);
    console.log('getSelectedStatus : ', getSelectedStatus);
    console.log('getSelectedCategory : ', getSelectedCategory);
    console.log('getSelectedCategory : ', getSelectedLanguage);

    const filters = {
      status: getSelectedStatus as TemplateStatus[],
      language: getSelectedLanguage as Languages[],
      category: getSelectedCategory as TemplateCategory[],
    };
    return filters;
  }, [getSelectedIds]);
  const getDaysSinceLastUpdate = (lastUpdatedTime: string): number => {
    const lastUpdate = new Date(lastUpdatedTime);
    const now = new Date();
    const differenceInTime = now.getTime() - lastUpdate.getTime();
    return Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
  };

  const handleGetTemplateList = async (filters?: TemplateFilterPayload) => {
    console.log(workspaceId, 'return the selectedPrincpal');
    await getTemplateListData({
      sellerWorkspaceId: workspaceId,
      payload: {
        wabaId: id,
        platformFlag: selectedTab === 0 ? true : false,
        sellerWorkSpaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
        ...(filters &&
          (filters?.category.length > 0 ||
            filters?.language?.length > 0 ||
            filters?.status?.length > 0) && { filters: filters, pageNo: 1 }),
      },
    });
    // setTableData(getRowData());
    dispatch(updateRefreshTemplateList(false));
  };

  const wabaTemplatesAction = (item: any) => {
    return [
      {
        text: 'Duplicate',
        icon: SHARED_SVGS?.CloneIcon,
        fontColor: '#262626',

        onClick: async () => {
          console.log('Item receied in Kebab Menu : ', item);
          await templateCustom({
            payload: {
              wabaId: id,
              templateContent: JSON.stringify({
                ...((item?.templateDetails && item?.templateDetails) ||
                  (item?.templateBody && item?.templateBody)),
                id: '',
                name: `${item?.templateName}_copy`,
              }),
            },
            sellerWorkspaceId: selectedPrincipal?.sellerId,
          });
          await handleGetTemplateList(filters);
        },
      },
      ...(selectedTab === 1
        ? [
            {
              text: 'Delete',
              icon: SHARED_SVGS?.DeleteIcon,
              fontColor: '#262626',
              onClick: async () => {
                await deleteTemplateApi({
                  sellerWorkspaceId: workspaceId,
                  payload: {
                    templateName: item?.templateName,
                    wabaId: item?.wabaId,
                    language: item?.language,
                  },
                });
              },
            },
          ]
        : []),
    ];
  };

  const navgiteToWhatsapp = ({
    selectedTab = true,
    template,
    templateDetails,
    updatedDateArg,
  }: {
    templateDetails: any;
    selectedTab: boolean;
    updatedDateArg: string;
    template: any;
  }) => {
    console.log('Received Template: ', templateDetails);
    console.log('Received updatedDate: ', updatedDateArg);
    setinitialJson(templateDetails);
    setTemplateDetails(templateDetails);
    setTemplateItemData(template);
    setUpdatedDate(updatedDateArg);
    dispatch(
      updateLastUpdated({
        lastUpdated: `${getDaysSinceLastUpdate(updatedDateArg)}`,
        updatedDate: updatedDateArg,
      })
    );
    console.log(
      'InitialJson : ',
      initialJson,
      ' templateDetails : ',
      templateDetails
    );
  };

  const getColor = (status: string) => {
    switch (status) {
      // case 'OK':
      //   return { bgColor: '#FFEBC2', fontColor: '#734D00' };
      case 'Approved':
        return { bgColor: '#CCEFE0', fontColor: '#135439' };
      case 'Rejected':
        return { bgColor: '#F7CFC5', fontColor: '#631805' };
      // case 'In Review':
      //   return { bgColor: '#F0F0F0', fontColor: '#1F1F1F' };
      default:
        return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      case 'success':
        return 'Approved';
      case 'fail':
        return 'Rejected';
      case 'pending':
        return 'In Review';
      default:
        return status;
    }
  };

  const toTitleCase = (str: string): string => {
    return str.replace(
      /\w\S*/g,
      (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
    );
  };

  const memoizedInitialJson = useMemo(() => {
    return initialJson;
  }, [initialJson]);

  useEffect(() => {
    if (getTemplateListDataResponse && getTemplateListDataResponse?.isSuccess) {
      dispatch(updateIsTemplateListLoading(false));
      const data = getTemplateListDataResponse?.data;
      if (data) {
        setTableData(getRowData());
        setWabaTemplateList({ ...wabaTemplateList, ...data });
      }
      console.log(
        'lastUpdated : ',
        lastUpdated,
        ' ListApiResponse : ',
        getTemplateListDataResponse?.data
      );
      getTemplateListDataResponse?.data?.wabaTemplates?.forEach((template) => {
        dispatch(
          updateLastUpdated({
            lastUpdated: `${getDaysSinceLastUpdate(template?.updatedDate)}`,
            updatedDate: template?.updatedDate,
          })
        );
      });
    }
  }, [getTemplateListDataResponse]);

  useEffect(() => {
    if (
      getTemplateListDataRefreshResponse &&
      getTemplateListDataRefreshResponse?.isSuccess
    ) {
      setWabaTemplateList({
        ...wabaTemplateList,
        fbmId: getTemplateListDataRefreshResponse?.data?.data?.fbmId,
        refreshedMessageLimit:
          getTemplateListDataRefreshResponse?.data?.data?.messageLimit,
        refreshedQualityRating:
          getTemplateListDataRefreshResponse?.data?.data?.qualityRating,
        facebookPageId:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.facebookPageId ?? '',
        catalogueName:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.catalogName ?? '',
        catalogueID:
          getTemplateListDataRefreshResponse?.data?.catalogDetails?.catalogId ??
          '',
        productsSynced:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.productsCount,
        lastSyncedDate:
          getTemplateListDataRefreshResponse?.data?.catalogDetails
            ?.lastSyncedAt,
        catalogueStatus:
          getTemplateListDataRefreshResponse?.data?.catalogDetails?.status,
      });
    }
  }, [getTemplateListDataRefreshResponse]);

  const onRefreshTemplate = async () => {
    await getTemplateListDataRefresh({
      sellerWorkspaceId: workspaceId,
      payload: {
        waConfigId: getTemplateListDataResponse?.data?.id ?? '',
      },
    });
  };

  useEffect(() => {
    (async () => {
      const getSelectedStatus =
        getSelectedIds(ListInputItemOptions.TemplateStatus) ?? [];
      const getSelectedCategory =
        getSelectedIds(ListInputItemOptions.TemplateCategory) ?? [];
      const getSelectedLanguage =
        getSelectedIds(ListInputItemOptions.Language) ?? [];

      const filters = {
        status: getSelectedStatus as TemplateStatus[],
        language: getSelectedLanguage as Languages[],
        category: getSelectedCategory as TemplateCategory[],
      };
      await handleGetTemplateList(filters);
    })();
  }, [pageNo, pageSize, selectedTab, appliedFilters]);

  useEffect(() => {
    if (refreshTemplateList) {
      dispatch(updateIsTemplateListLoading(true));
      (async () => {
        await handleGetTemplateList(filters);
      })();
      dispatch(updateIsTemplateListLoading(false));
    }
  }, [refreshTemplateList]);

  useEffect(() => {
    // setTableData(getRowData());
    if (getTemplateListDataResponse?.isLoading) {
      dispatch(updateIsTemplateListLoading(true));
    }
  }, [getTemplateListDataResponse]);

  useEffect(() => {
    if (deleteTemplateApiResponse && deleteTemplateApiResponse?.isSuccess) {
      dispatch(updateRefreshTemplateList(true));
    }
  }, [deleteTemplateApiResponse]);

  useEffect(() => {
    setTableData(getRowData());
  }, [lastUpdated]);

  useEffect(() => {
    if (wabaTemplateList && wabaTemplateList?.wabaId) {
      const waConfigId = workspace?.whatsappConfigs?.find(
        (waConfig) => waConfig?.wabaId === wabaTemplateList?.wabaId
      )?.id;
      getTemplateListDataRefresh({
        sellerWorkspaceId: workspaceId,
        payload: {
          waConfigId,
        },
      });
    }
  }, [wabaTemplateList?.wabaId]);

  useEffect(() => {
    if (updateFBMDetailsResponse?.isSuccess) {
      setEditFBM(false);
      (async () => {
        await onRefreshTemplate();
      })();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            updateFBMDetailsResponse?.data?.message ??
            'FBM & Page Ids updated successfully',
          description:
            updateFBMDetailsResponse?.data?.message ??
            'FBM & Page Ids updated successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateFBMDetailsResponse?.isError) {
      //@ts-ignore
      const errorMsg = updateFBMDetailsResponse?.error?.data?.message ?? '';
      const isFbmIdError = errorMsg?.includes('FBM ID');

      setErrorMsg({
        ...errorMsg,
        ...(isFbmIdError ? { FBMId: errorMsg } : { pageID: errorMsg }),
      });
    }
  }, [updateFBMDetailsResponse]);

  useEffect(() => {
    if (updateCatalogDetailsResponse?.isSuccess) {
      setEditCatalogue(false);
      (async () => {
        await onRefreshTemplate();
      })();
      dispatch(
        updateActionToastData({
          visibility: true,
          title:
            updateCatalogDetailsResponse?.data?.message ??
            'Catalog Details updated successfully',
          description:
            updateCatalogDetailsResponse?.data?.message ??
            'Catalog Details updated successfully',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateCatalogDetailsResponse?.isError) {
      setErrorMsg({
        ...errorMsg,
        //@ts-ignore
        catalogueID: updateCatalogDetailsResponse?.error?.data?.message,
      });
    }
  }, [updateCatalogDetailsResponse]);

  useEffect(() => {
    if (
      getTemplateListDataRefreshResponse &&
      getTemplateListDataRefreshResponse?.isSuccess
    ) {
      setCatalogueDetails(
        getTemplateListDataRefreshResponse?.data?.catalogDetails
      );
    }
  }, [getTemplateListDataRefreshResponse]);

  const getRowData = () => {
    return (
      getTemplateListDataResponse?.data?.wabaTemplates?.map((item, key) => ({
        sNo: key + 1 + (pageNo - 1) * pageSize,
        templateName: (
          <div className="whatsapp-getRow" key={item?.id}>
            <div
              className="whatsapp-getRow-container"
              key={item?.id}
              onClick={() => {
                // selectedTab === 1
                // ? navgiteToWhatsapp({
                //     templateDetails:
                //       item?.templateDetails || item?.templateBody,
                //     selectedTab: true,
                //     updatedDateArg: item?.updatedDate,
                //     template: item,
                //   })
                navigate(
                  `template-manager?templateId=${item?.id}&wabaId=${
                    id || ''
                  }&pageNo=${pageNo}&pageSize=${pageSize}&screen=${
                    selectedTab === 1 ? 'edit' : 'view'
                  }&platformFlag=${selectedTab === 1 ? '1' : '0'}`
                );
                // : navgiteToWhatsapp({
                //     templateDetails:
                //       item?.templateDetails || item?.templateBody,
                //     selectedTab: false,
                //     updatedDateArg: item?.updatedDate,
                //     template: item,
                //   });
              }}
            >
              <span
                className={`whatsapp-getRow-container-text ${
                  selectedTab === 1 ? 'hover-effect' : ''
                }`}
                key={item?.id}
              >
                {(item?.templateName &&
                  item?.templateName?.length > 0 &&
                  item?.templateName) ||
                  (item?.templateDetails?.name &&
                    item?.templateDetails?.name?.length > 0 &&
                    item?.templateDetails?.name) ||
                  (item?.templateBody?.name &&
                    item?.templateBody?.name?.length > 0 &&
                    item?.templateBody?.name)}
              </span>
              {/* <div className="whatsapp-getRow-container-recent">
                <span className="whatsapp-getRow-container-recent-text">
                  New
                </span>
              </div> */}
            </div>
            <span className="whatsapp-getRow-text" key={item?.id}>
              {(
                item?.templateDetails?.category ||
                item?.category ||
                item?.templateBody?.category
              )
                ?.toLowerCase()
                ?.replace(/^\w/, (c) => c.toUpperCase())}
            </span>
          </div>
        ),
        Language: (
          <div className="whatsapp-getRow-language" key={item?.id}>
            <span className="whatsapp-getRow-language-text">
              {item?.language === 'en' ? 'English' : 'Hindi'}
            </span>
            <Tooltip
              title={
                item?.templateDetails?.components?.find(
                  (obj) => obj.type === 'BODY'
                )?.text ||
                item?.templateBody?.components?.find(
                  (obj) => obj.type === 'BODY'
                )?.text
              }
            >
              <span>
                {((text) =>
                  text.length > 60 ? text.slice(0, 60) + '...' : text)(
                  item?.templateDetails?.components?.find(
                    (obj) => obj.type === 'BODY'
                  )?.text ||
                    item?.templateBody?.components?.find(
                      (obj) => obj.type === 'BODY'
                    )?.text ||
                    ''
                )}
              </span>
            </Tooltip>
            {/* <TexWithTruncate
              title={
                item?.templateDetails?.components?.find(
                  (obj) => obj.type === 'BODY'
                )?.text ||
                item?.templateBody?.components?.find(
                  (obj) => obj.type === 'BODY'
                )?.text
              }
              truncateValue={60}
            /> */}
          </div>
        ),
        status: (
          <GetStatus
            text={getStatusLabel(item?.templateDetails?.status || item?.status)}
            bgColor={
              getColor(
                getStatusLabel(item?.templateDetails?.status || item?.status)
              ).bgColor
            }
            fontColor={
              getColor(
                getStatusLabel(item?.templateDetails?.status || item?.status)
              ).fontColor
            }
          />
        ),
        lastEdited: `${
          lastUpdated &&
          lastUpdated?.find(
            (template) => template?.updatedDate === item?.updatedDate
          )?.lastUpdated
        } days ago`,
        statusInfo: (
          <Tooltip
            title={
              item?.uploadStatusMessage && item?.uploadStatusMessage !== 'NONE'
                ? item?.uploadStatusMessage
                : item?.uploadStatusMessage !== 'NONE'
                  ? 'Rejection reason does not exist'
                  : 'None'
            }
          >
            <div
              className="primary-font-semibold"
              style={{
                width: '200px',
                display: 'flex',
                maxHeight: '80.63px',
                textAlign: 'center',
                padding: '2px',
                alignItems: 'center',
                boxSizing: 'border-box',
                overflow: 'hidden',
              }}
            >
              <GetString
                text={toTitleCase(item?.uploadStatusMessage ?? 'None')}
                fontColor={
                  item?.uploadStatusMessage?.length > 0 &&
                  item?.uploadStatusMessage !== 'NONE'
                    ? '#DD360C'
                    : '#595959'
                }
                className="primary-font-semibold"
                fontSize="16px"
                style={{
                  width: '200px',
                  lineHeight: '22px',
                  overflowWrap: 'normal',
                  overflow: 'hidden',
                  whiteSpace: 'no-wrap',
                  textOverflow: 'ellipsis',
                }}
              />
            </div>
          </Tooltip>
        ),
        action: (
          <div className="whatsapp-manager-kebab-menu">
            <KebabMenu options={wabaTemplatesAction(item)} CamId={item?.id} />
          </div>
        ),
      })) ?? []
    );
  };

  const makeWabaAsDefaultApi = (waConfigId: string, active: boolean) => {
    makeWabaAsDefault({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      waConfigId,
      provider: 'redington',
      isDefault: true,
      active,
    });
  };

  const toggleWhatsappCatalogue = (
    waconfigId: string,
    enable: boolean,
    provider: string,
    wabaId: string
  ) => {
    toggleWhatsappCatalogueAPI({
      body: {
        waConfigId: waconfigId,
        workspaceId,
        provider,
        isCatalogueSyncEnable: enable,
        wabaId,
        catalogueName: wabaTemplateList?.catalogueName,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const disconnectWabaUser = (id: string) => {
    disconnectWaba({
      id,
      sellerWorkspaceId: workspaceId,
    });
  };

  const reSyncWhatsappCatalogue = (wabaId: string) => {
    syncWhatsappCatalogueApi({
      body: {
        wabaId: wabaId,
        workspaceId: workspaceId,
        catalogueName: wabaTemplateList?.catalogueName ?? '',
        waConfigId: getTemplateListDataResponse?.data?.id,
        provider: 'redington',
        isCatalogueSyncEnable:
          getTemplateListDataResponse?.data?.isCatalogueSyncEnable,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onSaveFbm = () => {
    updateFBMDetails({
      body: {
        fbmId: wabaTemplateList?.fbmId,
        pageId: wabaTemplateList?.facebookPageId,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onSyncCatalogue = () => {
    if (getTemplateListDataResponse?.data?.wabaId) {
      syncWhatsappCatalogueApi({
        body: {
          wabaId: getTemplateListDataResponse?.data?.wabaId,
          workspaceId: workspaceId,
          catalogueName: wabaTemplateList?.catalogueName ?? workspace.spaceName,
          waConfigId: getTemplateListDataResponse?.data?.id,
          provider: 'redington',
          isCatalogueSyncEnable:
            getTemplateListDataResponse?.data?.isCatalogueSyncEnable,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  };

  const onSaveCatalogue = () => {
    updateCatalogDetails({
      body: {
        catalogueName: wabaTemplateList?.catalogueName ?? workspace.spaceName,
        catalogId: wabaTemplateList?.catalogueID,
        wabaId: getTemplateListDataResponse?.data?.wabaId ?? '',
        waConfigId: getTemplateListDataResponse?.data?.id ?? '',
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const apiResponseData = {
    fbmId: getTemplateListDataRefreshResponse?.data?.data?.fbmId ?? '',
    facebookPageId:
      getTemplateListDataRefreshResponse?.data?.catalogDetails
        ?.facebookPageId ?? '',
    catalogueName:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.catalogName ??
      '',
    catalogueID:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.catalogId ?? '',
    productsSynced: `${getTemplateListDataRefreshResponse?.data?.catalogDetails?.productsCount}`,
    lastSyncedDate:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.lastSyncedAt ??
      '',
    catalogueStatus:
      getTemplateListDataRefreshResponse?.data?.catalogDetails?.status ?? '',
    isCoexistence:
      getTemplateListDataRefreshResponse?.data?.data?.isCoexistence,
    wabaId: getTemplateListDataRefreshResponse?.data?.data?.wabaId ?? '',
    displayName:
      getTemplateListDataRefreshResponse?.data?.data?.displayName ?? '',
  };

  return {
    getRowData,
    columns,
    metricsConfig,
    wabaTemplateList,
    initialJson: memoizedInitialJson,
    setInitialJson: setinitialJson,
    pageNo,
    getStatusLabel,
    getColor,
    setPageNo,
    setMetricPageNo,
    metricPageNo,
    metricPageSize,
    setMetricPageSize,
    pageSize,
    setPageSize,
    getTemplateListDataResponse,
    deleteTemplateApiResponse,
    templateItemData,
    searchTemplateApiResponse,
    setSelectedTab,
    searchTemplateApi,
    selectedTab,
    templateDetails,
    setTemplateDetails,
    handleGetTemplateList,
    templateCustom,
    templateCustomResponse,
    updatedDate,
    workspaceId,
    id,
    navgiteToWhatsapp,
    setWabaTemplateList,
    tableData,
    setTableData,
    wabaTemplateConfig,
    consumptionMetricsResponse,
    metricSummary,
    consumptionMtricColors,
    onRefreshTemplate,
    catalogueDetails,
    makeWabaAsDefaultApi,
    toggleWhatsappCatalogue,
    disconnectWabaUser,
    reSyncWhatsappCatalogue,
    warningModal,
    setWarningModal,
    deleteWabaAccountApi,
    openWabaDetailsDrawer,
    setOpenWabaDetailsDrawer,
    selectedTemplateTab,
    setSelectedTemplateTab,
    templateTabs,
    editFBM,
    setEditFBM,
    editCatalogue,
    setEditCatalogue,
    errorMsg,
    setErrorMsg,
    onChange,
    isINR,
    onSaveFbm,
    isFbmLoading: updateFBMDetailsResponse?.isLoading,
    onSyncCatalogue,
    onSaveCatalogue,
    isCatalogueSyncLoading: syncWhatsappCatalogueApiResponse?.isLoading,
    apiResponseData,
    isDataLoading:
      getTemplateListDataRefreshResponse?.isLoading ||
      getTemplateListDataRefreshResponse?.isUninitialized,
  };
};
