import { AuthStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ROUTES } from "@zonofi/helpers";
import { RootState, selectUserauthEntities, useLazyVerifyOtpQuery, useCreateUserMutation, userApi, zonoApi } from "@zonofi/state";
import { useDispatch, useSelector } from "react-redux";

interface OtpScreen {

}

export const OtpScreen:React.FC<AuthStackNavProps<'OtpScreen'>> = ({navigation}) => {
    const [verifyOtp, verfiyResultData, last] = useLazyVerifyOtpQuery();
    // @ts-ignore
    const [trigger,result] = useCreateUserMutation({ fixedCacheKey: "myCacheKey" })
    const dispatch = useDispatch()

//     console.log(verfiyResultData, 'VERIFYYOTP')
   const result1 = useSelector((state:RootState) => state[zonoApi.reducerPath])
    console.log(result1.mutations, 'LAAM')

    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
     <TouchableOpacity onPress={() => {
         navigation.navigate(ROUTES.HOMESTACK)
     }}><Text>OtpScreen</Text></TouchableOpacity> 
    </View>
    )
}