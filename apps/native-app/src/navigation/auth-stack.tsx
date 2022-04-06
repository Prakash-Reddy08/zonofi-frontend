import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { ROUTES } from "@zonofi/helpers"
import React from "react"
import { OtpScreen,LoginScreen,SplashScreen, OneTimePasswordLockScreen } from "../screens"
import { MobileNumberChangeScreen } from "../screens/auth-stack/mobile-number-change-screen/mobile-number-change-screen"
import { AuthStackParamList } from "./stack-param-list"


const Stack = createNativeStackNavigator<AuthStackParamList>()
type AuthStackProps = {}

export const AuthStack:React.FC<AuthStackProps> = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen 
            name={'SplashScreen'}
            component={SplashScreen}
            options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'LoginScreen'}
            component={LoginScreen}
            options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'OtpScreen'}
            component={OtpScreen}
            options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'OneTimePasswordLockScreen'}
            component={OneTimePasswordLockScreen}
            options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'MobileNumberChangeScreen'}
            component={MobileNumberChangeScreen}
            options={{headerShown:false}}
            />
        </Stack.Navigator>
    )
}