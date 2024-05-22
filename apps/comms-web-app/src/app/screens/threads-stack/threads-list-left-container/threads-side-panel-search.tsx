import { FormControl, Input, InputAdornment } from '@mui/material';
import { Strings, ThemeContext, colors } from '@zonofi/shared';
import * as React from 'react';
import './styles.scss';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getThreadListSearchQuery,
  getWorkspaceId,
  updateThreadListSearchQuery,
  useAppSelector,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  Avatar,
  ThreadSearchItemProps,
  ThreadSearchView,
} from '@zonofi/comms-channels-stack';
import Icon from 'react-native-easy-icon';

interface IThreadsSidePanelSearchProps {
  test?: any;
}

export const ThreadsSidePanelSearch: React.FunctionComponent<
  IThreadsSidePanelSearchProps
> = (props) => {
  const { theme } = React.useContext(ThemeContext);
  const threadListSearchQuery = useAppSelector(getThreadListSearchQuery);
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const workSpaceId = useAppSelector(getWorkspaceId);
  const [searchThreads, response] = useLazySearchThreadsQuery();

  React.useEffect(() => {
    return () => {
      dispatch(updateThreadListSearchQuery(''));
      //   dispatch(resetUpdateChannelListForUnread());
    };
  }, []);

  // calling the search query api
  React.useEffect(() => {
    searchThreads({
      searchKey: threadListSearchQuery,
      sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
    });
  }, [searchThreads, sellerWorkSpaceId, threadListSearchQuery, workSpaceId]);

  // For Add Member UI in the search list
  const AddMemberObj = {
    icon: (
      <Avatar
        icon={
          <Icon
            type={'antdesign'}
            name={'plus'}
            size={14}
            color={colors.steelBlue.color}
          />
        }
      />
    ),
    firstDesc: Strings.ADD_MEMBERS,
    firstDescColor: colors.steelBlue.color,
  };

  // getting the API response for CUSTOMER THREAD and converting the as per the UI props
  const customerThread =
    response?.data?.customerThread?.map((thread) => ({
      icon: <Avatar size={32} title={thread.channelName || '#'} />,
      firstDesc: thread.channelName || 'Member',
    })) || [];

  // pushing the AddMemberObj. It will be shown at last of the customer thread
  customerThread.push(AddMemberObj);

  // getting the API response for THREADS and converting the as per the UI props.
  const Threads =
    response?.data?.threads.map((thread) => ({
      icon: <Avatar size={32} title={thread.channelName || '#'} />,
      firstDesc: thread.channelName || 'Member',
    })) || [];

  // getting the API response for MEMBER THREAD and converting the as per the UI props
  const MemberThread =
    response?.data?.members?.map((thread) => ({
      icon: <Avatar size={32} title={thread?.companyName} />,
      firstDesc: thread?.companyName || 'Member',
      secondDesc: thread?.mobile && '+91 ' + thread?.mobile?.substring(3),
    })) || [];

  const AllThreadDetails =
    [
      {
        title: Strings.CUSTOMER_THREAD,
        Items: customerThread,
      },
      {
        title: Strings.THREADS,
        Items: Threads,
      },
      {
        title: Strings.MEMBERS,
        Items: MemberThread,
      },
    ].filter((section) => section?.Items?.length > 0) || [];

  return (
    <FormControl
      style={{
        flex: 1,
        height: 'fit-content',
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
        inputProps={{ style: { height: '32px' } }}
      />
      {threadListSearchQuery.length >= 2 && (
        <ThreadSearchView searchViewObj={AllThreadDetails} />
      )}
    </FormControl>
  );
};
