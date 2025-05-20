import React from 'react';
import { Workspace } from '@zonofi/seller-rtk-store';
import { hash } from '@zonofi/common';
import { colors } from '@zonofi/shared';

interface WorkspaceAvatarProps extends Workspace {
  shadow?: boolean;
}

export const WorkspaceAvatar: React.FC<WorkspaceAvatarProps> = ({
  profilePic,
  spaceName,
  id,
  shadow = false,
}) => {
  const avatarBackground = colors.avatarColors;
  const avatarText = colors.avatarTextColors;
  const index = hash(id, avatarBackground.length);

  return (
    <div className="avatar-hover-backdrop">
      <div
        className={`workspace-avatar ${shadow ? 'has-shadow' : ''}`}
        style={{
          background: avatarBackground[index],
          boxShadow: `${avatarBackground[index]}66 0px 2px 0px 0px`,
        }}
      >
        {profilePic ? (
          <img src={profilePic} alt="workspace-profile" />
        ) : (
          <span
            className="primary-font-semibold profile-initials"
            style={{ color: avatarText[index] }}
          >
            {spaceName[0]}
          </span>
        )}
      </div>
    </div>
  );
};
