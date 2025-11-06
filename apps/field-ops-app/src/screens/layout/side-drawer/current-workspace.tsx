import { Avatar, View } from '@zonofi/seller-hub';
import { Workspace } from '@zonofi/zono-money-store';

export const CurrentWorkspaceCard: React.FC<{
  workspace: Workspace | null;
}> = ({ workspace }) => {
  if (!workspace) return null;
  return (
    <div className="side-drawer-header--left">
      <Avatar
        profileUrl={workspace.profilePic}
        id={workspace.id}
        title={workspace.spaceName}
        size={40}
      />
      <View>
        <span className="side-drawer-header--text font-semibold">
          {workspace.spaceName}
        </span>
        <span className="side-drawer-header--subtext font-regular">
          {workspace.code}
        </span>
      </View>
    </div>
  );
};
