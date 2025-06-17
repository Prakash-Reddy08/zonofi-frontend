import {
  ColumnConfig,
  ColumnKey,
  ScreenNameEnums,
  UserPreferenceDetail,
  getUserViewPreferenceByScreenName,
  getWorkspaceId,
  useAppSelector,
  useLazyGetUserViewPreferenceQuery,
  useUpdateUserViewPreferenceMutation,
} from '@zonofi/seller-rtk-store';

export const useUserViewPreferenceUtils = (screenName: ScreenNameEnums) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userViewPreference = useAppSelector(
    getUserViewPreferenceByScreenName(screenName)
  );
  const [updateUserViewPreference, updateUserViewPreferenceResponse] =
    useUpdateUserViewPreferenceMutation();
  const [getUserViewPreference, getUserViewPreferenceResponse] =
    useLazyGetUserViewPreferenceQuery();
  console.log(screenName);
  const updatePreferences = (preferences: Partial<UserPreferenceDetail>) => {
    updateUserViewPreference({
      sellerWorkspaceId: workspaceId,
      preference: [
        {
          ...userViewPreference,
          ...preferences,
          screenName,
        },
      ],
    });
  };
  const getPreferences = () => {
    getUserViewPreference({
      sellerWorkspaceId: workspaceId,
      screenName,
    });
  };

  const updateColumnConfig = (
    columnConfig: Record<ColumnKey, ColumnConfig>,
    cb: (
      newColumns: {
        toggleColumn: ColumnKey;
        isVisible: boolean;
      }[]
    ) => void
  ) => {
    const selectedColumns = [...(userViewPreference?.additionalColumns || [])];

    const existingColumnsData = Object.entries(columnConfig)
      .filter(([_, value]) => value.isAdditional)
      .map(([key, _]) => {
        return {
          key,
        };
      });
    const columnsData = existingColumnsData.map((column) => {
      return {
        toggleColumn: column.key as ColumnKey,
        isVisible: selectedColumns.includes(column.key as ColumnKey),
      };
    });
    cb(columnsData);
  };
  return {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    updateUserViewPreferenceResponse,
    updateColumnConfig,
  };
};
