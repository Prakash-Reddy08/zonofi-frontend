import React from 'react';

export const FieldSeperator: React.FC<{ color?: string }> = ({
  color = '#d9d9d9',
}) => {
  return (
    <div
      className="add-new-custom-fields-drawer-body-fieldtype-seperator"
      style={{
        backgroundColor: `${color}`,
      }}
    ></div>
  );
};
