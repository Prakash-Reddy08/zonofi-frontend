import {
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
    console.log(
      preferences,
      screenName,
      userViewPreference,
      'calledUpdatePreferences'
    );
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

  return {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    updateUserViewPreferenceResponse,
  };
};
