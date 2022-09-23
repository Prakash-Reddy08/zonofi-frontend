import {
  HomeStackNavProps,
  ProfileStackNavProps,
} from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { logOut, updateBuyerWorkSpaceId } from '@zonofi/zono-money-store';
import { useDispatch } from 'react-redux';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';

export const ChangeBankAccountScreen: React.FC<
  ProfileStackNavProps<'ChangeBankAccountScreen'>
> = ({ navigation }) => {
  return (
    <LinearBackgroundWrapper>
      <TouchableOpacity onPress={() => {}}>
        <Text style={{ color: 'white' }}>ChangeBankAccountScreen</Text>
      </TouchableOpacity>
    </LinearBackgroundWrapper>
  );
};
