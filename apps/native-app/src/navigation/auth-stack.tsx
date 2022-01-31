import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { ROUTES } from "@zonofi/helpers"
import React from "react"
import { LoginScreenContainer, SplashScreen } from "../screens"
import { OtpScreen,LoginScreen } from "../screens"
import { AuthStackParamList } from "./stack-param-list"


const Stack = createNativeStackNavigator<AuthStackParamList>()
type AuthStackProps = {}

export const AuthStack:React.FC<AuthStackProps> = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen 
            name={'SplashScreen'}
            component={SplashScreen}
            // options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'LoginScreen'}
            component={LoginScreenContainer}
            // options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'OtpScreen'}
            component={OtpScreen}
            // options={{headerShown:false}}
            />
        </Stack.Navigator>
    )
}