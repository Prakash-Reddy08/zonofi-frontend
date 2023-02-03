import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import _differenceBy from 'lodash/differenceBy';
import Header from './header';
import MembersList from './MembersList';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getSentAcceptedTeamInvites,
  getWorkspace,
  useAddChannelMembersMutation,
} from '@zonofi/seller-rtk-store';
import { useLazyGetChannelMembersSentInviteQuery } from '@zonofi/seller-rtk-store';
import { isWeb } from '@zonofi/shared';

export interface AddMemberProps {
  navigation?: any;
  route: any;
  onClose?: any;
}
const AddMember: React.FC<AddMemberProps> = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const workspaceData = useAppSelector(getWorkspace);
  const id = isWeb() ? props.route : props.route?.params?.channelId;

  const [fetchSentmember] = useLazyGetChannelMembersSentInviteQuery();
  const [addChannelMembers] = useAddChannelMembersMutation();
  const [selectMember, setSelectMember] = useState(new Map());
  const addMembersList = useAppSelector(getSentAcceptedTeamInvites);

  useEffect(() => {
    fetchSentmember({ workspaceId: workspaceData.id });
  }, []);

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

    if (id && channelMembers) {
      const channelObj = {
        channelId: id,
        channelMembers,
      };
      addChannelMembers(channelObj);
    }

    if (isWeb()) {
      props.onClose(false);
    } else {
      props.navigation.goBack();
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        goBack={() => {
          if (isWeb()) {
            props.onClose(false);
          } else {
            props.navigation.goBack();
          }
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

export default AddMember;
