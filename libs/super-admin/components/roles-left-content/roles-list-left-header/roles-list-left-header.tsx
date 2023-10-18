import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import RolesHeader from '../../roles-header/roles-header';

type Props = {};

const RolesListLeftHeader = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: theme.teritiary,
        fontSize: 16,
        padding: '24px 0px 24px 16px',
        borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
      }}
    >
      Roles
    </div>
  );
};

export default RolesListLeftHeader;
