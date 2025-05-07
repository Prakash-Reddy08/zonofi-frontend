import {
  selectWorkspace,
  clearSession,
  removeEvents,
  dispatch,
  Workspace,
  getToken,
  getRefreshToken,
  useAppSelector,
  useLazyGetUserPermissionsQuery,
  useRegenerateTokenMutation,
  clearDataOnWorkspaceSwitch,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { WorkspaceAvatar } from './workspace-avatar';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';

interface WorkspaceItemProps {
  workspace: Workspace;
  onClick: () => void;
}

export const WorkspaceItem: React.FC<WorkspaceItemProps> = ({
  workspace,
  onClick,
}) => {
  const navigate = useNavigate();
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';
  const [regenerateToken, regenerateTokenResponse] =
    useRegenerateTokenMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();

  const onWorkspaceSelection = () => {
    dispatch(selectWorkspace(workspace));
    dispatch(clearSession());
    dispatch(removeEvents());
    navigate(ALL_ROUTES.HOME_PAGE.path);
    regenerateToken({
      token,
      refreshToken,
      workspaceId: workspace.id,
    });
    onClick();
  };

  useEffect(() => {
    if (regenerateTokenResponse?.isSuccess) {
      getUserPermissions();
      clearDataOnWorkspaceSwitch();
    }
  }, [regenerateTokenResponse.isSuccess]);

  return (
    <div className="workspace-item" onClick={onWorkspaceSelection}>
      <div className="ws-details-with-logo">
        <WorkspaceAvatar {...workspace} />
        <div className="ws-details">
          <div className="ws-name primary-font-regular">
            {workspace.spaceName}
          </div>
          <div className="ws-code primary-font-regular">{workspace.code}</div>
        </div>
      </div>
      <ArrowForwardIosIcon sx={{ fontSize: 14, color: '#262626' }} />
    </div>
  );
};
