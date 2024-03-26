import { FormControl, Input, InputAdornment } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import './styles.scss';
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
        flex: 1,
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
          borderRadius: 20,
        }}
        className="comms-font-size-regular"
        disableUnderline={true}
        value={threadListSearchQuery}
        onChange={(e) => {
          dispatch(updateThreadListSearchQuery(e.target.value));
        }}
        sx={{ ...theme.fontConfig.regular, color: '#808285' }}
        placeholder="Search"
        startAdornment={
          <InputAdornment
            position="end"
            style={{ marginLeft: 10, marginRight: 10, cursor: 'pointer' }}
          >
            <COMMS_SVGS.Search color="#808285" />
          </InputAdornment>
        }
        endAdornment={
          <InputAdornment
            onClick={() => {
              dispatch(updateThreadListSearchQuery(''));
            }}
            position="end"
            style={{ marginLeft: 10, marginRight: 15, cursor: 'pointer' }}
          >
            {threadListSearchQuery?.length !== 0 ? (
              <COMMS_SVGS.CloseCross color="#808285" width={13} height={13} />
            ) : null}
          </InputAdornment>
        }
      />
    </FormControl>
  );
};
