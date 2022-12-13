import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, EmptyCheckWrapper, fontConfig, Strings } from '@zonofi/shared';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface TeamListProps {}

export const TeamList: React.FC<TeamListProps> = () => {
  return (
    <EmptyCheckWrapper
      check={true}
      emptyView={
        <View style={styles.emptyContainer}>
          <Text style={styles.regularText}>{Strings.ADD_NEW_TEAM_MEMBERS}</Text>
        </View>
      }
      Component={
        <Text style={{ color: colors.white.color }}>Data present</Text>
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
});

export default TeamList;
