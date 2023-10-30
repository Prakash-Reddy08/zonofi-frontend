import { Role } from '@zonofi/seller-rtk-store';
import { ThemeContext, GradientButton } from '@zonofi/shared';
import React, { useContext } from 'react';

type RolesListRightHeaderProps = {
  selectedRoleData: Role;
};

const RolesListRightHeader: React.FC<RolesListRightHeaderProps> = (props) => {
  const { selectedRoleData } = props;
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: theme.teritiary,
        fontSize: 16,
        padding: '16px',
        borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ alignItems: 'center', display: 'flex' }}>
        {selectedRoleData?.title}
      </div>
      <div>
        {' '}
        <GradientButton text="Save Changes" />{' '}
      </div>
    </div>
  );
};
export default RolesListRightHeader;
