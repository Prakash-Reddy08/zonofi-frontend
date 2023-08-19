import React, { useContext, useState } from 'react';

import LinearGradient from 'react-native-linear-gradient';

import { ThemeContext, LinearGradientCard } from '@zonofi/shared';
import Header from './Header';
import { getConfigByTableKey, useAppSelector, useLazyFilterTeamMembersListQuery, getWorkspaceId } from '@zonofi/seller-rtk-store';
import { TeamInvitesSummary } from './TeamInvitesSummary';
import { TeamInvitesList } from './TeamInviteList';
interface TeamInvitesProps {}

const renderDivisions = () => [
  {
    id: '1',
    name: 'Medicine',
  },
  {
    id: '2',
    name: 'Skin Care',
  },
  {
    id: '3',
    name: 'Treatments',
  },
  {
    id: '4',
    name: 'Fitness',
  },
  {
    id: '5',
    name: 'Surgical',
  },
  {
    id: '6',
    name: 'Covid',
  },
  {
    id: '7',
    name: 'Mom & Baby',
  },
  {
    id: '8',
    name: 'Ayurvedic',
  },
  {
    id: '9',
    name: 'Diabetes',
  },
  {
    id: '10',
    name: 'Eye Care',
  },
  {
    id: '11',
    name: 'Dental',
  },
];
const teamInvitesList = [
  {
    name: 'Pranay Sannakki',
    profileUrl: '',
    inviteStatus: 'A',
    mobile: '+91 9248384929',
    userType: 'Sales',
    role: 'Admin',
    fulfillmentLocationCode: '',
    divisions: renderDivisions(),
    id: '1',
  },
  {
    name: 'Abhijit Tadanki',
    profileUrl: '',
    inviteStatus: 'A',
    mobile: '+91 9248384929',
    userType: 'Sales',
    role: 'Manager',
    fulfillmentLocationCode: '',
    divisions: renderDivisions(),
    id: '2',
  },
  {
    name: 'Loshith Hegde',
    profileUrl: '',
    inviteStatus: 'N',
    mobile: '+91 9248384929',
    userType: 'Sales',
    role: 'Operator',
    fulfillmentLocationCode: '',
    divisions: [],
    id: '3',
  },
  {
    name: 'Karthikeyan Babu',
    profileUrl: '',
    inviteStatus: 'P',
    mobile: '+91 9248384929',
    userType: 'CFA',
    role: 'Admin',
    fulfillmentLocationCode: '7412-CFA AIL Hyderabad',
    divisions: renderDivisions(),
    id: '4',
  },
  {
    name: 'Chandra Jakati',
    profileUrl: '',
    inviteStatus: 'N',
    mobile: '+91 9248384929',
    userType: '',
    role: 'User',
    fulfillmentLocationCode: '',
    divisions: renderDivisions(),
    id: '5',
  },
  {
    name: 'Chandra Jakati',
    profileUrl: '',
    inviteStatus: 'A',
    mobile: '+91 9248384929',
    userType: 'Sales',
    role: 'Operator',
    fulfillmentLocationCode: '',
    divisions: renderDivisions(),
    id: '6',
  },
  {
    name: 'Arun Chowdhry',
    profileUrl: '',
    inviteStatus: 'P',
    mobile: '+91 9248384929',
    userType: 'CFA',
    role: 'Admin',
    fulfillmentLocationCode: '9483-CFA ARUN Mumbai',
    divisions: renderDivisions(),
    id: '7',
  },
];

export const TeamInvites: React.FC<TeamInvitesProps> = () => {
  const [searchInput, setSearchInput] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columnConfig = useAppSelector(getConfigByTableKey('teamInvites'));
  const workspaceId = useAppSelector(getWorkspaceId)
  const [fetchTeamMembers, teamMembersResponse] = useLazyFilterTeamMembersListQuery()

  React.useEffect(() => {
    fetchTeamMembers({workspaceId})
  },[])

  console.log('teamMembersResponse', teamMembersResponse?.data)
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
          userCount={5}
          handleKeyDown={handleKeyDown}
        />
        <TeamInvitesList
          teamInvitesList={teamMembersResponse?.data ?? []}
          columnConfig={columnConfig}
        />
      </LinearGradientCard>
    </LinearGradient>
  );
};
