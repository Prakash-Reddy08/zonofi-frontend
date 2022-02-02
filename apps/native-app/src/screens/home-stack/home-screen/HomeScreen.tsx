import { HomeStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { sliceCacheKeys, useCreateUserMutation } from "@zonofi/store";

export const HomeScreen:React.FC<HomeStackNavProps<'HomeScreen'>> = ({navigation}) => {
    const [trigger, result] = useCreateUserMutation({
        fixedCacheKey: sliceCacheKeys.USER_AUTH,
      });
    
      console.log(result, 'VERIFYYOTP');
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
               trigger({mobileNumber: '',otp: ''})

     }}><Text>HomeScreen</Text></TouchableOpacity> 
    </View>
    )
}