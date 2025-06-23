import {
  getConfigByTableKey,
  getSearchActive,
  getSearchKey,
  getWorkspaceId,
  ScreenNameEnums,
  useAppSelector,
  useLazyGetAgentAudienceQuery,
  useUpdateAgentAudienceMutation,
} from '@zonofi/seller-rtk-store';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import { SHARED_SVGS } from '@zonofi/shared';
import { useEffect, useState } from 'react';

export const useAudience = () => {
  const initialColumnConfig = useAppSelector(
    getConfigByTableKey('agentAudienceConfig')
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchAudience, audienceResponse] = useLazyGetAgentAudienceQuery();
  const [updateAudience, updateResponse] = useUpdateAgentAudienceMutation();
  const [excludedAudience, setExcludedAudience] = useState(false);
  const [selectionView, setSelectionView] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [columnConfig, setColumnConfig] = useState(initialColumnConfig);
  const searchText = useAppSelector(getSearchKey);
  const isSearchActive = useAppSelector(getSearchActive);

  const { userViewPreference, updatePreferences, pageNo } =
    useUserViewPreferenceUtils(ScreenNameEnums.AGENT_AUDIENCE);

  const { pageSize = 20 } = userViewPreference;

  const getAudience = ({ searchText }: { searchText?: string }) => {
    fetchAudience({
      sellerWorkspaceId: workspaceId,
      excludedAudience,
      pageNo,
      pageSize,
      searchKey: searchText,
    });
  };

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
  ]);

  useEffect(() => {
    if (updateResponse.isSuccess) {
      setSelectionView(false);
      setSelectedIds([]);
      updateResponse.reset();
    }
  }, [updateResponse.isSuccess]);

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
