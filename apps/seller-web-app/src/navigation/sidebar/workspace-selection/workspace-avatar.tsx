import React from 'react';
import { Workspace } from '@zonofi/seller-rtk-store';

interface WorkspaceAvatarProps extends Workspace {
  shadow?: boolean;
}

export const WorkspaceAvatar: React.FC<WorkspaceAvatarProps> = ({
  profilePic,
  spaceName,
  shadow = false,
}) => {
  return (
    <div className="avatar-hover-backdrop">
      <div className={`workspace-avatar ${shadow ? 'has-shadow' : ''}`}>
        {profilePic ? (
          <img src={profilePic} alt="workspace-profile" />
        ) : (
          <span className="primary-font-semibold profile-initials">
            {spaceName[0]}
          </span>
        )}
      </div>
    </div>
  );
};
