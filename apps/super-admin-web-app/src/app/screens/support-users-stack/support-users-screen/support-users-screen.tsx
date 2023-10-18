import React, { useState } from 'react';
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
import  {SupportUserList}  from './supportUsersList';
import LinearGradient from 'react-native-linear-gradient';
import { getConfigByTableKey, getUserData, getWorkspaceId, useAppSelector, useLazyFilterTeamMembersListQuery } from '@zonofi/seller-rtk-store';
import { xml } from 'd3';
import { SupportUserHeader } from './support-user-header';

export const SupportUserScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchInput, setSearchInput] = useState('');
  const [filteredTeamMember, setFilteredTeamMembers] = useState([]);
  const [isSearchEnter, setIsSearchEnter] = useState(false);
  const [fetchTeamMembers] =
  useLazyFilterTeamMembersListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const teamMembersResponse = {data: [
    {
        "mobile": "0918778778778",
        "assignedCustomers": "24",
        "name": "raj hans dt",
        "employeeCode": "263627",
        "userId": "68700271-21f0-482f-8de2-fff557d5e4ce",
        "userRole": "member",
        "id": "f0b3a997-e535-4673-87cd-65a72ce1fd1b",
        "inviteStatus": "A",
        "cityName": "",
        "profilePic": null,
        "address": "",
        "email": "test@testing.com",
        "inviteType": "team",
        "isActive": true,
        "isArchive": false,
        "customerGroups": [],
        "createdDate": "2023-10-16T09:08:10.509Z",
        "updatedDate": "2023-10-16T09:08:34.277Z",
        "userType": "Member",
        "senderWorkspace": {
            "id": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
            "spaceName": "sunpharmaqa",
            "userName": "SunPharma QA",
            "profilePic": null,
            "companyName": "sunpharmaqa"
        },
        "teamMemberRole": [
            {
                "id": "d19d6cea-3cdf-11ee-9c56-021250580db8",
                "createdDate": "2023-08-17T09:24:08.000Z",
                "updatedDate": "2023-09-05T11:14:03.411Z",
                "title": "Member",
                "slug": "member",
                "isActive": true,
                "description": "Member",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            },
            {
                "id": "29db7ee9-c7e5-11ed-843c-02527fe37582",
                "createdDate": "2023-03-21T12:37:38.204Z",
                "updatedDate": "2023-10-16T10:52:42.000Z",
                "title": "Admin",
                "slug": "adm",
                "isActive": true,
                "description": "Full Access",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            }
        ],
        "cfas": [],
        "divisions": []
    },
    {
        "mobile": "0919730161363",
        "assignedCustomers": "27",
        "name": "Prince Member",
        "employeeCode": "15390",
        "userId": "35d0821e-e09c-4414-a607-18fde5064fa9",
        "userRole": "member",
        "id": "84e9d833-4b72-47de-997f-ecebe25f3b41",
        "inviteStatus": "A",
        "cityName": "",
        "profilePic": null,
        "address": "",
        "email": "princek@pharmarack.com",
        "inviteType": "team",
        "isActive": true,
        "isArchive": false,
        "customerGroups": [],
        "createdDate": "2023-10-11T09:36:05.878Z",
        "updatedDate": "2023-10-11T09:50:26.164Z",
        "userType": "CFA",
        "senderWorkspace": {
            "id": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
            "spaceName": "sunpharmaqa",
            "userName": "SunPharma QA",
            "profilePic": null,
            "companyName": "sunpharmaqa"
        },
        "teamMemberRole": [
            {
                "id": "29db7ee9-c7e5-11ed-843c-02527fe37582",
                "createdDate": "2023-03-21T12:37:38.204Z",
                "updatedDate": "2023-10-16T10:52:42.000Z",
                "title": "Admin",
                "slug": "adm",
                "isActive": true,
                "description": "Full Access",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            },
            {
                "id": "05c3462d-31cc-11ee-9c56-021250580db8",
                "createdDate": "2023-08-03T07:04:43.000Z",
                "updatedDate": "2023-09-06T13:06:32.594Z",
                "title": "CFA",
                "slug": "cfa",
                "isActive": true,
                "description": "CFA",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            }
        ],
        "cfas": [
            {
                "id": "00634007-9c7a-415d-882a-d90ea5cea2a7",
                "createdDate": "2023-10-09T13:22:59.821Z",
                "updatedDate": "2023-10-09T13:22:59.821Z",
                "fulfillmentLocationCode": "7118",
                "physicalAddress": null,
                "supplierName": "7118-SPDL CFA-PULIYUR DS",
                "fulfillmentAddress": "NO.725,GRND FLR AND FIRST FLR,ADITYA,INDUSTRIAL PARK,NEDUNKULAM MAIN ROAD,PULIYUR SIVAGANGAI, SIVAGANGAI TALUK",
                "GSTNumber": "33ABBCS7694H1Z0",
                "businessPan": "ABBCS7694H",
                "postalCode": "625009",
                "isActive": true,
                "workspaceId": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
                "stateId": "2c758769-ca00-4ef6-be61-97a2b3230838",
                "country": "India",
                "cityName": "PULIYUR",
                "phone": null,
                "email": "Madurai.CNF@suncnf.com"
            },
            {
                "id": "4f33a7fa-bf7c-4d92-9e77-a6be0de8b244",
                "createdDate": "2023-10-09T13:22:41.842Z",
                "updatedDate": "2023-10-09T13:22:41.842Z",
                "fulfillmentLocationCode": "7006",
                "physicalAddress": null,
                "supplierName": "7006-SPDL SILIGURI CWH",
                "fulfillmentAddress": "PLOT NO: 187, KH. NO: 398, JL NO:55,MOUZA BANIAKHARI, 1ST FLOOR,",
                "GSTNumber": "19ABBCS7694H1ZQ",
                "businessPan": "ABBCS7694H",
                "postalCode": "734010",
                "isActive": true,
                "workspaceId": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
                "stateId": "6303851f-19ba-48a0-ac6f-d66054656827",
                "country": "India",
                "cityName": "SILIGURI",
                "phone": null,
                "email": "Siliguri.CWH@suncnf.com"
            }
        ],
        "divisions": []
    },
    {
        "mobile": "0918329769199",
        "assignedCustomers": "41",
        "name": "Siliguri",
        "employeeCode": "12345",
        "userId": "1884e05a-e9f0-48d1-9b22-5f0e6c0cb176",
        "userRole": "member",
        "id": "a12b5ffa-5f44-4dde-b6f9-a2a275cdc7b0",
        "inviteStatus": "A",
        "cityName": "",
        "profilePic": null,
        "address": "",
        "email": "akshayp@pharmarack.com",
        "inviteType": "team",
        "isActive": true,
        "isArchive": false,
        "customerGroups": [],
        "createdDate": "2023-10-04T07:51:07.429Z",
        "updatedDate": "2023-10-10T05:17:31.360Z",
        "userType": "CFA",
        "senderWorkspace": {
            "id": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
            "spaceName": "sunpharmaqa",
            "userName": "SunPharma QA",
            "profilePic": null,
            "companyName": "sunpharmaqa"
        },
        "teamMemberRole": [
            {
                "id": "29db7ee9-c7e5-11ed-843c-02527fe37582",
                "createdDate": "2023-03-21T12:37:38.204Z",
                "updatedDate": "2023-10-16T10:52:42.000Z",
                "title": "Admin",
                "slug": "adm",
                "isActive": true,
                "description": "Full Access",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            },
            {
                "id": "05c3462d-31cc-11ee-9c56-021250580db8",
                "createdDate": "2023-08-03T07:04:43.000Z",
                "updatedDate": "2023-09-06T13:06:32.594Z",
                "title": "CFA",
                "slug": "cfa",
                "isActive": true,
                "description": "CFA",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            }
        ],
        "cfas": [
            {
                "id": "5f5e113e-7a13-417f-8545-359bdd4a9ac5",
                "createdDate": "2023-09-26T13:20:36.922Z",
                "updatedDate": "2023-09-26T13:20:36.922Z",
                "fulfillmentLocationCode": "7401",
                "physicalAddress": null,
                "supplierName": "7401-SPDL DEPOT-SILIGURI",
                "fulfillmentAddress": "DAG-117,132,29,28/32,EASTERN BYPASS,,THAKURNAGAR,KH NO-115,35,SH NO-118,120,JL-02,SHREE LAXMI LOGISTICS COMP,GODOWN",
                "GSTNumber": "19ABBCS7694H1ZQ",
                "businessPan": "ABBCS7694H",
                "postalCode": "735135",
                "isActive": true,
                "workspaceId": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
                "stateId": "6303851f-19ba-48a0-ac6f-d66054656827",
                "country": "India",
                "cityName": "SILIGURI",
                "phone": null,
                "email": "Siliguri.Depot@suncnf.com"
            },
            {
                "id": "05c31112-b298-4f7d-aec8-bb66aa792df4",
                "createdDate": "2023-09-26T13:19:40.766Z",
                "updatedDate": "2023-09-26T13:19:40.766Z",
                "fulfillmentLocationCode": "7105",
                "physicalAddress": null,
                "supplierName": "7105-SPDL CFA-BHIWANDI DS",
                "fulfillmentAddress": "GODOWN NO 1,2B,3,4,5B,6 TO 10, 1ST FLR,,BLDG NO E-5, SHREE ARIHANT COMP, RETI-BUNDER ROAD, KALHER VILLAGE",
                "GSTNumber": "27ABBCS7694H1ZT",
                "businessPan": "ABBCS7694H",
                "postalCode": "421302",
                "isActive": true,
                "workspaceId": "8ef5d569-3419-44e5-bb33-3ecfd260f796",
                "stateId": "9f184aaf-2d2b-4968-9aef-47f84bbb8cef",
                "country": "India",
                "cityName": "BHIWANDI",
                "phone": null,
                "email": "bhiwandi.cnf@suncnf.com"
            }
        ],
        "divisions": []
    },
    {
        "mobile": "0919999977777",
        "assignedCustomers": "12",
        "name": "SunPharma",
        "employeeCode": "NA",
        "userId": "683dfad7-8cbc-4a5d-a860-b56967a282945",
        "userRole": "admin",
        "id": "f6682235-625f-4a8a-84af-a47028f79860b",
        "inviteStatus": "A",
        "cityName": "",
        "profilePic": null,
        "address": "",
        "email": "sunpharmaqa_sq@yopmail.com",
        "inviteType": "teamowner",
        "isActive": true,
        "isArchive": false,
        "customerGroups": [],
        "createdDate": "2023-09-13T06:21:42.532Z",
        "updatedDate": "2023-09-13T06:21:42.531Z",
        "userType": null,
        "senderWorkspace": {
            "id": "8ef5d569-3419-44e5-bb33-3ecfd260f7296",
            "spaceName": "sunpharmaqa",
            "userName": "SunPharma QA",
            "profilePic": null,
            "companyName": "sunpharmaqa"
        },
        "teamMemberRole": [
            {
                "id": "29db7ee9-c7e5-11ed-843c-02527fe637582",
                "createdDate": "2023-03-21T12:37:38.204Z",
                "updatedDate": "2023-10-16T10:52:42.000Z",
                "title": "Admin",
                "slug": "adm",
                "isActive": true,
                "description": "Full Access",
                "isSeller": true,
                "isBuyer": true,
                "parentRoleId": null
            }
        ],
        "cfas": [],
        "divisions": []
    }
], isLoading: false,}

