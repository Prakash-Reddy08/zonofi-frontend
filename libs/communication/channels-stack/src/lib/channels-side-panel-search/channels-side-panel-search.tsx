import { FormControl, Input, InputAdornment } from '@mui/material';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import * as React from 'react';
// import './styles.css';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getChannelListSearchQuery,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface IChannelsSidePanelSearchProps {
  test?: any;
}

export const ChannelsSidePanelSearch: React.FunctionComponent<
  IChannelsSidePanelSearchProps
> = (props) => {
  const { theme } = React.useContext(ThemeContext);
  const channelListSearchQuery = useAppSelector(getChannelListSearchQuery);

  React.useEffect(() => {
    return () => {
      dispatch(updateChannelListSearchQuery(''));
      dispatch(resetUpdateChannelListForUnread());
    };
  }, []);
  return (
    <FormControl
      style={{
        borderBottom: '1px solid #BFC0C2',
        height: 60,
      }}
    >
      <Input
        style={{
          display: 'flex',
          justifyContent: 'center',
          flex: 1,
          margin: '10px 5px 10px 5px',
          width: 'auto',
          border: '1px solid #5281B0',
          borderRadius: 6,
        }}
        className="comms-font-size-regular"
        disableUnderline={true}
        value={channelListSearchQuery}
        onChange={(e) => {
          dispatch(updateChannelListSearchQuery(e.target.value));
        }}
        sx={{ ...theme.fontConfig.semiBold, color: '#rgb(36, 43, 53)' }}
        placeholder="Search channel or folder"
        startAdornment={
          <InputAdornment
            onClick={() => {
              dispatch(updateChannelListSearchQuery(''));
            }}
            position="end"
            style={{ marginRight: 10, cursor: 'pointer' }}
          >
            <COMMS_SVGS.Search color="#808285" />
          </InputAdornment>
        }
      />
    </FormControl>
  );
};
