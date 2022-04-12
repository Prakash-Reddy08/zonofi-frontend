import {
    HomeStackNavProps,
    ProfileStackNavProps,
  } from '../../../navigation/stack-param-list';
  import React from 'react';
  import { Text, TouchableOpacity, View } from 'react-native';
  import { logOut, updateBuyerWorkSpaceId } from '@zonofi/store';
  import { useDispatch } from 'react-redux';
  import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { SafeAreaView } from 'react-native-safe-area-context';
  
  export const UserProfileScreen: React.FC<
    ProfileStackNavProps<'UserProfileScreen'>
  > = ({ navigation }) => {
    return (
      <LinearBackgroundWrapper>
        <TouchableOpacity onPress={() => {}}>
          <Text style={{ color: 'white' }}>UserProfileScreen</Text>
        </TouchableOpacity>
      </LinearBackgroundWrapper>
    );
  };
  