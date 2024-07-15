import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';

const RolesListLeftHeader: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <span
      style={{
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: theme.teritiary,
        fontSize: 16,
        padding: 16,
        borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
      }}
    >
      Roles
    </span>
  );
};

export default RolesListLeftHeader;
