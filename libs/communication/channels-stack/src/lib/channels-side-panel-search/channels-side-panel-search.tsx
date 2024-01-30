import { FormControl, Input, InputAdornment } from '@mui/material';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import * as React from 'react';
import './styles.css';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getChannelListSearchQuery,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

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
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcCenter,
        ...globalStyles.width100,
      }}
    >
      <FormControl
        style={{
          ...globalStyles.width100,
          display: 'flex',
          justifyContent: 'flex-end',
          borderStyle: 'solid',
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: '#BFC0C2',
          borderLeft: 0,
          borderRight: 0,
        }}
      >
        <Input
          style={{
            display: 'flex',
            justifyContent: 'center',
            height: 42,
            marginLeft: 16,
            width: 'auto',
          }}
          disableUnderline={true}
          value={channelListSearchQuery}
          onChange={(e) => {
            dispatch(updateChannelListSearchQuery(e.target.value));
          }}
          sx={{ ...theme.fontConfig.semiBold, fontSize: 14, color: '#808285' }}
          placeholder="    Search channel or folder"
          endAdornment={
            <InputAdornment
              onClick={() => {
                dispatch(updateChannelListSearchQuery(''));
              }}
              position="end"
              style={{ marginRight: 16, cursor: 'pointer' }}
            >
              <Icon
                type="antdesign"
                size={20}
                name={channelListSearchQuery === '' ? 'search1' : 'close'}
                color="#BFC0C2"
              />
            </InputAdornment>
          }
        />
      </FormControl>
    </div>
  );
};
