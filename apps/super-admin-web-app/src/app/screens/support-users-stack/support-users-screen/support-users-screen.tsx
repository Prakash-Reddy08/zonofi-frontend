import React, { useEffect, useState } from 'react';
import {
  LinearGradientCard,
  ListingPageBaseLayout,
  ListingPageBodyBaseLayout,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { Text, View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  RolesLeftContent,
  RolesRightContent,
} from '@zonofi/super-admin-components';
import { TeamInvitesList } from 'libs/seller/components/src/lib/TeamInvites/TeamInviteList';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import { SupportUserList } from './supportUsersList';
import LinearGradient from 'react-native-linear-gradient';
import {
  getConfigByTableKey,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetUserSupportListQuery,
  useLazyGetWorkspaceRolesListQuery,
} from '@zonofi/seller-rtk-store';
import { xml } from 'd3';
import { SupportUserHeader } from './support-user-header';

export const SupportUserScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchInput, setSearchInput] = useState('');
  const [filteredTeamMember, setFilteredTeamMembers] = useState([]);
  const [isSearchEnter, setIsSearchEnter] = useState(false);
  const [supportList, setSupportList] = useState({
    data: [],
    isLoading: false,
  });
  const [fetchTeamMembers] = useLazyFilterTeamMembersListQuery();
  const [fetchsupportList, userSupportListResponse] =
    useLazyGetUserSupportListQuery();

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchWrokspaceRoles, workspaceRolesResponse] =
    useLazyGetWorkspaceRolesListQuery();

  useEffect(() => {
    fetchWrokspaceRoles({ includePermissions: true });
  }, []);

  // const fetchTeams = () => {
  //   fetchTeamMembers({ workspaceId });
  // };

  useEffect(() => {
    fetchsupportList('');
  }, []);

  useEffect(() => {
    setSupportList({
      ...userSupportListResponse,
      data:
        userSupportListResponse?.data &&
        Object.values(userSupportListResponse?.data)?.filter(
          (i) => typeof i === 'object'
        ),
    });
  }, [
    userSupportListResponse?.data &&
      Object.values(userSupportListResponse?.data)?.length,
    userSupportListResponse?.data,
  ]);

  const inviteId = useAppSelector(getUserData)?.inviteId;

  const teamsList = isSearchEnter ? filteredTeamMember : supportList?.data;
  [];

  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));

  const handleKeyDown = () => {
    const filteredList = supportList?.data?.filter(
      (x) =>
        x?.firstName
          ?.toLowerCase()
          .includes(searchInput?.toLowerCase()?.replace(' ', '')) ||
        x?.mobile
          ?.toLowerCase()
          .includes(searchInput?.toLowerCase().replace(' ', '')) ||
        x?.email
          ?.toLowerCase()
          .includes(searchInput?.toLowerCase()?.replace(' ', ''))
    );
    setFilteredTeamMembers(filteredList);
    setIsSearchEnter(true);
  };

  return (
    <>
      <CustomHeader
        left={[]}
        right={[]}
        heading={{ text: 'Platform Support Users' }}
      />
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
        }}
      >
        <LinearGradientCard
          cardStyle={{
            borderRadius: 4,
            marginHorizontal: 10,
            position: 'relative',
            zIndex: 0,
            marginTop: 10,
            width: '98.6%',
            height: '97.5%',
            padding: 20,
          }}
        >
          <SupportUserHeader
            setSearchInput={setSearchInput}
            userCount={supportList?.data?.length ?? 0}
            handleKeyDown={handleKeyDown}
            // temMemberId={}
            handleSearchInput={() => {
              setSearchInput('');
              setFilteredTeamMembers([]);
              setIsSearchEnter(false);
            }}
            searchInput={searchInput}
          />
          {supportList?.isLoading ? (
            <View style={{ flex: 1, height: '100vh' }}>
              {/* <ActivityIndicator
              color={'#9295A5'}
              animating
              size={'large'}
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            /> */}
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
                <View style={{ height: '80vh' }}>
                  <SupportUserList
                    teamInvitesList={teamsList}
                    columnConfig={columnConfig}
                  />
                </View>
              )}
            </View>
          )}
          {/* <ListingPageBodyBaseLayout>test</ListingPageBodyBaseLayout> */}
        </LinearGradientCard>
      </LinearGradient>
    </>
  );
};
