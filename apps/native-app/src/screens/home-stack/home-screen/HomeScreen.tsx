import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Gifts } from '@zonofi/zono-money-reward-stack';

export const HomeScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <Gifts homeScreen={true} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  scrollContainer: {
    alignItems: 'center',
    height: hp('100%'),
  },
});
