import { HomeSideBarStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet } from 'react-native';
import { GradientView } from '@zonofi/seller-design-system';
import { NotificationList } from '@zonofi/seller-home-stack';

export const FeedsScreen: React.FC<HomeSideBarStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  const navigate = (stack: string, screen: string, params: any) => {
    //@ts-ignore
    navigation.navigate(stack, {
      screen: screen,
      params: params,
    });
  };

  return (
    <GradientView>
      <NotificationList navigate={navigate} />
    </GradientView>
  );
};

const styles = StyleSheet.create({});
