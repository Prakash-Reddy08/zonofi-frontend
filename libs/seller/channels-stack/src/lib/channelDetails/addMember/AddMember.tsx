import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Button, useTheme } from 'react-native-paper';
import _differenceBy from 'lodash/differenceBy';
import Header from './header';
import MembersList from './MembersList';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getWorkspaceId,
  getSentAcceptedTeamInvites,
  getWorkspace,
  useAddChannelMembersMutation,
  getThreadById,
  dispatch,
  updateThread,
  useLazyGetChannelMembersQuery,
} from '@zonofi/seller-rtk-store';
import { useLazyGetChannelMembersSentInviteQuery } from '@zonofi/seller-rtk-store';
import { isWeb, ThreadTypesEnum } from '@zonofi/shared';

export interface AddMemberProps {
  navigation?: any;
  route?: any;
  onClose?: any;
  channelDetails?: any;
  setOpenDetails?: any;
  id?: string;
  navigateToChannelDetailsScreen: () => void;
}
const AddMember: React.FC<AddMemberProps> = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { channelDetails } = props;
  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const id = isWeb() ? props.route : props.id;
  const [getChannel, res] = useLazyGetChannelMembersQuery();
  const [fetchSentmember] = useLazyGetChannelMembersSentInviteQuery();
  const [addChannelMembers, response2] = useAddChannelMembersMutation();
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

  const onSelect = async () => {
    const channelMembers = Array.from(selectMember.values());
    if (id && channelMembers) {
      const channelObj = {
        channelId: id,
        channelMembers,
        channelType: channelDetails.channelType,
        workspaceId: workspaceId,
        channelSubType: channelDetails.channelSubType,
      };
      const response = await addChannelMembers(channelObj).unwrap();
      if (response) {
        const threadMembers = response;
        const selectId =
          channelObj.channelSubType === ThreadTypesEnum.IssueThread
            ? channelObj.channelId
            : threadMembers.id;

        const threadData = getThreadById(selectId);

        const members =
          channelObj.channelSubType === ThreadTypesEnum.IssueThread
            ? //@ts-ignore
              _.unionBy(threadData.members, threadMembers.members, 'id')
            : //@ts-ignore
              [...threadMembers.members];

        const thread =
          channelObj.channelSubType === ThreadTypesEnum.IssueThread
            ? {
                ...threadData,
                id: threadMembers.id,
                channelID: threadMembers.id,
                members,
                membersCount: { count: threadMembers.membersCount },
              }
            : {
                id: threadMembers.id,
                channelID: threadMembers.id,
                members,
                membersCount: { count: threadMembers.membersCount },
              };

        if (channelObj.channelSubType === ThreadTypesEnum.IssueThread) {
          dispatch(updateThread(thread));
        } else if (
          channelObj.channelSubType === ThreadTypesEnum.SingleThread ||
          channelObj.channelSubType === ThreadTypesEnum.GroupThread
        ) {
          if (channelObj.channelId !== thread.id) {
            if (!threadData) {
              const getThread = await getChannel({
                id: thread.id ?? '',
              }).unwrap();

              const record = {
                ...getThread,
                membersCount: thread.membersCount,
              };

              if (record) {
                dispatch(updateThread(record));
              }
            } else {
              dispatch(updateThread(thread));
            }
            if (isWeb()) {
              props.setOpenDetails(false);
              props.navigation(
                `/admin/communication/threads?threadChannelID=${thread.id}`
              );
            } else {
              props.navigateToChannelDetailsScreen();
            }
          }
        }
      }
    }

    if (isWeb()) {
      props.onClose(false);
    } else {
      props.navigateToChannelDetailsScreen();

      // props.navigation.goBack();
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

export default AddMember;
