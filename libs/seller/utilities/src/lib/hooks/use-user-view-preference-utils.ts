import {
  ScreenNameEnums,
  UserPreferenceDetail,
  getUserViewPreferenceByScreenName,
  getWorkspaceId,
  useAppSelector,
  useLazyGetUserViewPreferenceQuery,
  useUpdateUserViewPreferenceMutation,
} from '@zonofi/seller-rtk-store';
import { useState } from 'react';

export const useUserViewPreferenceUtils = (screenName: ScreenNameEnums) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userViewPreference = useAppSelector(
    getUserViewPreferenceByScreenName(screenName)
  );
  const [updateUserViewPreference, updateUserViewPreferenceResponse] =
    useUpdateUserViewPreferenceMutation();
  const [getUserViewPreference, getUserViewPreferenceResponse] =
    useLazyGetUserViewPreferenceQuery();
  const [pageNo, setPageNo] = useState(1);
  console.log(screenName);
  const updatePreferences = (preferences: Partial<UserPreferenceDetail>) => {
    const { pageNo, ...rest } = preferences;
    if (pageNo) setPageNo(pageNo);
    updateUserViewPreference({
      sellerWorkspaceId: workspaceId,
      preference: [
        {
          ...userViewPreference,
          ...rest,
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
    pageNo,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    updateUserViewPreferenceResponse,
  };
};
