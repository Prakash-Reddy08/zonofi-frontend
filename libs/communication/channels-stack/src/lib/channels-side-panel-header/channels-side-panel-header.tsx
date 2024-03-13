import * as React from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  dispatch,
  getIsUnreadSwitchEnabled,
  getUnreadMesssageCount,
  resetUpdateChannelListForUnread,
  updateChannelListForUnread,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import UnreadSwitch from './unread-switch';

export interface IChannelsSidePanelHeaderProps {
  test?: any;
}

export const ChannelsSidePanelHeader = (
  props: IChannelsSidePanelHeaderProps
) => {
  const { theme } = React.useContext(ThemeContext);
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);

  return (
    <div
      style={{
        ...globalStyles.pT12,
        ...globalStyles.pB12,
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        ...globalStyles.width100,
        borderColor: '#BFC0C2',
        borderStyle: 'solid',
        borderLeftWidth: 0,
        borderTopWidth: 0,
        borderBottomWidth: 1,
        borderRightWidth: 0,
      }}
    >
      <div
        style={{
          color: 'black',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginLeft: 16,
        }}
        className="comms-font-size-sub-heading"
      >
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
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
          className="comms-font-size-medium"
        >
          Unread
        </div>
        <div style={{ marginLeft: 4 }}>
          <UnreadSwitch
            isUnreadSwitchEnabled={isUnreadSwitchEnabled}
            onChange={() => {
              if (!isUnreadSwitchEnabled === true) {
                dispatch(
                  updateChannelListForUnread({
                    switchValue: !isUnreadSwitchEnabled,
                    unReadMessagesCount,
                  })
                );
              } else {
                dispatch(resetUpdateChannelListForUnread());
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};
