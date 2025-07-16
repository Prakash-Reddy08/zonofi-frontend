import React, { useCallback, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import {
  ThemeContext,
  LinearGradientCard,
  TostMsg,
  ToastType,
} from '@zonofi/shared';
import {
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  getWorkspaceId,
  getUserId,
  getTeamMembers,
  dispatch,
  updateSearchKey,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import { TeamInvitesHeader } from './TeamInvitesHeader';
import { TeamInvitesList } from './TeamInviteList';
import {
  UseTableConfigSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
import { CustomHeader, Toast } from '@zonofi/seller-design-system';
import { debounce } from 'lodash';
interface TeamInvitesProps {}

export const TeamInvites: React.FC<TeamInvitesProps> = () => {
  const [searchInput, setSearchInput] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const searchKey = useAppSelector(getSearchKey);
  const [openAddActionModal, setOpenAddActionModal] = useState(false);
  const columnConfig = UseTableConfigSelector('TeamInvites');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [filteredTeamMember, setFilteredTeamMembers] = useState([]);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [isSearchEnter, setIsSearchEnter] = useState(false);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  useEffect(() => {
    if (teamMembersResponse?.isSuccess) {
      const {
        page = 0,
        pageSize = 0,
        totalRecords = 0,
      } = teamMembersResponse.data || {};

      const startRecordCal = page
        ? page > 1
          ? (page - 1) * pageSize + 1
          : 1
        : 0;

      const endRecordCal = Math.min(page * pageSize, totalRecords);
      setStartRecord(startRecordCal);
      setEndRecord(endRecordCal);
    }
  }, [teamMembersResponse]);

  const [toastMsg, setToastMsg] = React.useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const userId = useAppSelector(getUserId);
  const teamMembers = useAppSelector(getTeamMembers);

  const fetchTeams = () => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId ?? '',
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
      includeCfaAndDivisions: true,
      page: searchKey ? 1 : pageNo,
      pageSize: searchKey ? 20 : pageSize,
      userType: ['TeamOwner', 'CFA', 'M'],
    });
  };

  React.useEffect(() => {
    if (searchInput?.length === 0) {
      setIsSearchEnter(false);
    }
  }, [searchInput]);

  React.useEffect(() => {
    fetchTeams();
  }, []);

  const handleKeyDown = () => {
    const filteredList = teamMembers?.filter(
      (x) =>
        x.name
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', '')) ||
        x.mobile
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', ''))
    );
    setFilteredTeamMembers(filteredList);
    setIsSearchEnter(true);
  };

  const getSortedList = () => {
    const teamOwner = teamMembers?.find((x) => x?.inviteType === 'teamowner');
    const filteredList = teamMembers?.filter(
      (x) => x?.inviteType !== 'teamowner'
    );

    if (teamOwner?.userId === userId) {
      return teamMembers?.length > 0 ? [teamOwner, ...filteredList] : [];
    } else {
      const user = teamMembers?.find((x) => x?.userId === userId);
      const remainingList = filteredList?.filter(
        (x) => x.userId !== userId && x?.inviteType !== 'teamowner'
      );
      const result = [];
      if (teamOwner) result.push(teamOwner);
      if (user) result.push(user);
      return result.concat(remainingList ?? []);
    }
  };

  const teamsList = isSearchEnter ? filteredTeamMember : getSortedList();

  const getAddNewMemberButton = () => {
    return (
      <TeamInvitesHeader
        setSearchInput={setSearchInput}
        userCount={teamMembers?.length ?? 0}
        handleKeyDown={handleKeyDown}
        // temMemberId={}
        handleSearchInput={() => {
          setSearchInput('');
          setFilteredTeamMembers([]);
          setIsSearchEnter(false);
        }}
        searchInput={searchInput}
      />
    );
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      fetchTeamMembers({
        workspaceId,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: true,
        includeCfaAndDivisions: true,
        searchKey: searchKey,
      });
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    if (searchKey !== '' && !openAddActionModal) {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      fetchTeams();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    fetchTeams();
  }, [pageNo, pageSize]);

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        flex: 1,
        borderRadius: 4,
        overflow: 'hidden',
        margin: 8,
        height: '100%',
      }}
    >
      {/* <Header
        goBack={() => {
          // navigation.goBack();
        }}
        headerTitle={isUserAllowedToUpdateTeamMember ? 'Manage Teams' : 'Teams'}
        titleDiscription={
          'Create and efficiently manage teams for streamlined collaboration.'
        }
      /> */}
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={
            isUserAllowedToUpdateTeamMember
              ? ['search', 'break', 'other', 'break', 'pagination']
              : ['search']
          }
          heading={{ text: 'My Team', fontSize: 16 }}
          subHeading={{
            text: `${teamMembers?.length ?? 0} Users`,
            fontSize: 12,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: teamMembersResponse?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (teamMembersResponse?.data?.totalRecords || 0) / pageSize
            ),
            // lastPage: Math.ceil(
            //   (campaignListResponse?.data?.totalCount || 0) / pageSize
            // ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          subHeaderRight={true}
          search={{
            placeholderText: 'Search by name and Mobile Number',
            onCancelSearch: () => {
              dispatch(updateSearchKey(''));
            },
          }}
          extraJSXElements={
            isUserAllowedToUpdateTeamMember ? [getAddNewMemberButton()] : null
          }
        />
      </div>
      {teamMembersResponse?.isLoading ? (
        <View
          // @ts-ignore
          style={{ flex: 1, height: '100vh' }}
        >
          <ActivityIndicator
            color={'#9295A5'}
            animating
            size={'large'}
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        </View>
      ) : isSearchEnter && filteredTeamMember?.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            No Search Results Found.
          </Text>
        </View>
      ) : (
        <TeamInvitesList
          teamInvitesList={teamsList ?? []}
          columnConfig={columnConfig}
          fetchTeams={fetchTeams}
          setToastMsg={setToastMsg}
          toastMsg={toastMsg}
          openAddActionModal={openAddActionModal}
          setOpenAddActionModal={setOpenAddActionModal}
        />
      )}
    </LinearGradientCard>
  );
};
