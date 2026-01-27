import { Avatar } from '@zonofi/seller-hub';
import {
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const CurrentUserCard: React.FC = () => {
  const userData = useAppSelector(getUserData);
  const workspace = useAppSelector(getWorkspace);

  return (
    <div className="side-drawer-header--left">
      <Avatar
        profileUrl={userData.profilePic}
        id={userData.id}
        title={userData.firstName}
        size={40}
      />
      <div className="side-drawer-header-text-container">
        <span className="side-drawer-header--text font-semibold">
          {userData.firstName}
        </span>
        <span className="side-drawer-header--subtext font-regular">
          {`+${userData.mobile}`} • {workspace.spaceName}
        </span>
      </div>
    </div>
  );
};
