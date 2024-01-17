import React from 'react';
import { AddMembersContent } from './custom-header';

interface AddMembersButtonProps {
  addMembersContent: AddMembersContent | undefined;
}

const AddMembersButton: React.FC<AddMembersButtonProps> = (props) => {
  const buttonStyle: React.CSSProperties = {
    color: '#4481B4',
    textAlign: 'right',
    font: 'normal normal 600 14px/15px Segoe UI',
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
