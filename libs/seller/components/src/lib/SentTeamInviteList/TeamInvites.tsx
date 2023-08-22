import React, { useContext, useState } from 'react';

import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator, View } from 'react-native';
import { ThemeContext, LinearGradientCard } from '@zonofi/shared';
import Header from './Header';
import {
  getConfigByTableKey,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { TeamInvitesHeader } from './TeamInvitesHeader';
import { TeamInvitesList } from './TeamInviteList';
interface TeamInvitesProps {}

export const TeamInvites: React.FC<TeamInvitesProps> = () => {
  const [searchInput, setSearchInput] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columnConfig = useAppSelector(getConfigByTableKey('teamInvites'));
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyFilterTeamMembersListQuery();
  const [filteredTeamMember, setFilteredTeamMembers] = useState([]);

  const fetchTeams = () => {
    fetchTeamMembers({ workspaceId });
  }

  React.useEffect(() => {
    fetchTeams()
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
  };

  const teamsList =
    filteredTeamMember?.length > 0
      ? filteredTeamMember
      : teamMembersResponse?.data;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <Header
        goBack={() => {
          // navigation.goBack();
        }}
        headerTitle={'Manage Teams'}
        titleDiscription={
          'Create and efficiently manage teams for streamlined collaboration.'
        }
      />

      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '87%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 20,
        }}
      >
        <TeamInvitesHeader
          setSearchInput={setSearchInput}
          isAddedTeamMember={() => {}}
          userCount={teamMembersResponse?.data?.length ?? 0}
          handleKeyDown={handleKeyDown}
          fetchTeams={fetchTeams}
          handleSearchInput={() => {
            setSearchInput('');
            setFilteredTeamMembers([]);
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
          <View style={{height: '80vh'}}>
               <TeamInvitesList
            teamInvitesList={teamsList ?? []}
            columnConfig={columnConfig}
            fetchTeams={fetchTeams}
          />
          </View>
       
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
