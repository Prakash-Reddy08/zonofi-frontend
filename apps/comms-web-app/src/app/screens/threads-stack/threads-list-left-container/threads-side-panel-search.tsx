import { FormControl, Input, InputAdornment } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import './styles.css';
import {
  dispatch,
  getThreadListSearchQuery,
  updateThreadListSearchQuery,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';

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
          marginLeft: 16,
          width: 'auto',
          background: '#ECF0F4',
          margin: 10,
          borderRadius: 4,
        }}
        className="comms-font-size-regular"
        disableUnderline={true}
        value={threadListSearchQuery}
        onChange={(e) => {
          dispatch(updateThreadListSearchQuery(e.target.value));
        }}
        sx={{ ...theme.fontConfig.medium, color: '#808285' }}
        placeholder="Search or start new thread"
        startAdornment={
          <InputAdornment
            onClick={() => {
              dispatch(updateThreadListSearchQuery(''));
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
