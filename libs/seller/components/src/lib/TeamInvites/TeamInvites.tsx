import React, { useContext, useState } from 'react';

import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator, View, Text } from 'react-native';
import { ThemeContext, LinearGradientCard } from '@zonofi/shared';
import Header from './Header';
import {
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  getWorkspaceId,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { TeamInvitesHeader } from './TeamInvitesHeader';
import { TeamInvitesList } from './TeamInviteList';
import {
  UseTableConfigSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
interface TeamInvitesProps {}

export const TeamInvites: React.FC<TeamInvitesProps> = () => {
  const [searchInput, setSearchInput] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columnConfig = UseTableConfigSelector('TeamInvites');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyFilterTeamMembersListQuery();
  const [filteredTeamMember, setFilteredTeamMembers] = useState([]);
  const [isSearchEnter, setIsSearchEnter] = useState(false);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  const userId = useAppSelector(getUserData)?.id;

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
    const filteredList = teamMembersResponse?.data?.filter(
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
    const teamOwner = teamMembersResponse?.data?.find(
      (x) => x?.inviteType === 'teamowner'
    );
    const filteredList = teamMembersResponse?.data?.filter(
      (x) => x?.inviteType !== 'teamowner'
    );

    if (teamOwner?.userId === userId) {
      return teamMembersResponse?.data?.length > 0
        ? [teamOwner, ...filteredList]
        : [];
    } else {
      const user = teamMembersResponse?.data?.find((x) => x?.userId === userId);
      const remainingList = filteredList?.filter(
        (x) => x.userId !== userId && x?.inviteType !== 'teamowner'
      );
      return teamMembersResponse?.data?.length > 0
        ? [teamOwner, user, ...remainingList]
        : [];
    }
  };

  const teamsList = isSearchEnter ? filteredTeamMember : getSortedList();

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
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

      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 10,
          width: '98.6%',
          height: '99%',
        }}
      >
        <TeamInvitesHeader
          setSearchInput={setSearchInput}
          userCount={teamMembersResponse?.data?.length ?? 0}
          handleKeyDown={handleKeyDown}
          // temMemberId={}
          handleSearchInput={() => {
            setSearchInput('');
            setFilteredTeamMembers([]);
            setIsSearchEnter(false);
          }}
          searchInput={searchInput}
        />
        {teamMembersResponse?.isLoading ? (
          <View style={{ flex: 1, height: '100vh' }}>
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
        ) : (
          <View>
            {isSearchEnter && filteredTeamMember?.length === 0 ? (
              <View
                style={{
                  height: '80vh',
                  width: '100%',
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
              <View style={{ height: '80vh', marginHorizontal: 10 }}>
                <TeamInvitesList
                  teamInvitesList={teamsList ?? []}
                  columnConfig={columnConfig}
                  fetchTeams={fetchTeams}
                />
              </View>
            )}
          </View>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
