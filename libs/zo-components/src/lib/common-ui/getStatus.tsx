import React, { useContext } from 'react';

interface getStatusProps {
  text: string;
  bgColor: string;
  fontColor: string;
  icon?: React.JSX.Element;
  customStyles?: React.CSSProperties;
}

export const GetStatus = (props: getStatusProps) => {
  const { text, bgColor, fontColor, icon } = props;

  return (
    <div
      style={{
        width: 'fit-content',
        whiteSpace: 'nowrap',
        backgroundColor: `${bgColor}`,
        color: `${fontColor}`,
        fontSize: '12px',
        padding: '4px 8px',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        ...(props?.customStyles ? props?.customStyles : {}),
      }}
      className="primary-font-regular"
    >
      {icon && icon}
      {text}
    </div>
  );
};
