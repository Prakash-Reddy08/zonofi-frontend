import { AuthStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ROUTES } from "@zonofi/helpers";

interface SplashScreen {

}

export const SplashScreen:React.FC<AuthStackNavProps<'SplashScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
     <TouchableOpacity onPress={() => {
         navigation.navigate(ROUTES.LOGIN_SCREEN)
     }}><Text>Home Screen</Text></TouchableOpacity> 
    </View>
    )
}