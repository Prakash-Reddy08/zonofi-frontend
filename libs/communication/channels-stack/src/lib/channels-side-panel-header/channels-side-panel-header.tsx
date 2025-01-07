import * as React from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  dispatch,
  getChannelListSearchQuery,
  getIsUnreadSwitchEnabled,
  getUnreadMesssageCount,
  resetUpdateChannelListForUnread,
  updateChannelListForUnread,
  updateChannelListSearchQuery,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import UnreadSwitch from './unread-switch';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { Input, InputAdornment } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

export const ChannelsSidePanelHeader = () => {
  const { theme } = React.useContext(ThemeContext);
  const channelListSearchQuery = useAppSelector(getChannelListSearchQuery);

  React.useEffect(() => {
    return () => {
      dispatch(updateChannelListSearchQuery(''));
      dispatch(resetUpdateChannelListForUnread());
    };
  }, []);
  return (
    <div
      style={{
        ...globalStyles.pT12,
        ...globalStyles.pB12,
        ...globalStyles.pL16,
        ...globalStyles.pR16,
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        borderColor: '#BFC0C2',
        borderStyle: 'solid',
        borderLeftWidth: 0,
        borderTopWidth: 0,
        borderBottomWidth: 1,
        borderRightWidth: 0,
        gap: '6px',
      }}
    >
      <Input
        style={{
          display: 'flex',
          height: '28px',
          justifyContent: 'center',
          flex: 1,
          width: '172px',
          padding: '4px',
          border: '1px solid #D9D9D9',
          borderRadius: 4,
        }}
        className="comms-font-size-regular"
        disableUnderline={true}
        value={channelListSearchQuery}
        onChange={(e) => {
          dispatch(updateChannelListSearchQuery(e.target.value));
        }}
        sx={{ ...theme.fontConfig.semiBold, color: '#rgb(36, 43, 53)' }}
        placeholder="Search"
        startAdornment={
          <InputAdornment
            onClick={() => {
              dispatch(updateChannelListSearchQuery(''));
            }}
            position="end"
            style={{ marginRight: 10, cursor: 'pointer' }}
          >
            <COMMS_SVGS.Search color="#8C8C8C" />
          </InputAdornment>
        }
      />
      {/* <ZoButton
        startIcon={<SHARED_SVGS.AiStarsIcon />}
        label={''}
        onClick={() => {}}
        style={{
          backgroundColor: 'transparent',
          width: '24px',
          height: '24px',
        }}
      />
      <ZoButton
        startIcon={<SHARED_SVGS.FilterNew />}
        label={''}
        onClick={() => {}}
        style={{
          backgroundColor: 'transparent',
          width: '24px',
          height: '24px',
        }}
      />
      <ZoButton
        startIcon={<SHARED_SVGS.KebabMenuIcon2 />}
        label={''}
        onClick={() => {}}
        style={{
          backgroundColor: 'transparent',
          width: '24px',
          height: '24px',
        }}
      /> */}
    </div>
  );
};
