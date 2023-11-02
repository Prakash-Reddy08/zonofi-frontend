import { EntityViewType, Role } from '@zonofi/seller-rtk-store';
import { ThemeContext, GradientButton, Button } from '@zonofi/shared';
import React, { useContext } from 'react';

type RolesListRightHeaderProps = {
  selectedRoleData: Role;
  viewType: EntityViewType;
};

const RolesListRightHeader: React.FC<RolesListRightHeaderProps> = (props) => {
  const { selectedRoleData, viewType } = props;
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
      {viewType !== 'dataView' && (
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          {/* <CancelButton /> */}
          <GradientButton text="Save Changes" />{' '}
        </div>
      )}
    </div>
  );
};
export default RolesListRightHeader;
