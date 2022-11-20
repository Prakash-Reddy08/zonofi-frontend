import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import _differenceBy from 'lodash/differenceBy';
import Header from './header';
import MembersList from './MembersList';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { useLazyGetChannelMembersSentInviteQuery } from 'libs/seller/rtk-store/src/SentTeamInvites';

const AddMember = (props) => {
  const {
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const workspaceData = useAppSelector(getWorkspace)

  const [fetchSentmember,fetchResponseSentMember] = useLazyGetChannelMembersSentInviteQuery()

  const [selectMember, setSelectMember] = useState(new Map());

  const addMembersList = [
    {
        "mobile": "0919823923892",
        "name": "nika 89",
        "userId": "c8bbc9de-3711-44dc-9545-50fb55e3e780",
        "userRole": "member",
        "id": "099d6447-4cb2-454b-9a57-5e76442df9de",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-06-04T18:23:11.000Z",
        "updatedDate": "2022-06-06T04:39:23.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0914500000465",
        "name": "raju",
        "userId": "9e4b3408-a7af-41b8-a551-4ce6dc656d96",
        "userRole": "member",
        "id": "1086d390-b447-4f9c-8e2c-5035b2079617",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-09-01T15:34:31.000Z",
        "updatedDate": "2022-09-01T16:00:14.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0910000309403",
        "name": "tomm",
        "userId": "b5c7bf38-0e62-428b-bca5-d42cc7d612f3",
        "userRole": "member",
        "id": "21171e96-1fc7-4aa2-8d68-0151d33b7f98",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-09-01T15:45:40.000Z",
        "updatedDate": "2022-09-01T15:50:32.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0910009384037",
        "name": "pokio",
        "userId": "439f71bc-5ba4-403e-bc87-dcca0f3339c4",
        "userRole": "member",
        "id": "2f643ac5-ce87-4ecd-848d-f1b42c8cb647",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [
            {
                "customerGroupId": "2150c4de-2393-4586-aded-72191509b2e2",
                "customerGroupName": "l1"
            },
            {
                "customerGroupId": "c60b58af-cde5-40ec-b5cf-2e535ea0b5f7",
                "customerGroupName": "zone "
            },
            {
                "customerGroupId": "276ed97b-7857-4571-bcf8-e02d9d748d38",
                "customerGroupName": "Defence CLY Top"
            }
        ],
        "createdDate": "2022-03-09T09:29:37.000Z",
        "updatedDate": "2022-03-09T09:30:25.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0912039203029",
        "name": "jayesh",
        "userId": "e43220ff-439e-4892-9f0b-5a228512cd18",
        "userRole": "member",
        "id": "3189f601-e5af-4f21-b0be-ecc00b0ec138",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-09-01T15:21:31.000Z",
        "updatedDate": "2022-09-01T15:59:49.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0910009384039",
        "name": "joshii",
        "userId": "8dd50bd9-18b7-4832-b60c-a1d8fa3af106",
        "userRole": "member",
        "id": "467a2b2f-8617-4a9e-92b5-33fd2dc905bd",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-03-09T09:29:37.000Z",
        "updatedDate": "2022-04-01T11:37:01.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0910009384038",
        "name": "ajaya",
        "userId": "4c9e3a27-60a8-452c-9f78-e73a838b6473",
        "userRole": "member",
        "id": "4a162999-03fd-47c5-a1d0-c432df50fd33",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-03-09T09:29:37.000Z",
        "updatedDate": "2022-08-03T12:01:18.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0910097222383",
        "name": "jordi",
        "userId": "0ed8b41b-912d-4e87-bd91-8db44f4d4243",
        "userRole": "member",
        "id": "733ad398-aa2e-4090-8757-4420eb867de8",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-02-09T08:11:45.000Z",
        "updatedDate": "2022-02-09T08:12:05.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0919450909459",
        "name": "tokio39",
        "userId": "bab69480-9a5d-400a-957a-00e0e6bba621",
        "userRole": "member",
        "id": "ace7fbd6-dc3f-4d20-a21b-c09c0b153bbb",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [
            {
                "customerGroupId": "57075287-da16-468f-9bde-2ee0c10ffe53",
                "customerGroupName": "Michegan"
            },
            {
                "customerGroupId": "276ed97b-7857-4571-bcf8-e02d9d748d38",
                "customerGroupName": "Defence CLY Top"
            }
        ],
        "createdDate": "2022-06-06T12:28:27.000Z",
        "updatedDate": "2022-06-06T12:30:30.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0910009384036",
        "name": "tomar",
        "userId": "5901d84f-4f16-449a-9f30-393738b9bfb9",
        "userRole": "member",
        "id": "bd29653a-ee34-455f-bf9d-3787710454f8",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-03-09T09:29:37.000Z",
        "updatedDate": "2022-10-11T12:00:39.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0913232323232",
        "name": "niko",
        "userId": "b9487fb1-7f7b-40cb-bccc-2878ebb0a4c5",
        "userRole": "member",
        "id": "df008465-8e4e-40b6-9c19-1928d8984a85",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-06-04T18:31:25.000Z",
        "updatedDate": "2022-10-11T12:08:10.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0919348753489",
        "name": "sridhar ",
        "userId": "587dcb80-bbee-419a-8ffc-484a38c065d3",
        "userRole": "member",
        "id": "e8e15355-ff48-4433-bcf0-5952e73fcb26",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [
            {
                "customerGroupId": "d1c0fcd2-3fe7-4816-a8d4-9530f9bf7f0e",
                "customerGroupName": "DammaiGuda"
            },
            {
                "customerGroupId": "57075287-da16-468f-9bde-2ee0c10ffe53",
                "customerGroupName": "Michegan"
            },
            {
                "customerGroupId": "d400734b-4d65-4a07-b79f-116d0a0ec7e7",
                "customerGroupName": "Safilguda Top"
            }
        ],
        "createdDate": "2022-06-16T11:50:14.000Z",
        "updatedDate": "2022-06-16T11:50:34.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0915468786767",
        "name": "dddd",
        "userId": "2bc848ae-e450-41c3-9984-d64ec53530d6",
        "userRole": "member",
        "id": "f0fd2473-1e62-47c3-afab-3501913462e7",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-09-01T16:00:41.000Z",
        "updatedDate": "2022-10-11T12:09:17.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    },
    {
        "mobile": "0915151515151",
        "name": "Nil l",
        "userId": "4e81e1de-8068-4fa2-a5ce-d5a7bce1b96f",
        "userRole": "member",
        "id": "f766ba4c-34c7-4183-9245-e80cead0dedf",
        "inviteStatus": "A",
        "cityName": null,
        "profilePic": null,
        "address": null,
        "email": null,
        "inviteType": "team",
        "customerGroups": [],
        "createdDate": "2022-05-24T04:42:49.000Z",
        "updatedDate": "2022-10-11T12:22:10.000Z",
        "senderWorkspace": {
            "id": "663c3120-7ba6-44c4-aa28-21f22815a43b",
            "spaceName": "lokes",
            "userName": "j",
            "profilePic": null,
            "companyName": "nilesh k"
        }
    }
]

  useEffect(() => {

    fetchSentmember({ workspaceId: workspaceData.id })
    // getTeamInvite({ workspaceId: workspaceData.id });
  }, []);

  useEffect(()=>{
console.log(fetchResponseSentMember,"fetchResponseSentMember")
  },[fetchResponseSentMember])

  const itemClicked = (item) => {
    const selectedMember = new Map(selectMember);
    const obj = {
      addedUser: item.userId,
      role: 'member',
    };
    if (selectedMember.get(`${item.userId}`)) {
      selectedMember.delete(`${item.userId}`);
    } else {
      selectedMember.set(`${item.userId}`, obj);
    }
    setSelectMember(selectedMember);
  };

  const onSelect = () => {
    const channelMembers = Array.from(selectMember.values());
    const channelObj = {
      channelId: props.route?.params?.channelID,
      channelMembers,
    };
    // addChannelMembers({ channelObj });
    
      props.navigation.goBack();
    
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        goBack={() => {
            props.navigation.goBack();
        }}
      />
      {addMembersList?.length ? (
        <FlatList
          data={addMembersList}
          renderItem={(item) => {
            return (
              <MembersList
                item={item.item}
                selectMember={selectMember || []}
                itemClicked={itemClicked}
              />
            );
          }}
          ListFooterComponent={() => <View style={{ height: 100 }} />}
        />
      ) : (
        <View
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text
            style={[
              fonts.regular,
              { color: colors.white, textAlign: 'center' },
            ]}
          >
            There are no members to add
          </Text>
        </View>
      )}
      {selectMember?.size ? (
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            onPress={() => {
              onSelect();
             
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Add Members
            </Text>
          </Button>
        </LinearGradient>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  linearGradient: {
    borderRadius: 5,
    marginTop: 10,
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    marginHorizontal: 30,
    justifyContent: 'center',
    // alignSelf: 'center',
  },
  loginButton: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
});

// const mapStateToProps = ({}, props) => {
//   let id = props.route?.params?.channelID ?? '';
//   let teamInvites = invitesOperations.getSentAcceptedTeamInvites();
//   let invitedUser = teamInvites.map((invitedUser) => invitedUser);
//   //@ts-ignore
//   let channelMembers = channelsOperations.getChannelById(id);
//   let user = userOperations.getUser();
//   //@ts-ignore
//   let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
//   let members = channelMembers?.members?.map((member: any) => {
//     return member.user;
//   });

//   let addMembersList = _differenceBy(invitedUser, members, 'id');
//   console.log('Add members list', addMembersList);

//   return {
//     addMembersList,
//     workspaceData,
//   };
// };

// const mapDispatchToProps = {
//   getTeamInvite: invitesOperations.getSentTeamInvitesFromServer,
//   addChannelMembers: channelsOperations.addChannelMembers,
// };

export default AddMember