const fetchTeams = () => {
  fetchTeamMembers({ workspaceId });
};

const inviteId = useAppSelector(getUserData)?.inviteId;

const getSortedList = () => {
  const teamOwner = teamMembersResponse?.data?.find((x) => x?.inviteType === 'teamowner');
  const filteredList = teamMembersResponse?.data?.filter(
    (x) => x?.inviteType !== 'teamowner'
  );
  if (teamOwner?.id === inviteId) {
    return teamMembersResponse?.data?.length > 0 ? [teamOwner, ...filteredList] : [];
  } else {
    const user = teamMembersResponse?.data?.find((x) => x?.id === inviteId);
    const remainingList = teamMembersResponse?.data?.filter((x) => x.id !== inviteId);
    return teamMembersResponse?.data?.length > 0 ? [teamOwner, user, ...remainingList] : [];
  }
};

const teamsList = isSearchEnter
? filteredTeamMember
: getSortedList();

  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));

  const handleKeyDown = () => {
    const filteredList = teamMembersResponse?.data?.filter(
      (x) =>
        x.name
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', '')) ||
        x.mobile
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', '')) ||
        x.email    
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', ''))
    );
    setFilteredTeamMembers(filteredList);
    setIsSearchEnter(true);
  };


  return (
    <>
      <CustomHeader left={[]} right={[]} heading={{ text: 'Platform Support Users' }} />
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
          width : '98.6%',
          height: '97.5%',
          padding: 20,
        }}
      >
           <SupportUserHeader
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
