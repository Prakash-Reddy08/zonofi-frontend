import { EntityViewType, Role } from '@zonofi/seller-rtk-store';
import { ThemeContext, GradientButton, Button } from '@zonofi/shared';
import React, { useContext } from 'react';
import './roles-list-right-header.scss';
import '../../../../../apps/super-admin-web-app/src/styles.scss'

type RolesListRightHeaderProps = {
  selectedRoleData: Role;
  viewType: EntityViewType;
};

const RolesListRightHeader: React.FC<RolesListRightHeaderProps> = (props) => {
  const { selectedRoleData, viewType } = props;
  const { theme } = useContext(ThemeContext);

  return (
    <div className='role_list_right_header zono-font-bold'
      style={{
        // fontFamily: theme.fontConfig.bold.fontFamily,
        // color: theme.teritiary,
        // borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
      }}
    >
      <div className='title_sec'>
        {selectedRoleData?.title}
      </div>
      {viewType !== 'dataView' && (
        <div className='btn_savechange'>
          {/* <CancelButton /> */}
          <GradientButton text="Save Changes" />{' '}
        </div>
      )}
    </div>
  );
};
export default RolesListRightHeader;
