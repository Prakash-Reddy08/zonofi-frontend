import React from 'react';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { useWindowDimensions, ScrollView, StyleSheet } from 'react-native';
import { Rewards } from '@zonofi/reward-stack';

export const DummyScreen: React.FC = () => {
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
