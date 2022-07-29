import React from 'react'
import { BottomNavigationStackNavProps } from '../../../navigation'
import { TouchableOpacity, View, Text } from 'react-native'
import { useDispatch } from 'react-redux'
import { fieldCollectionLogOut, selectCustomerGroup } from '@zonofi/store'

export const SettingsScreen:React.FC<BottomNavigationStackNavProps<'SettingsScreen'>> = () => {
  const dispatch = useDispatch();
  return (
    <View>
       <TouchableOpacity onPress={() => {
         dispatch(
          selectCustomerGroup({
            customerGroupId: '',
            customerGroupName: '',
          })
        );
         dispatch(fieldCollectionLogOut());
       }}>
          <Text>{'logOut'}</Text>
          
        </TouchableOpacity>
    </View>
  )
}
