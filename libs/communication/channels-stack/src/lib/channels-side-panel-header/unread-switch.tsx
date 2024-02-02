// UnreadSwitch.tsx
import { styled } from '@mui/material';
import React, { useState, ChangeEvent } from 'react';
import Switch from 'react-js-switch';

interface UnreadSwitchProps {
  isUnreadSwitchEnabled: boolean;
  onChange: () => void;
}

const UnreadSwitch: React.FC<UnreadSwitchProps> = ({
  isUnreadSwitchEnabled,
  onChange,
}) => {
  return (
    <Switch
      value={isUnreadSwitchEnabled}
      backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
      borderColor={{ off: '#BFC0C2', on: '#3498db' }}
      size={30}
      onChange={onChange}
    />
  );
};

export default UnreadSwitch;
