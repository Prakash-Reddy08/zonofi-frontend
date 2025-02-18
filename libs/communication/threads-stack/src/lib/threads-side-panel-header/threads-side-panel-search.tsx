import { FormControl, Input, InputAdornment } from '@mui/material';
import { Strings, ThemeContext, colors } from '@zonofi/shared';
import * as React from 'react';
import {
  ChannelTypeEnum,
  RecentThreadSearcList,
  addRecentThreadSearchList,
  dispatch,
  getAllRecentThreadSearchList,
  getCustomerThreads,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateCurrentChannel,
  updateThreadTabNavigationValue,
  useAppSelector,
  useCreateThreadMutation,
  useGetLoggedInUserType,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Avatar } from '@zonofi/comms-channels-stack';
import Icon from 'react-native-easy-icon';
import {
  ThreadNewCustomerDrawer,
  ThreadSearchItemProps,
  ThreadSearchView,
} from '../thread-search-view';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { useGetPaginatedThreadsList, ChannelCustomType } from '@zonofi/chats-common';

export const ThreadsSidePanelSearch: React.FunctionComponent = () => {
  const { theme } = React.useContext(ThemeContext);
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const workSpaceId = useAppSelector(getWorkspaceId);
  const customerThreads = useAppSelector(getCustomerThreads);
  const [searchThreads, response] = useLazySearchThreadsQuery();
  const [createThread, threadResponse] = useCreateThreadMutation();
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [showSearchBar, setShowSearchBar] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [searchData, setSearchData] = React.useState<RecentThreadSearcList[]>(
    []
  );
  const { fetchChannelMetadataByIds } = useGetPaginatedThreadsList(
    ChannelCustomType.CustomerThread
  );
  const loggedInUser = useGetLoggedInUserType();
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    return () => {
      setSearchText('');
    };
  }, []);

  // calling the search query api
  React.useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      searchThreads({
        searchKey: searchText,
        sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
      });
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchText, searchThreads, sellerWorkSpaceId, workSpaceId]);

  const onCreateThread = (inviteId: string) => {
    createThread({ sellerWorkspaceId: workSpaceId, inviteIds: [inviteId] });
  };

  // calling the search query api
  // React.useEffect(() => {
  //   searchText.length >= 2 &&
  //     searchThreads({
  //       searchKey: searchText,
  //       sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
  //     });
  // }, [searchThreads, sellerWorkSpaceId, searchText, workSpaceId]);

  // For Add Member UI in the search list
  const AddMemberObj: ThreadSearchItemProps = {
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
    firstDesc: Strings.ADD_CUSTOMER,
    firstDescColor: colors.steelBlue.color,
    onClick: () => setOpenDrawer(true),
  };

  const getSearchList = (
    channelId: string,
    firstDesc: string,
    isCustomerThread?: boolean,
    secondDesc?: string,
    thirdDesc?: string
  ) => {
    const exists = searchData.some((data) => data.channelId === channelId);

    if (!exists) {
      const tempData = [...searchData];
      tempData.push({
        channelId: channelId,
        firstDesc: firstDesc,
        secondDesc: secondDesc,
        thirdDesc: thirdDesc,
      });
      setSearchData(tempData);
      if (isCustomerThread) {
        dispatch(
          updateThreadTabNavigationValue(ChannelTypeEnum.CUSTOMERTHREAD)
        );
      } else {
        dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
      }
      dispatch(addRecentThreadSearchList(tempData));
      setSearchText('');
    }
  };

  const customerThreads = useAppSelector(getCustomerThreads);

  // getting the API response for CUSTOMER THREAD and converting the as per the UI props
  const customerThread: ThreadSearchItemProps[] =
    response?.data?.customerThreads?.map((thread) => ({
      icon: (
        <Avatar size={32} title={thread.channelName || thread.companyName} />
      ),
      firstDesc: thread.channelName || thread.companyName || '-',
      secondDesc: thread.distributorCode,
      thirdDesc: thread?.phone && '+91 ' + thread?.phone?.substring(3),
      onClick: () => {
        const foundChannel = customerThreads?.find(
          (th) => th.id === thread?.channelId
        );
        if (!foundChannel && thread?.channelId) {
           fetchChannelMetadataByIds([thread.channelId]);
        }
        thread?.channelId && dispatch(updateCurrentChannel(thread.channelId));
        
        if (thread.channelId) {
          
          getSearchList(
            thread.channelId,
            thread.channelName || thread.companyName || '-',
            true,
            thread.distributorCode,
            thread?.phone && '+91 ' + thread?.phone?.substring(3)
          );
          dispatch(updateCurrentChannel(thread.channelId));
          dispatch(
            updateThreadTabNavigationValue(ChannelTypeEnum.CUSTOMERTHREAD)
          );
          setSearchText('');
        } else {
          onCreateThread(thread?.inviteId || '');
        }
      },
    })) || [];

  const isUserPermittedToCreateCustomer = useGetIsUserPermitted([
    'customer_write',
  ]);

  if (loggedInUser !== 'distributor' && isUserPermittedToCreateCustomer) {
    // pushing the AddMemberObj. It will be shown at last of the customer thread
    customerThread.push(AddMemberObj);
  }

  // getting the API response for THREADS and converting the as per the UI props.
  const Threads: ThreadSearchItemProps[] =
    response?.data?.groupsAndIssueThreads?.map((thread) => ({
      icon: <Avatar size={32} title={thread.channelName} />,
      firstDesc: thread.channelName || '-',
      onClick: () => {
        getSearchList(thread.id, thread.channelName || '-', false);
        dispatch(updateCurrentChannel(thread.id));
        dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
        setSearchText('');
      },
    })) || [];

  // getting the API response for MEMBER THREAD and converting the as per the UI props
  const MemberThread =
    response?.data?.teamMembers?.map((thread) => ({
      icon: <Avatar size={32} title={thread?.userFirstName} />,
      firstDesc: thread?.userFirstName   || '-',
      secondDesc: thread?.userMobile && '+91 ' + thread?.userMobile?.substring(3),
      onClick: () => onCreateThread(thread.inviteId || ''),
    })) || [];

  // getting the reacent search data
  const recentThreadSearch = useAppSelector(getAllRecentThreadSearchList);

  const recentSearchListData = recentThreadSearch.map((data) => ({
    icon: <Avatar size={32} title={data.firstDesc} />,
    firstDesc: data.firstDesc,
    secondDesc: data.secondDesc,
    thirdDesc: data.thirdDesc,
    onClick: () => {
      dispatch(updateCurrentChannel(data.channelId));
      dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.CUSTOMERTHREAD));
      setSearchText('');
    },
  }));

  const AllThreadDetails =
    [
      {
        title: 'Recent Search',
        Items: recentSearchListData,
      },
      {
        title: Strings.CUSTOMERS,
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

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      // Detect Ctrl+F or Cmd+F
      if (event.key === 'f' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  React.useEffect(() => {
    if (threadResponse?.isSuccess) {
      setSearchText('');
    }
  }, [threadResponse]);

  return (
    <FormControl
      style={{
        flex: 1,
        height: 'fit-content',
      }}
    >
      <Input
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            setSearchText('');
            inputRef?.current?.blur();
          }
        }}
        inputRef={inputRef}
        style={{
          display: 'flex',
          justifyContent: 'center',
          flex: 1,
          margin: '10px 12px 10px 16px',
          width: 'auto',
          border: '1px solid #5281B0',
          borderRadius: 6,
        }}
        className="comms-font-size-regular"
        disableUnderline={true}
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
        }}
        sx={{ ...theme.fontConfig.semiBold, color: '#rgb(36, 43, 53)' }}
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
              setSearchText('');
            }}
            position="end"
            style={{ marginLeft: 10, marginRight: 15, cursor: 'pointer' }}
          >
            {searchText?.length !== 0 ? (
              <COMMS_SVGS.CloseCross color="#808285" width={13} height={13} />
            ) : null}
          </InputAdornment>
        }
        onFocus={() => setShowSearchBar(true)}
        onBlur={() => setShowSearchBar(false)}
        inputProps={{ style: { height: '32px', padding: 0 } }}
      />
      {searchText && <ThreadSearchView searchViewObj={AllThreadDetails} />}

      {openDrawer && (
        <ThreadNewCustomerDrawer
          isOpen={openDrawer}
          onClose={() => setOpenDrawer(false)}
          setSearchText={() => setSearchText('')}
        />
      )}
    </FormControl>
  );
};
