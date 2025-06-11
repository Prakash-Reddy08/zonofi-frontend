import {
  AgentSettingsGetRequest,
  AgentSettingsUpdateRequest,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
} from '@zonofi/seller-rtk-store';
import { useState } from 'react';

type GetAgentSettingsPayload = Omit<
  AgentSettingsGetRequest,
  'sellerWorkspaceId'
>;

type UpdateAgentSettingsPayload = Omit<
  AgentSettingsUpdateRequest,
  'sellerWorkspaceId'
>;

export const useAgentSettings = () => {
  const [isUpdate, setIsUpdate] = useState(false);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchSettings, getSettingsResponse] = useLazyGetAgentSettingsQuery();
  const [updateSettings, updateSettingsResponse] =
    useUpdateAgentSettingsMutation();

  const getAgentSettings = (payload: GetAgentSettingsPayload) => {
    fetchSettings({ sellerWorkspaceId: workspaceId, ...payload });
    setIsUpdate(false);
  };

  const updateAgentSettings = (payload: UpdateAgentSettingsPayload) => {
    updateSettings({ sellerWorkspaceId: workspaceId, ...payload });
    setIsUpdate(true);
  };

  return {
    getAgentSettings,
    updateAgentSettings,
    settingsResponse: isUpdate ? updateSettingsResponse : getSettingsResponse,
  };
};
