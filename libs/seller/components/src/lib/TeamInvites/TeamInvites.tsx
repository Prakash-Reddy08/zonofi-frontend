import React, { useCallback, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import {
  ThemeContext,
  LinearGradientCard,
  TostMsg,
  ToastType,
  EmptyViewNew,
  SHARED_PNGS,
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
import { ZoButton } from '@zonofi/zo-components';
interface TeamInvitesProps {}

export const TeamInvites: React.FC<TeamInvitesProps> = () => {
  const [searchInput, setSearchInput] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const searchKey = useAppSelector(getSearchKey);
  const columnConfig = UseTableConfigSelector('TeamInvites');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [openAddActionModal, setOpenAddActionModal] = useState(false);

  const [filteredTeamMember, setFilteredTeamMembers] = useState([]);
  const [isSearchEnter, setIsSearchEnter] = useState(false);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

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
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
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
              ? ['search', 'break', 'other']
              : ['search']
          }
          heading={{ text: 'My Team', fontSize: 16 }}
          subHeading={{
            text: `${teamMembers?.length ?? 0} Users`,
            fontSize: 12,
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
      {teamMembersResponse?.isFetching || teamMembersResponse?.isLoading ? (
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
      ) : searchKey.length !== 0 && teamsList.length === 0 ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoSearchResultsImage}
          heading={'No Search Results Found'}
          text={
            'We couldn’t find any team members matching your search. Try a different keyword.'
          }
          textContainerStyles={{
            width: '320px',
          }}
        />
      ) : teamsList?.length === 0 ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoTeamMembers}
          heading="No Team Members Available"
          text="No team members have been added yet. Build your internal team to manage customers, orders, and field responsibilities"
          button={<ZoButton onClick={() => {}} />}
          textContainerStyles={{
            width: '570px',
          }}
        />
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
