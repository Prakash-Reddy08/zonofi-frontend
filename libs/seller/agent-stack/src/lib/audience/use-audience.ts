import {
  ColumnConfig,
  getAppliedFilters,
  getConfigByTableKey,
  getSearchActive,
  getSearchKey,
  getWorkspaceId,
  ListInputItemOptions,
  ScreenNameEnums,
  TreeInput,
  TreeInputItemOptions,
  useAppSelector,
  useLazyGetAgentAudienceQuery,
  useLazyGetCustomerFilterQuery,
  useUpdateAgentAudienceMutation,
} from '@zonofi/seller-rtk-store';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import { SHARED_SVGS } from '@zonofi/shared';
import { useEffect, useState, useCallback } from 'react';

const traverseTreeData = (
  data: TreeInput[],
  parentId?: string | null
): string[] => {
  const selectedIds: string[] = [];

  data.forEach((item) => {
    if (item.selected) {
      selectedIds.push(item.id);
    }
    if (item.TreeData && item.TreeData.length > 0) {
      selectedIds.push(...traverseTreeData(item.TreeData, item.id));
    }
  });

  return selectedIds;
};

export const useAudience = () => {
  const initialColumnConfig = useAppSelector(
    getConfigByTableKey('agentAudienceConfig')
  ) as Record<any, ColumnConfig>;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchAudience, audienceResponse] = useLazyGetAgentAudienceQuery();
  const [updateAudience, updateResponse] = useUpdateAgentAudienceMutation();
  const [excludedAudience, setExcludedAudience] = useState(false);
  const [selectionView, setSelectionView] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [columnConfig, setColumnConfig] = useState(initialColumnConfig);
  const searchText = useAppSelector(getSearchKey);
  const isSearchActive = useAppSelector(getSearchActive);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [customerFilter] = useLazyGetCustomerFilterQuery();

  const { userViewPreference, updatePreferences, pageNo } =
    useUserViewPreferenceUtils(ScreenNameEnums.AGENT_AUDIENCE);

  const { pageSize = 20 } = userViewPreference;

  const selectedDivisions =
    (appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]
        ?.filter((x) => x.selected)
        .map(({ id }) => id)) ||
    [];

  const selectRoutes =
    appliedFilters?.treeInputItem &&
    appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes].flatMap(
      (route) => {
        // Always return array of IDs
        const topLevelSelection = route.selected ? [route.id] : [];
        const treeDataSelection = route?.TreeData
          ? traverseTreeData(route.TreeData, route.id)
          : [];
        return [...topLevelSelection, ...treeDataSelection];
      }
    );

  const selectedSegment =
    appliedFilters?.treeInputItem &&
    appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments].flatMap(
      (segment) => {
        // Always return array of IDs
        const topLevelSelection = segment.selected ? [segment.id] : [];
        const treeDataSelection = segment.TreeData
          ? traverseTreeData(segment.TreeData, segment.id)
          : [];
        return [...topLevelSelection, ...treeDataSelection];
      }
    );

  const onboardingStatus =
    (appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.onboardingStatus]
        ?.filter((x) => x.selected)
        .map((item) => item.id)) ||
    [];

  const statusCode =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.customerStatus]?.filter(
      (x) => x.selected
    )[0].id;

  const getAudience = useCallback(
    ({ searchText }: { searchText?: string }) => {
      fetchAudience({
        sellerWorkspaceId: workspaceId,
        excludedAudience,
        pageNo,
        pageSize,
        searchKey: searchText,
        customer_segment: selectedSegment,
        routes: selectRoutes,
        divisionIds: selectedDivisions,
        onboardingStatus: onboardingStatus,
        ...(statusCode ? { isActive: statusCode === 'Unlocked' ? 1 : 0 } : {}),
      });
    },
    [
      workspaceId,
      excludedAudience,
      pageNo,
      pageSize,
      selectedSegment,
      onboardingStatus,
    ]
  );

  const handleKeyEnter = () => {
    updatePreferences({ pageNo: 1 });
    getAudience({ searchText });
  };

  useEffect(() => {
    if (updateResponse.isUninitialized || !isSearchActive) getAudience({});
  }, [
    pageNo,
    pageSize,
    excludedAudience,
    updateResponse.isUninitialized,
    isSearchActive,
    appliedFilters,
  ]);

  useEffect(() => {
    if (updateResponse.isSuccess) {
      setSelectionView(false);
      setSelectedIds([]);
      updateResponse.reset();
    }
  }, [updateResponse.isSuccess, updateResponse]);

  useEffect(() => {
    customerFilter({ sellerWorkspaceId: workspaceId });
  }, []);

  const handleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const onSelectPage = (pageSize: number) => {
    updatePreferences({ pageSize, pageNo: 1 });
  };

  const setPageNo = (pageNo: number) => {
    updatePreferences({ pageNo });
  };
  const onSetSelection = () => {
    setSelectionView(true);
    setColumnConfig((prev) => ({
      ...prev,
      checkBox: {
        ...prev?.checkBox,
        isCheckboxField: true,
      },
    }));
  };

  const onCloseSelection = () => {
    setSelectionView(false);
    setColumnConfig((prev) => ({
      ...prev,
      checkBox: {
        ...prev?.checkBox,
        isCheckboxField: false,
      },
    }));
  };

  const onExcludeAction = () => {
    updateAudience({
      sellerWorkspaceId: workspaceId,
      exclude: !excludedAudience,
      inviteIds: selectedIds,
    });
  };

  const switchView = () => {
    setExcludedAudience(!excludedAudience);
    onCloseSelection();
    setSelectedIds([]);
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length === audienceResponse?.data?.customers?.length
        ? SHARED_SVGS.CheckBoxBlueSVG
        : selectedIds?.length > 0
        ? SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedIds?.length > 0) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
          audienceResponse?.data?.customers?.map(({ id }) => id) || []
        );
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    undefined,
    () => {},
    checkboxData
  );

  return {
    handleKeyEnter,
    handleSelect,
    selectedIds,
    selectionView,
    audienceResponse,
    columns,
    setPageNo,
    pageNo,
    pageSize,
    onSelectPage,
    onSetSelection,
    excludedAudience,
    switchView,
    setSelectedIds,
    onExcludeAction,
    onCloseSelection,
  };
};
