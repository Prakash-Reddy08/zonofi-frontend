import * as React from 'react';
import { ThemeContext, colors, globalStyles } from '@zonofi/shared';
import { styled } from '@mui/material/styles';
import { Switch } from '@mui/material';
import {
  getIsUnreadSwitchEnabled,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export interface IThreadsSidePanelHeaderProps {
  test?: any;
}

export const ThreadsSidePanelHeader = (props: IThreadsSidePanelHeaderProps) => {
  const { theme } = React.useContext(ThemeContext);
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);

  const SwitchButton = styled(Switch)(
    ({ theme, value = { isUnreadSwitchEnabled } }) => ({
      padding: 8,
      '& .MuiSwitch-track': {
        borderRadius: 22 / 2,
        '&::before, &::after': {
          content: '""',
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          width: 16,
          height: 16,
        },
        '&::before': {
          left: 12,
        },
        '&::after': {
          right: 12,
        },
      },
      '& .MuiSwitch-thumb': {
        boxShadow: 'none',
        width: 16,
        height: 16,
        margin: 2,
      },
    })
  );

  return (
    <div
      style={{
        ...globalStyles.pT12,
        ...globalStyles.pB12,
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        ...globalStyles.width100,
      }}
    >
      <div
        style={{
          color: theme.teritiary,
          fontSize: 20,
          fontFamily: theme.fontConfig.bold.fontFamily,
          marginLeft: 16,
        }}
      >
        {' '}
        All Threads
      </div>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          marginRight: 8,
        }}
      >
        <div
          style={{
            color: colors.grey.color,
            fontSize: 14,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Open
        </div>
        <div style={{ marginLeft: 0 }}>
          {' '}
          <SwitchButton checked={isUnreadSwitchEnabled} onChange={() => {}} />
        </div>
      </div>
    </div>
  );
};
