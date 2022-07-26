import React from 'react'
import { BottomNavigationStackNavProps } from '../../../navigation'
import { TouchableOpacity, View, Text } from 'react-native'
import { useDispatch } from 'react-redux'
import { fieldCollectionLogOut } from '@zonofi/store'

export const SettingsScreen:React.FC<BottomNavigationStackNavProps<'SettingsScreen'>> = () => {
  const dispatch = useDispatch();
  return (
    <View>
       <TouchableOpacity onPress={() => {
         dispatch(fieldCollectionLogOut());
       }}>
          <Text>{'logOut'}</Text>
          
        </TouchableOpacity>
    </View>
  )
}
