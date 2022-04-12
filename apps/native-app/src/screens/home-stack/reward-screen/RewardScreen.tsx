import React from 'react';
import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { Rewards } from '@zonofi/reward-stack';

export const RewardScreen: React.FC<HomeStackNavProps<'RewardScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <Rewards />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});
