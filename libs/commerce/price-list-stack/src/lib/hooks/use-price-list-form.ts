import {
  PriceListState,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListSearchQuery,
  ScreenNameEnums,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
  getAppliedFilters,
  getSelectedFilterIds,
  useLazyValidatePriceListQuery,
  useLazyGetCustomerFilterQuery,
  FolderItem,
  getSearchKey,
  InputItem,
  ListInputItemOptions,
  TreeInputItemOptions,
  StringInputItemOptions,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import dayjs from 'dayjs';
import moment from 'moment';
import React, { useEffect, useMemo, useState } from 'react';
import { cfaCriteria, customersCriteria } from '../config';
import { SHARED_SVGS, SidebarIcons } from '@zonofi/shared';
import _ from 'lodash';

export const usePriceListForm = (props: {
  priceListData: PriceListState;
  onChange: (key: string, val: any) => any;
}) => {
  const { priceListData, onChange } = props;
  const [getSegementReq, segementRes] = useLazyGetAllGroupsQuery();
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  const [customerFilter] = useLazyGetCustomerFilterQuery();
  const [openAddCriteriaDrawer, setOpenAddCriteriaDrawer] = useState(false);
  const searchKey = useAppSelector(getSearchKey);
  const [validatePriceListReq, validatePriceListRes] =
    useLazyValidatePriceListQuery();
  const [params] = useSearchParams();

  const cfaView =
    useGetLoggedInUserType() === 'cfa' || useGetLoggedInUserType() === 'sales';

  const [validateCode, setValidateCode] = useState({
    err: false,
    msg: '',
  });

  const updatePriceList = params?.get('updatePriceList');

  const [customerRequest, customerRes] = useLazyGetCustomerListSearchQuery();
  const selectedPrincipal = useAppSelector(getWorkspaceId);

  const cfaIds = priceListData?.cfaData?.map((cfa) => cfa.cfaId);
  const segment = priceListData?.segmentsData?.map((segment) => segment.name);

  const appliedFilters = useAppSelector(getAppliedFilters);

  useEffect(() => {
    if (priceListData?.code !== '' && !updatePriceList) {
      validatePriceListReq({
        sellerWorkspaceId: selectedPrincipal,
        priceListCode: priceListData?.code,
      });
    }
  }, [priceListData?.code]);

  const getSelectedIds = (key: any) =>
    getSelectedFilterIds(appliedFilters, key);

  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.PRICE_LIST_CRITERIA_LIST);

  const appliedCustomerFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.CUSTOMER_SCREEN)
  );

  const flattenSelectedTreeData = (treeData: any, parentId: any) => {
    const selectedItems = [];
    for (const item of treeData) {
      if (item.selected) {
        selectedItems.push({
          ...item,
          ...(parentId ? { parentId } : { parentId: null }),
        });
      }

      if (item.TreeData) {
        selectedItems.push(...flattenSelectedTreeData(item.TreeData, item.id));
      }
    }

    return selectedItems;
  };

  const { pageSize } = useMemo(() => {
    const { pageNo, pageSize } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      dateRange: {},
    };
  }, [userViewPreference]);

  useEffect(() => {
    getPreferences();
  }, []);

  const getCriteria = (searchKey?: string) => {
    if (priceListData?.selectedCriteria === 'cfa') {
      cfaRequest({ workspaceId: selectedPrincipal, pageNo, pageSize });
    } else if (priceListData?.selectedCriteria === 'segment') {
      getSegementReq({
        sellerWorkspaceId: selectedPrincipal,
        customerGroupTypes: ['SEGMENT', 'CUSTOMER_LIFE_CYCLE'],
      });
    } else if (priceListData?.selectedCriteria === 'customer') {
      const customerCode = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.customerCode]
        : '';
      const mobileNumber = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber]
        : '';

      const statusCode: InputItem[] = appliedFilters?.listInputItem
        ? appliedFilters?.listInputItem[
            ListInputItemOptions.customerStatus
          ]?.filter((x) => x.selected)
        : [];

      let isActive;

      let statusArray: boolean[] = [];
      statusCode?.forEach((x) => {
        if (x.value === 'Unlocked') {
          statusArray = [...statusArray, true];
        } else if (x.value === 'Locked') {
          statusArray = [...statusArray, false];
        }
      });

      if (statusArray?.length > 0) {
        const regexPattern = new RegExp('true');
        isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
      }

      let payloadObj: any = {
        workspaceId: selectedPrincipal,
        includeWorkspaceMembers: 1,
        pageNo,
        pageSize,
        cfaIds: cfaIds || [],
        pinCodes: segment || [],
        ...(searchKey && !_.isEmpty(searchKey) ? { searchKey } : {}),
      };

      const selectedCustomers: InputItem[] = appliedFilters?.listInputItem
        ? appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
            (x) => x.selected
          )
        : [];

      const selectedRoutes: InputItem[] = appliedFilters?.listInputItem
        ? appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
            (x) => x.selected
          )
        : [];

      const selectedDivisions: InputItem[] = appliedFilters?.listInputItem
        ? appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
            (x) => x.selected
          )
        : [];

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

      const selectRoutes: any =
        appliedFilters?.treeInputItem &&
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadRoutes
        ].flatMap((route) => {
          const topLevelSelection = route.selected ? [route] : [];

          const treeDataSelection = route?.TreeData
            ? flattenSelectedTreeData(route.TreeData, route.id)
            : [];

          return [...topLevelSelection, ...treeDataSelection];
        });

      const selectedSegement: any =
        appliedFilters?.treeInputItem &&
        appliedFilters?.treeInputItem[
          TreeInputItemOptions.threadSegments
        ].flatMap((segment) => {
          const topLevelSelection = segment.selected ? [segment] : [];
          const treeDataSelection = segment.TreeData
            ? flattenSelectedTreeData(segment.TreeData, segment.id)
            : [];
          return [...topLevelSelection, ...treeDataSelection];
        });

      if (selectRoutes?.length > 0 || selectedSegement?.length > 0) {
        const routesIds = selectRoutes?.map((x: any) => x.id);
        const segmentIds = selectedSegement?.map((x: any) => x.id);

        payloadObj = {
          ...payloadObj,
          routes: routesIds,
          customer_segment: segmentIds,
        };
      }
      if (selectedDivisions?.length > 0) {
        payloadObj = {
          ...payloadObj,
          divisionIds: selectedDivisions.map((x) => x.id),
        };
      }

      if (mobileNumber?.length > 0) {
        payloadObj = { ...payloadObj, searchKey: mobileNumber };
      }

      if (statusArray?.length > 0) {
        payloadObj = { ...payloadObj, isActive };
      }

      const getOnBoardingStatus = () => {
        const onBoardingStatus: InputItem[] = appliedFilters?.listInputItem
          ? appliedFilters?.listInputItem[
              ListInputItemOptions.onboardingStatus
            ]?.filter((x) => x.selected)
          : [];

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

      customerFilter({
        sellerWorkspaceId: selectedPrincipal,
      });
      if (cfaView) {
        payloadObj = {
          ...payloadObj,
          includeOrderCount: 1,
        };
      }

      customerRequest(payloadObj);
    }
  };

  useEffect(() => {
    getCriteria();
  }, [
    openAddCriteriaDrawer,
    pageNo,
    pageSize,
    JSON.stringify(appliedCustomerFilters),
    userViewPreference,
    getUserViewPreferenceResponse,
    appliedFilters,
  ]);

  useEffect(() => {
    if (validatePriceListRes.isError) {
      const res = validatePriceListRes.error as any;
      setValidateCode({
        err: res.data.status === 'Failed',
        msg: res.data.message,
      });
    } else if (validatePriceListRes.isSuccess) {
      setValidateCode({
        err: false,
        msg: '',
      });
    }
  }, [validatePriceListRes]);

  const onDateChange = (name: string, val: any) => {
    const date = dayjs(val).format('YYYY-MM-DD');
    if (priceListData.dateSelected === 'activateToday') {
      onChange('startDate', moment().format('YYYY-MM-DD'));
    }
    onChange(name, date);
  };

  useEffect(() => {
    if (priceListData?.selectedCriteria === 'cfa') {
      cfaRequest({ workspaceId: selectedPrincipal });
    } else if (priceListData?.selectedCriteria === 'segment') {
      getSegementReq({
        sellerWorkspaceId: selectedPrincipal,
        customerGroupTypes: ['SEGMENT', 'CUSTOMER_LIFE_CYCLE'],
      });
    } else if (priceListData?.selectedCriteria === 'customer') {
      customerRequest({
        workspaceId: selectedPrincipal,
        cfaIds: cfaIds || [],
        pinCodes: segment || [],
      });
    }
  }, [openAddCriteriaDrawer]);

  const criteriaData = {
    cfaData: {
      data: cfaResponse?.data?.cfas ?? [],
      isLoading: cfaResponse?.isLoading || cfaResponse?.isFetching,
      isError: cfaResponse?.isError,
    },
    segmentData: {
      data: [
        ...(segementRes?.data?.find(
          (x) => x?.groupType === 'CUSTOMER_LIFE_CYCLE'
        )?.folders ?? []),
        ...(segementRes?.data?.find((x) => x?.groupType === 'SEGMENT')
          ?.folders ?? []),
      ],
      isLoading: segementRes?.isLoading || segementRes?.isFetching,
      isError: segementRes?.isError,
    },
    customerData: {
      data: customerRes?.data?.customers ?? [],
      isLoading: customerRes?.isLoading || customerRes?.isFetching,
      isError: customerRes?.isError,
    },
  };

  const criteriaOptions = [
    {
      name: 'Customers',
      id: 'customer',
      icon: SHARED_SVGS.UserIcon,
    },
    {
      name: 'CFAs',
      id: 'cfa',
      icon: SidebarIcons.Cfa,
    },
    {
      name: 'Segments',
      id: 'segment',
      icon: SHARED_SVGS.dynamicSegment,
    },
  ];

  const getCheckboxData = (
    allIds: string[] | undefined,
    selectedIds: string[] | undefined,
    field: string,
    onChange: (key: string, value: any) => void,
    draftField?: string
  ) => {
    const hasIds = allIds?.length;
    const selectedCount = selectedIds?.length ?? 0;

    const checkboxIcon = (() => {
      if (!hasIds) return SHARED_SVGS.UncheckedBox;
      if (selectedCount === 0) return SHARED_SVGS.UncheckedBox;
      if (selectedIds?.every((x) => allIds?.includes(x)))
        return SHARED_SVGS.CheckBoxZonoBlue;
      return SHARED_SVGS.Neutral;
    })();

    const handleCheckboxClick = () => {
      const isAllSelected = selectedIds?.every((x) => allIds?.includes(x));
      const ids = selectedIds ?? [];
      const remainIds = allIds ? allIds?.filter((x) => !ids?.includes(x)) : [];

      onChange(
        field,
        isAllSelected
          ? (remainIds ?? [])
          : ([...(allIds ?? []), ...(selectedIds ?? [])] ?? [])
      );

      if (draftField) {
        const selectedData =
          draftField === 'draftCustomerData'
            ? (customerRes?.data?.customers
                ?.filter((x) => x?.isActive === 1)
                ?.map((item) => ({
                  id: item?.id,
                  customerName: item?.name ?? '',
                  customerCode: item?.customerCode ?? '',
                  firmName: item?.companyName ?? '',
                  phoneNumber: item?.phone ?? '',
                })) ?? [])
            : (cfaResponse?.data?.cfas?.map((item) => ({
                cfaId: item?.id,
                cfaName: item?.supplierName,
                cfaCode: item?.fulfillmentLocationCode,
                city: `${item?.cityName}, ${item?.stateName}`,
                mobile: item?.phone,
                pinCode: item?.postalCode,
              })) ?? []);
        const data =
          draftField === 'draftCustomerData'
            ? (priceListData?.draftCustomerData ?? [])
            : (priceListData?.draftCfaData ?? []);
        onChange(
          draftField,
          isAllSelected ? data : ([...data, ...selectedData] ?? [])
        );
      }
    };

    return { checkboxIcon, handleCheckboxClick };
  };

  const currentPageCustomerIds =
    customerRes?.data?.customers?.map((x) => x?.id) ?? [];
  const currentPagecfaIds = cfaResponse?.data?.cfas?.map((x) => x?.id) ?? [];

  const customerCheckboxData = getCheckboxData(
    priceListData?.customersData?.map((x) => x?.id),
    priceListData?.draftCustomerIds?.length > 0
      ? priceListData?.customersData?.map((x) => x?.id)
      : [],
    'draftCustomerIds',
    onChange
  );

  const draftCustomerCheckboxData = getCheckboxData(
    priceListData?.customerIds,
    currentPageCustomerIds,
    'customerIds',
    onChange,
    'draftCustomerData'
  );
  const cfaCheckboxData = getCheckboxData(
    priceListData?.cfaData?.map((x) => x?.cfaId),
    priceListData?.draftCfaIds?.length > 0
      ? priceListData?.cfaData?.map((x) => x?.cfaId)
      : [],
    'draftCfaIds',
    onChange
  );

  const draftCfaCheckboxData = getCheckboxData(
    priceListData?.cfaIds,
    currentPagecfaIds,
    'cfaIds',
    onChange,
    'draftCfaData'
  );

  const onSearchSelectEnter = () => {
    getCriteria(searchKey);
  };

  const handleCancelSearch = () => {
    getCriteria();
  };

  const customerColumns = useReactTableCell(
    customersCriteria,
    () => {},
    '',
    () => {},
    '',
    () => {},
    customerCheckboxData
  );
  const draftCustomerColumns = useReactTableCell(
    customersCriteria,
    () => {},
    '',
    () => {},
    '',
    () => {},
    draftCustomerCheckboxData
  );

  const cfaColumns = useReactTableCell(
    cfaCriteria,
    () => {},
    '',
    () => {},
    '',
    () => {},
    cfaCheckboxData
  );
  const draftCfaColumns = useReactTableCell(
    cfaCriteria,
    () => {},
    '',
    () => {},
    '',
    () => {},
    draftCfaCheckboxData
  );

  const filterFoldersByGroupIds = (
    folders: FolderItem[],
    groupIds: string[]
  ): FolderItem[] => {
    return folders
      .map((folder) => {
        const filteredGroups = folder.customerGroups.filter((g) =>
          groupIds.includes(g.id)
        );
        const filteredSubFolders = filterFoldersByGroupIds(
          folder.subFolders,
          groupIds
        );

        if (filteredGroups.length > 0 || filteredSubFolders.length > 0) {
          return {
            ...folder,
            customerGroups: filteredGroups,
            subFolders: filteredSubFolders,
          };
        }
        return null;
      })
      .filter((f): f is FolderItem => f !== null);
  };

  return {
    criteriaData,
    startRecord:
      priceListData?.selectedCriteria === 'customer'
        ? customerRes?.data?.startRecord || 0
        : cfaResponse?.data?.startRecord || 0,
    endRecord:
      priceListData?.selectedCriteria === 'customer'
        ? customerRes?.data?.endRecord || 0
        : cfaResponse?.data?.endRecord || 0,
    totalCount:
      priceListData?.selectedCriteria === 'customer'
        ? customerRes?.data?.totalCount || 0
        : cfaResponse?.data?.totalCount || 0,
    onDateChange,
    updatePreferences,
    setOpenAddCriteriaDrawer,
    openAddCriteriaDrawer,
    validateCode,
    criteriaOptions,
    customerColumns,
    draftCustomerColumns,
    cfaColumns,
    draftCfaColumns,
    pageSize,
    pageNo,
    filterFoldersByGroupIds,
    onSearchSelectEnter,
    handleCancelSearch,
  };
};
