import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersList } from '../configs/customers';
import { parsedCustomersList } from '../configs/parsedCustomers';
import { scheduleLevelCustomers } from '../configs/schedule-level-customers';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  getAppliedFilters,
  getPaginationKey,
  getSearchActiveScreen,
  getSearchKey,
  getWorkspace,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetCustomerFilterQuery,
  TreeInputItemOptions,
  useLazyGetCustomerListQuery,
  CampaignCustomer,
  useLazyGetCampaignCustomersQuery,
  useCreateCampaignMutation,
  getActionToastData,
  updateSearchActive,
  updateSearchKey,
  dispatch,
  CampaignDataProps,
  useDeleteCampaignAudienceMutation,
  DeleteCampaignAudienceRequest,
  MultiToastType,
  updateActionToastData,
  TreeInput,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';

import React, { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import _ from 'lodash';
import { useLocation, useSearchParams } from 'react-router-dom';
import { getSelectedPaths } from '@zonofi/commerce-common';
import { SVGS } from '@zonofi/commerce-design-system';

interface CustomersListHookProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  addCustomerSuccess: (newIds: any) => void;
  openCustomerUploadDrawer: boolean;
  draftCampaignId?: string;
  closeDetailsDrawer?: () => void;
}

export const useCustomersList = (props: CustomersListHookProps) => {
  const {
    campaignData,
    onChange,
    addCustomerSuccess,
    setOpenCustomersDrawer,
    openCustomersDrawer,
    openCustomerUploadDrawer,
    draftCampaignId,
    closeDetailsDrawer,
  } = props;
  const {
    customersIds,
    draftCustomerIds,
    assignedCustomerIds,
    assignedParsedCustomerIds,
  } = campaignData;
  const [FetchCustomerList, customersListResponse] =
    useLazyGetCustomerListQuery();
  const [deleteCampaignAudience, deleteCampaignAudienceResponse] =
    useDeleteCampaignAudienceMutation();
  const actionToastData = useAppSelector(getActionToastData);
  const [selectedAllCustomers, setSelectedAllCustomers] =
    useState<boolean>(false);
  const [parsedSelectedCustomers, setParsedSelectedCustomers] =
    useState<boolean>(false);
  const [popup, setPopup] = useState(
    campaignData?.scheduleCustomerLevel ? false : true
  );
  const [scheduleNow, setScheduleNow] = useState(false);

  const [sortBy, setSortBy] = useState('');
  const [customerFilter] = useLazyGetCustomerFilterQuery();
  const cfaView =
    useGetLoggedInUserType() === 'cfa' || useGetLoggedInUserType() === 'sales';
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [searchAddPageSize, setSearchAddPageSize] = useState(pagination);
  const [searchAddPageNo, setSearchAddPageNo] = useState(1);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const [customersAdded, setCustomersAdded] = useState<boolean>(false);
  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();
  const [openCampaignReccurence, setOpenCampaignReccurence] = useState<{
    open: boolean;
    id: string;
  }>({
    open: false,
    id: '',
  });

  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

  const location = useLocation();

  const [params] = useSearchParams();
  const journeyId = params?.get('journeyId');

  const campaignId = location?.pathname?.split('/')?.at(-1) || '';

  const flattenSelectedTreeData = (treeData, parentId = null) => {
    const selectedItems = [];

    for (const item of treeData) {
      if (item.selected) {
        selectedItems.push({
          ...item,
          parentId,
        });
      }

      // If the item has nested TreeData, recurse into it
      if (item.TreeData) {
        selectedItems.push(...flattenSelectedTreeData(item.TreeData, item.id));
      }
    }

    return selectedItems;
  };

  const updateIntoSelectedPage = (id: string) => {
    if (parsedSelectedCustomers) {
      const currentPageIds =
        customersData
          ?.filter((item) => item.inviteId !== id) // exclude the given id
          ?.map((item) => item.inviteId) ?? [];
      onChange('customersIds', currentPageIds);
      setParsedSelectedCustomers(false);
    } else {
      const currentPageIds =
        customersListResponse?.data?.customers
          ?.filter(
            (x) =>
              x.id !== id &&
              !assignedCustomerIds?.includes(x?.id) &&
              !(x?.isActive === 0)
          )
          ?.map((item) => item.id) || [];
      onChange('draftCustomerIds', currentPageIds);
      setSelectedAllCustomers(false);
    }
  };

  const checkboxData = {
    checkboxIcon: (() => {
      if (selectedAllCustomers) return SHARED_SVGS.CheckBoxZonoBlue;
      if (!draftCustomerIds?.length) {
        return SVGS.DefaultCheck;
      }

      const currentPageIds =
        customersListResponse?.data?.customers
          ?.filter(
            (x) => !assignedCustomerIds?.includes(x?.id) && !(x?.isActive === 0)
          )
          ?.map((item) => item.id) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        draftCustomerIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SVGS.DefaultCheck;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SVGS.Checked;
      }
      return SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds =
        customersListResponse?.data?.customers
          ?.filter(
            (x) => !assignedCustomerIds?.includes(x?.id) && !(x?.isActive === 0)
          )
          ?.map((item) => item.id) || [];

      if (currentPageIds?.every((id) => draftCustomerIds?.includes(id))) {
        // Deselect only the customers from current page
        const currentPageIds = customersListResponse?.data?.customers
          ?.filter(
            (x) => !assignedCustomerIds?.includes(x?.id) && !(x?.isActive === 0)
          )
          ?.map((item) => item.id);
        const newSelectedIds = draftCustomerIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        onChange('draftCustomerIds', newSelectedIds);
        setSelectedAllCustomers(false);
      } else {
        // Add current page customers to existing selection
        const currentPageIds =
          customersListResponse?.data?.customers
            ?.filter(
              (x) =>
                !assignedCustomerIds?.includes(x?.id) && !(x?.isActive === 0)
            )
            ?.map((item) => item.id) ?? [];
        const newSelectedIds = Array.from(
          new Set([...(draftCustomerIds ?? []), ...currentPageIds])
        );

        onChange('draftCustomerIds', newSelectedIds);
      }
    },
    options: [
      {
        text: 'Select this page',
        onClick: () => {
          const currentPageIds =
            customersListResponse?.data?.customers
              ?.filter(
                (x) =>
                  !assignedCustomerIds?.includes(x?.id) && !(x?.isActive === 0)
              )
              ?.map((item) => item.id) ?? [];
          if (selectedAllCustomers) {
            onChange('draftCustomerIds', currentPageIds);
          } else {
            const newSelectedIds = [
              ...(draftCustomerIds ?? []),
              ...currentPageIds.filter(
                (id) => !(draftCustomerIds ?? []).includes(id)
              ),
            ];

            onChange('draftCustomerIds', newSelectedIds);
          }

          setSelectedAllCustomers(false);
        },
      },
      {
        text: 'Select all customers',
        onClick: () => {
          setSelectedAllCustomers(true);
        },
      },
    ],
  };

  const onAddCustomersToCampaign = async (
    customerIds: string[],
    campaignId: string
  ) => {
    let reqPayload: any = {
      sendNow: false,
    };

    const newCustomerIds = customerIds?.filter(
      (id) => !campaignData.assignedCustomerIds?.includes(id)
    );
    const appliedFilterpayload = appliedFilterFn();

    if (selectedAllCustomers) {
      reqPayload = {
        ...reqPayload,
        isSelectAllCustomers: true,
        filters: appliedFilterpayload,
      };
    } else if (newCustomerIds && !_.isEmpty(newCustomerIds)) {
      reqPayload = {
        ...reqPayload,
        customerIds: newCustomerIds?.filter((x) => !_.isUndefined(x)),
        scheduleScope: 'CAMPAIGN',
      };
    }
    reqPayload = {
      ...reqPayload,
      id:
        draftCampaignId ||
        campaignData?.selectedCampaignId ||
        journeyId ||
        campaignId,
    };
    await createCampaign({
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
      body: reqPayload,
    });
  };

  const getCampaignCustomer = (searchText?: string) => {
    fetchCampaignCustomer({
      id:
        draftCampaignId ||
        campaignData?.selectedCampaignId ||
        journeyId ||
        campaignId,
      workspaceId: workspace.id,
      ...(!_.isUndefined(searchText)
        ? {}
        : !_.isEmpty(searchKey)
          ? { searchKey }
          : {}),
      pageNo: pageNo,
      pageSize: pageSize,
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (deleteCampaignAudienceResponse?.isSuccess) {
      getCampaignCustomer();
      const idsToDelete =
        deleteCampaignAudienceResponse?.originalArgs?.body?.customerIds;
      const newData =
        campaignData?.customerLevelCampaignFrequency?.filter(
          (x) => x?.inviteId && !idsToDelete?.includes(x?.inviteId)
        ) ?? [];
      onChange('customerLevelCampaignFrequency', newData);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Customers Removed Successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
      setParsedSelectedCustomers(false);
    } else if (deleteCampaignAudienceResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `failed to removed customers`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [deleteCampaignAudienceResponse]);

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      getCampaignCustomer();
      if (campaignId || draftCampaignId) {
        addCustomerSuccess(draftCustomerIds);
      }
      closeDetailsDrawer && closeDetailsDrawer();
      if (campaignData?.scheduleCustomerLevel) {
        const ids: string[] =
          createCampaignResponse?.originalArgs?.body?.customerIds ?? [];

        const data = ids?.map((x, index) => ({
          startDate: campaignData?.startDate,
          startTime: campaignData?.startTime,
          repeatFrequency: '',
          repeatType: '',
          endDate: '',
          weekDays: '',
          triggerOnDay: '',
          triggerOnWeekDay: '',
          isTriggerOnDay: false,
          inviteId: x,
          index: index,
        }));
        onChange('customerLevelCampaignFrequency', [
          ...(campaignData?.customerLevelCampaignFrequency ?? []),
          ...data,
        ]);
      }
    } else if (createCampaignResponse.isError) {
      closeDetailsDrawer && closeDetailsDrawer();
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `failed to add customers`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [createCampaignResponse]);

  useEffect(() => {
    getCampaignCustomer();
  }, [
    campaignData?.selectedCampaignId,
    openCustomerUploadDrawer,
    pageSize,
    pageNo,
  ]);

  useEffect(() => {
    buildData();
  }, [
    searchAddPageNo,
    searchAddPageSize,
    openCustomersDrawer,
    openCustomersDrawer
      ? Object.keys(appliedFilters)?.length && appliedFilters
      : null,
  ]);

  useEffect(() => {
    if (openCustomersDrawer) {
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      onChange('draftCustomerIds', []);
    }
  }, [openCustomersDrawer]);

  const searchAddCustomers = () => {
    if (
      ((campaignData?.selectedCampaignId || parsedSelectedCustomers) &&
        !_.isEmpty(campaignData?.selectedCampaignId)) ||
      campaignId ||
      draftCampaignId
    ) {
      onAddCustomersToCampaign(
        draftCustomerIds ?? [],
        draftCampaignId || campaignData?.selectedCampaignId || campaignId
      );
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      dispatch(clearAppliedFilter());
    }
  };

  useEffect(() => {
    if (
      campaignCustomersResponse?.data &&
      campaignCustomersResponse?.isSuccess
    ) {
      const customersData = campaignCustomersResponse?.data?.data?.customers;
      setOpenCustomersDrawer(false);
      // closeDetailsDrawer && closeDetailsDrawer();
      onChange(
        'customersIds',
        customersData?.map((x) => x?.inviteId)
      );
      onChange(
        'totalCustomers',
        campaignCustomersResponse?.data?.data?.totalItems
      );
    }
  }, [campaignCustomersResponse]);

  const customersData = [
    ...(campaignCustomersResponse?.data?.data?.customers ?? []),
  ];

  const parsedCheckboxData = {
    checkboxIcon: (() => {
      if (parsedSelectedCustomers) return SHARED_SVGS.CheckBoxZonoBlue;
      if (!assignedParsedCustomerIds?.length) {
        return SVGS.DefaultCheck;
      }

      const currentPageIds = customersData?.map((item) => item.inviteId) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        assignedParsedCustomerIds.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SVGS.DefaultCheck;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SVGS.Checked;
      }
      return SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds = customersData?.map((item) => item?.inviteId) || [];

      if (
        currentPageIds?.every((id) => assignedParsedCustomerIds?.includes(id))
      ) {
        // Deselect only the customers from current page
        const currentPageIds = customersData.map((item) => item.inviteId);
        const newSelectedIds = assignedParsedCustomerIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        onChange('assignedParsedCustomerIds', newSelectedIds);
        setParsedSelectedCustomers(false);
      } else {
        // Add current page customers to existing selection
        const currentPageIds =
          customersData?.map((item) => item.inviteId) ?? [];
        const newSelectedIds = Array.from(
          new Set([...(assignedParsedCustomerIds ?? []), ...currentPageIds])
        );

        onChange('assignedParsedCustomerIds', newSelectedIds);
      }
    },
    options: [
      {
        text: 'Select this page',
        onClick: () => {
          setParsedSelectedCustomers(false);
          const currentPageIds =
            customersData?.map((item) => item.inviteId) ?? [];
          const newSelectedIds = Array.from(
            new Set([...(assignedParsedCustomerIds ?? []), ...currentPageIds])
          );

          onChange('assignedParsedCustomerIds', newSelectedIds);
        },
      },
      {
        text: 'Select all customers',
        onClick: () => {
          setParsedSelectedCustomers(true);
        },
      },
    ],
  };

  const statusCode: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.customerStatus]?.filter(
      (x) => x.selected
    );
  let isActive;
  let statusArray: boolean[] = [];
  statusCode?.forEach((x) => {
    if (x.value === 'Unlocked') {
      statusArray = [...statusArray, true];
    } else if (x.value === 'Locked') {
      statusArray = [...statusArray, false];
    }
  });
  const selectedRoutes: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
      (x) => x.selected
    );
  const selectedDivisions: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
      (x) => x.selected
    );

  const selectRoutes =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes] || []
      )) ||
    [];

  const selectDynamicSegments =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadDynamicSegments
        ] || []
      )) ||
    [];

  const selectedSegment =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments] || []
      )) ||
    [];
  const customerLifecycle =
    (appliedFilters?.treeInputItem &&
      getSelectedPaths(
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadCustomerLifeCycleGroups
        ] || []
      )) ||
    [];

  if (statusArray?.length > 0) {
    const regexPattern = new RegExp('true');
    isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
  }

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const mobileNumber =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

  const appliedFilterFn = () => {
    let payloadObj: any = {};
    const selectedCustomers: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );
    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );
    const selectedCfa: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.cfa]?.filter(
        (x) => x.selected
      );
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (customerLifecycle?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerLifeCycleGroups: customerLifecycle,
      };
    }
    if (selectRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        routes: selectRoutes,
      };
    }
    if (selectDynamicSegments?.length > 0) {
      payloadObj = {
        ...payloadObj,
        dynamicSegments: selectDynamicSegments,
      };
    }
    if (selectedSegment?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customer_segment: selectedSegment,
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }
    if (selectedCfa?.length > 0) {
      payloadObj = {
        ...payloadObj,
        cfaIds: selectedCfa.map((x) => x?.id),
      };
    }

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }

    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }

    const getOnBoardingStatus = () => {
      const onBoardingStatus: InputItem[] =
        appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[
          ListInputItemOptions.onboardingStatus
        ]?.filter((x) => x.selected);

      const status = onBoardingStatus?.map((x) => {
        if (x.value === 'Not Invited') {
          return 'N';
        } else if (x.value === 'Invited') {
          return 'P';
        } else if (x.value === 'Accepted') {
          return 'A';
        }
        return '';
      });

      return status;
    };

    const onboardingStatus = getOnBoardingStatus();
    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }
    return payloadObj;
  };

  const buildData = async (searchText?: string) => {
    let payloadObj: any = {
      workspaceId: workspace?.id,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: searchAddPageNo,
      pageSize: searchAddPageSize,
      ...(!_.isUndefined(searchText)
        ? {}
        : !_.isEmpty(searchKey)
          ? { searchKey }
          : {}),
    };
    const appliedFilterPayload = appliedFilterFn();
    payloadObj = { ...payloadObj, ...appliedFilterPayload };

    customerFilter({
      sellerWorkspaceId: workspace?.id,
    });
    if (cfaView) {
      payloadObj = {
        ...payloadObj,
        includeOrderCount: 1,
      };
    }
    await FetchCustomerList(payloadObj);
  };

  const onClearSelection = (status: boolean) => {
    if (openCustomersDrawer) {
      setSelectedAllCustomers(!status);
      onChange('draftCustomerIds', []);
    } else {
      setParsedSelectedCustomers(!status);
      onChange('customersIds', []);
    }

    // setParsedSelectedCustomers(!status);
  };

  const getStatus = (status: number | undefined) => {
    switch (status) {
      case 0:
        return {
          text: 'Locked',
          bgColor: '#fdf3ec',
          fontColor: '#F08943',
        };
      default:
        return {
          text: 'Unlocked',
          bgColor: '#4F9E521A',
          fontColor: '#4F9E52',
        };
    }
  };
  const columns = useReactTableCell(
    customersList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const parsedColumns = useReactTableCell(
    campaignData?.scheduleCustomerLevel
      ? scheduleLevelCustomers
      : parsedCustomersList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    parsedCheckboxData
  );

  const handleKeyEnter = () => {
    getCampaignCustomer();
  };

  const onSearchSelectEnter = () => {
    buildData();
  };

  const handleCancelSearch = () => {
    getCampaignCustomer('');
  };

  const handleSearchSelectCancelSearch = () => {
    buildData('');
  };

  const setCustomerIds = (customerIds: string[]) => {
    if (campaignData?.customersIds) {
      onChange('customersIds', [
        ...campaignData?.customersIds?.filter((x) => !customerIds?.includes(x)),
      ]);
    }
  };

  const removeCustomer = async (customerIds: string[]) => {
    if (
      (campaignData?.selectedCampaignId &&
        !_.isEmpty(campaignData?.selectedCampaignId)) ||
      campaignId
    ) {
      let payload: DeleteCampaignAudienceRequest = {
        campaignId:
          draftCampaignId || campaignData?.selectedCampaignId || campaignId,
        workspaceId: workspace.id,
        body: {
          audienceType: 'static',
          ...(parsedSelectedCustomers ? { isSelectAllCustomers: true } : {}),
          customerIds: customerIds,
        },
      };
      await deleteCampaignAudience(payload);
      setSelectedAllCustomers(false);

      // await removeCustomerFromCampaign({
      //   campaignId: campaignData?.selectedCampaignId || campaignId,
      //   sellerWorkspaceId: workspace.id,
      //   customerIds,
      // });
      setCustomerIds(customerIds);
    }
  };

  return {
    columns,
    parsedColumns,
    customersAdded,
    setCustomersAdded,
    customersListResponse,
    campaignCustomersResponse,
    customersData: customersData,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    getStatus,
    searchAddCustomers,
    handleKeyEnter,
    removeCustomer,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    actionToastData,
    parsedCheckboxData,
    onSearchSelectEnter,
    handleCancelSearch,
    handleSearchSelectCancelSearch,
    isCampaignCustomersLoading:
      campaignCustomersResponse?.isLoading ||
      campaignCustomersResponse?.isFetching,
    isSearchAddCustomersLoading:
      customersListResponse?.isLoading || customersListResponse?.isFetching,
    isMappingLoading:
      createCampaignResponse?.isLoading || campaignCustomersResponse?.isLoading,
    selectedAllCustomers,
    onClearSelection,
    parsedSelectedCustomers,
    updateIntoSelectedPage,
    setPopup,
    popup,
    scheduleNow,
    setScheduleNow,
    openCampaignReccurence,
    setOpenCampaignReccurence,
  };
};
