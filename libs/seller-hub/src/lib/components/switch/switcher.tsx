import React from 'react';
import Switch, { SwitchProps } from '@mui/material/Switch';
import { styled } from '@mui/material/styles';

export const Switcher: React.FC<SwitchProps & { switcherStyles?: any }> = (
  props
) => {
  const { switcherStyles } = props;
  const WebSwitch = styled(Switch)(() => ({
    width: 34,
    height: 22,
    padding: 0,
    '& .MuiSwitch-switchBase': {
      padding: 0,
      margin: 2,
      backgroundColor: switcherStyles ? switcherStyles?.noSelectBg : '#f5f5f5',

      '&.Mui-checked': {
        transform: 'translateX(12px)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          backgroundColor: '#2abb7f',
          opacity: 1,
          border: 0,
        },
      },
    },

    '& .MuiSwitch-thumb': {
      boxSizing: 'border-box',
      width: 18,
      height: 18,
    },

    '& .MuiSwitch-track': {
      borderRadius: 50,
      backgroundColor: switcherStyles ? switcherStyles?.noSelectBg : '#dd360c',
      opacity: 1,
    },
  }));

  return (
    <WebSwitch
      focusVisibleClassName=".Mui-focusVisible"
      disableRipple
      {...props}
    />
  );
};
