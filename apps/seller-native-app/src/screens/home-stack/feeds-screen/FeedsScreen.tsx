import { HomeSideBarStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet } from 'react-native';
import { GradientView } from '@zonofi/seller-design-system';
import { NotificationList } from '@zonofi/seller-home-stack';

export const FeedsScreen: React.FC<HomeSideBarStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {

  return (
    <GradientView>
      <NotificationList />
    </GradientView>
  );
};

const styles = StyleSheet.create({});
