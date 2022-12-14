import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  colors,
  EmptyCheckWrapper,
  fontConfig,
  LoadingSpinner,
  Strings,
} from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getWorkspaceId,
  sentTeamInvite,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import TeamMemberItem from '../team-member-item/team-member-item';
import { Z_SVGS } from '@zonofi/seller-design-system';

/* eslint-disable-next-line */
export interface TeamListProps {}

export const TeamList: React.FC<TeamListProps> = () => {
  const [fetch, response] = useLazyGetChannelMembersSentInviteQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    fetch({ workspaceId: workspaceId });
  }, [workspaceId]);
  const [acceptedInvites, setAcceptedInvites] = useState<sentTeamInvite[]>([]);
  const [pendingInvites, setPendingInvites] = useState<sentTeamInvite[]>([]);

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setAcceptedInvites(response.data.filter((x) => x.inviteStatus === 'A'));
      setPendingInvites(response.data.filter((x) => x.inviteStatus !== 'A'));
    }
  }, [response]);

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <EmptyCheckWrapper
      check={_.isEmpty(response.data)}
      emptyView={
        <View style={styles.emptyContainer}>
          <Z_SVGS.TeamGrey
            //@ts-ignore
            height={40}
            width={70}
          />
          <Text style={styles.regularText}>{Strings.ADD_NEW_TEAM_MEMBERS}</Text>
        </View>
      }
      Component={
        <ScrollView>
          {acceptedInvites.length > 0 && (
            <View style={styles.headerContainer}>
              <Text style={styles.headingText}>
                {`${acceptedInvites.length} ${Strings.TEAM_MEMBERS}`}
              </Text>
              <View style={styles.divider} />
            </View>
          )}
          <FlatList
            data={acceptedInvites}
            keyExtractor={(item) => item?.id ?? ''}
            renderItem={({ item }) => (
              <TeamMemberItem
                name={item?.name ?? ''}
                profilePic={item?.profilePic ?? ''}
                mobile={item?.mobile ?? ''}
                routes={item?.customerGroups ?? []}
                inviteType={item?.inviteType ?? ''}
                userRole={item?.userRole ?? ''}
                key={item?.id ?? ''}
                id={item?.id ?? ''}
                userId={item?.userId ?? ''}
                inviteStatus={item?.inviteStatus ?? ''}
              />
            )}
            ListFooterComponent={
              <View
                style={{ height: pendingInvites.length > 0 ? hp(2) : hp(10) }}
              />
            }
          />
          {pendingInvites.length > 0 && (
            <View style={styles.headerContainer}>
              <Text style={styles.headingText}>{Strings.INVITE_PENDING}</Text>
              <View style={styles.divider} />
            </View>
          )}
          <FlatList
            data={pendingInvites}
            keyExtractor={(item) => item?.id ?? ''}
            renderItem={({ item }) => (
              <TeamMemberItem
                name={item?.name ?? ''}
                profilePic={item?.profilePic ?? ''}
                mobile={item?.mobile ?? ''}
                routes={item?.customerGroups ?? []}
                inviteType={item?.inviteType ?? ''}
                userRole={item?.userRole ?? ''}
                key={item?.id ?? ''}
                id={item?.id ?? ''}
                userId={item?.userId ?? ''}
                inviteStatus={item?.inviteStatus ?? ''}
              />
            )}
            ListFooterComponent={<View style={{ height: hp(10) }} />}
          />
        </ScrollView>
      }
    />
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(20),
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.manatee.color,
    textAlign: 'center',
  },
  headingText: {
    ...fontConfig.default.semiBold,
    fontSize: 12,
    color: colors.manatee.color,
    letterSpacing: 1.2,
  },
  divider: {
    backgroundColor: colors.manatee.opacity10,
    height: 1,
    width: wp(60),
    alignSelf: 'flex-end',
    marginBottom: hp(1),
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: hp(1),
  },
});

export default TeamList;
