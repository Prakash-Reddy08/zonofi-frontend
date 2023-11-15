import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

type Props = {};

const RolesListLeftHeader = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: theme.teritiary,
        fontSize: 16,
        padding: '24px 0px 23px 16px',
        borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
        boxSizing: 'border-box',
        marginBottom: '-1px',
      }}
    >
      Roles
    </div>
  );
};

export default RolesListLeftHeader;
