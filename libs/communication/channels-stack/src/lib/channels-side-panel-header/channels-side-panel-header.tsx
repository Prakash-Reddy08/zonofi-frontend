import * as React from 'react';
import { ThemeContext, colors, globalStyles } from '@zonofi/shared';
import { Switch } from 'react-native-paper';

export interface IChannelsSidePanelHeaderProps {
  test?: any;
}

export const ChannelsSidePanelHeader = (
  props: IChannelsSidePanelHeaderProps
) => {
  const { theme } = React.useContext(ThemeContext);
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
          marginRight: 16,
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
        <div style={{ marginLeft: 4 }}>
          {' '}
          <Switch
            style={[
              { height: 16, borderRadius: 14 },
              {
                backgroundColor: true ? '#4481B4' : '#808285',
              },
            ]}
            color="#fff"
            trackColor={{ false: '#808285', true: '#4481B4' }}
            thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
          />
        </div>
      </div>
    </div>
  );
};
