import { AuthStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ROUTES } from "@zonofi/helpers";

export const LoginScreen:React.FC<AuthStackNavProps<'LoginScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
         navigation.navigate(ROUTES.OTP_SCREEN)
     }}><Text>LoginScreen</Text></TouchableOpacity> 
    </View>
    )
}