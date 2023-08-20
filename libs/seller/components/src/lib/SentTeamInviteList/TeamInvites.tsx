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
import { TeamInvitesSummary } from './TeamInvitesSummary';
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

  React.useEffect(() => {
    fetchTeamMembers({ workspaceId });
  }, []);

  const handleKeyDown = () => {};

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
          height: '92%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 20,
        }}
      >
        <TeamInvitesSummary
          setSearchInput={setSearchInput}
          isAddedTeamMember={false}
          userCount={teamMembersResponse?.data?.length ?? 0}
          handleKeyDown={handleKeyDown}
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
          <TeamInvitesList
            teamInvitesList={teamMembersResponse?.data ?? []}
            columnConfig={columnConfig}
          />
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
