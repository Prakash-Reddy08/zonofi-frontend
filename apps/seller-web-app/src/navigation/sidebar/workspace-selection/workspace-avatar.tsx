import React from 'react';
import { Workspace } from '@zonofi/seller-rtk-store';

export const WorkspaceAvatar: React.FC<Workspace> = ({
  profilePic,
  spaceName,
}) => {
  return (
    <div className="avatar-hover-backdrop">
      <div className="workspace-avatar">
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
