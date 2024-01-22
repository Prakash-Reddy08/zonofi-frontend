import * as React from 'react';
import { ThemeContext, colors, globalStyles } from '@zonofi/shared';
import { styled } from '@mui/material/styles';
import { FormControlLabel, Switch } from '@mui/material';
import {
  dispatch,
  resetUpdateChannelListForUnread,
  updateChannelListForUnread,
} from '@zonofi/seller-rtk-store';

export interface IChannelsSidePanelHeaderProps {
  test?: any;
}

export const ChannelsSidePanelHeader = (
  props: IChannelsSidePanelHeaderProps
) => {
  const { theme } = React.useContext(ThemeContext);
  const [isUnreadSwitchEnabled, setIsUnreadSwitchEnabled] =
    React.useState(false);

  const Android12Switch = styled(Switch)(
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
          // backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="${encodeURIComponent(
          //   theme.palette.getContrastText(theme.palette.primary.main)
          // )}" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>')`,
          left: 12,
        },
        '&::after': {
          // backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 24 24"><path fill="${encodeURIComponent(
          //   theme.palette.getContrastText(theme.palette.primary.main)
          // )}" d="M19,13H5V11H19V13Z" /></svg>')`,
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
        All Channels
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
          Unread
        </div>
        <div style={{ marginLeft: 0 }}>
          {' '}
          {/* <FormControl control={<Android12Switch />} /> */}
          <Android12Switch
            checked={isUnreadSwitchEnabled}
            onChange={() => {
              if (!isUnreadSwitchEnabled === true) {
                dispatch(updateChannelListForUnread(!isUnreadSwitchEnabled));
              } else {
                dispatch(resetUpdateChannelListForUnread());
              }
              setIsUnreadSwitchEnabled(!isUnreadSwitchEnabled);
            }}
          />
          {/* <Switch
            style={[
              { height: 16, borderRadius: 14 },
              {
                backgroundColor: true ? '#4481B4' : '#808285',
              },
            ]}
            color="#fff"
            trackColor={{ false: '#808285', true: '#4481B4' }}
            thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
          /> */}
        </div>
      </div>
    </div>
  );
};
