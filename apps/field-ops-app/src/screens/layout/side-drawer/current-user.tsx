import { Avatar } from '@zonofi/seller-hub';
import { getUserData, useAppSelector } from '@zonofi/zono-money-store';

export const CurrentUserCard: React.FC = () => {
  const userData = useAppSelector(getUserData);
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
      </div>
    </div>
  );
};
