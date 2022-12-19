import { TeamMemberStackNavProps } from '../../../navigation';
import React from 'react';
import { colors, GradientView } from '@zonofi/shared';
import { TeamList } from '@zonofi/seller-team-member-stack';
import { FAB } from 'react-native-paper';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { StyleSheet } from 'react-native';

export const TeamScreen: React.FC<TeamMemberStackNavProps<'TeamScreen'>> = ({
  navigation,
}) => {
  const navigateToAddMembers = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.ADD_TEAM_MEMBER_SCREEN);
  };
  return (
    <GradientView style={{ paddingTop: 0 }}>
      <TeamList />
      <FAB
        icon={'plus'}
        style={styles.fabStyle}
        color={colors.white.color}
        onPress={navigateToAddMembers}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  fabStyle: {
    position: 'absolute',
    margin: 20,
    right: 0,
    bottom: 0,
    backgroundColor: colors.venetianRed.color,
  },
});
