import { AuthStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ROUTES } from "@zonofi/helpers";
import { selectUserauthEntities, useLazyVerifyOtpQuery } from "@zonofi/state";
import { useSelector } from "react-redux";

interface OtpScreen {

}

export const OtpScreen:React.FC<AuthStackNavProps<'OtpScreen'>> = ({navigation}) => {
    const [verifyOtp, verfiyResultData, last] = useLazyVerifyOtpQuery();

    console.log(verfiyResultData, 'VERIFYYOTP')

    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
     <TouchableOpacity onPress={() => {
         navigation.navigate(ROUTES.HOMESTACK)
     }}><Text>OtpScreen</Text></TouchableOpacity> 
    </View>
    )
}