import React from 'react';
import './switcher.scss';
import Switch, { SwitchProps } from '@mui/material/Switch';

export const Switcher: React.FC<SwitchProps> = (props) => {
  return (
    <Switch
      className="switch-container"
      focusVisibleClassName=".Mui-focusVisible"
      disableRipple
      {...props}
    />
  );
};
