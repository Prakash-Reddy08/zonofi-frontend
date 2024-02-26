import { FormControl, Input, InputAdornment } from '@mui/material';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import * as React from 'react';
import './styles.css';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getThreadListSearchQuery,
  updateThreadListSearchQuery,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface IThreadsSidePanelSearchProps {
  test?: any;
}

export const ThreadsSidePanelSearch: React.FunctionComponent<
  IThreadsSidePanelSearchProps
> = (props) => {
  const { theme } = React.useContext(ThemeContext);
  const threadListSearchQuery = useAppSelector(getThreadListSearchQuery);

  React.useEffect(() => {
    return () => {
      dispatch(updateThreadListSearchQuery(''));
      //   dispatch(resetUpdateChannelListForUnread());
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
          borderTopWidth: 0,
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
            height: 52,
            marginLeft: 16,
            width: 'auto',
            background: '#ECF0F4',
            margin: 10,
            borderRadius: 4,
          }}
          disableUnderline={true}
          value={threadListSearchQuery}
          onChange={(e) => {
            dispatch(updateThreadListSearchQuery(e.target.value));
          }}
          sx={{ ...theme.fontConfig.semiBold, fontSize: 14, color: '#808285' }}
          placeholder="Search or start new thread"
          startAdornment={
            <InputAdornment
              onClick={() => {
                dispatch(updateThreadListSearchQuery(''));
              }}
              position="end"
              style={{ marginRight: 16, cursor: 'pointer' }}
            >
              <Icon
                type="antdesign"
                size={20}
                name={threadListSearchQuery === '' ? 'search1' : 'close'}
                color="#808285"
              />
            </InputAdornment>
          }
        />
      </FormControl>
    </div>
  );
};
