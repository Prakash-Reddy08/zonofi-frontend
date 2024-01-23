import React, { useContext } from 'react';
import { AddMembersContent } from './custom-header';
import { ThemeContext } from '@zonofi/shared';

interface AddMembersButtonProps {
  addMembersContent: AddMembersContent | undefined;
}

const AddMembersButton: React.FC<AddMembersButtonProps> = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const buttonStyle: React.CSSProperties = {
    color: '#4481B4',
    textAlign: 'right',
    fontFamily: theme.fontConfig.medium.fontFamily,
    letterSpacing: '0px',
    opacity: 1,
    cursor: 'pointer',
  };

  return (
    <span
      onClick={() => props?.addMembersContent?.onClick()}
      style={buttonStyle}
    >
      + Add {props?.addMembersContent?.entity}
    </span>
  );
};

export default AddMembersButton;
