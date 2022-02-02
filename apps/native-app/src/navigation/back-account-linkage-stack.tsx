import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { ROUTES } from "@zonofi/helpers"
import React from "react"
import { AddBankDetailsScreen, CashbackSuccessScreen, SplashScreen } from "../screens"
import { OtpScreen,LoginScreen } from "../screens"
import { BankAccountLinkageStackParamList } from "./stack-param-list"


const Stack = createNativeStackNavigator<BankAccountLinkageStackParamList>()
type BankAccountLinkageStackProps = {}

export const BankAccountLinkageStack:React.FC<BankAccountLinkageStackProps> = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen 
            name={'AddBankDetailsScreen'}
            component={AddBankDetailsScreen}
            // options={{headerShown:false}}
            />
            <Stack.Screen 
            name={'CashbackSuccessScreen'}
            component={CashbackSuccessScreen}
            // options={{headerShown:false}}
            />
            
        </Stack.Navigator>
    )
}