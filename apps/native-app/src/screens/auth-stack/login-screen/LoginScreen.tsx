import { AuthStackNavProps } from "../../../navigation/stack-param-list";
import React, { useCallback, useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ROUTES } from "@zonofi/helpers";
import { RootState, useLazySendOtpQuery, useLazyVerifyOtpQuery, userAuthOperations, UserAuthResponse } from "@zonofi/state";
import { AnyAction, ThunkDispatch } from "@reduxjs/toolkit";
import { connect } from "react-redux";

export const LoginScreen:React.FC<LoginScreenProps> = ({navigation,onVeriftOtp,userData}) => {

    const [trigger,resultOtp,lastPromisInfo] = useLazySendOtpQuery()
    const [verifyOtp,verfiyResult,last] = useLazyVerifyOtpQuery()
    const [otpp, setotpp] = useState('');
    console.log(resultOtp)    

    useEffect(() => {
     if(resultOtp.data){
        setotpp(resultOtp.data.otp)

     }
      
    }, [resultOtp]);
    
    useEffect(() => {
      if(verfiyResult.isSuccess){
          onVeriftOtp(verfiyResult.data)
      }
      console.log(verfiyResult)
    }, [verfiyResult]);

useEffect(() => {
    console.log(userData,'userr',otpp)
}, [userData]);

    

    console.log(userData,'userr',otpp)
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity onPress={() => {
             trigger({mobileNumber:'0918888888888'})
            }}>
               <Text>sendotp</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
             verifyOtp({mobileNumber:'0918888888888',otp:otpp.toString()})
             setTimeout(() => {
                onVeriftOtp(verfiyResult.data)
             }, 200);
             console.log(userData)
            }}>
               <Text>verifyOtp</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
             
             console.log(userData)
            }}>
               <Text>getujser</Text>
            </TouchableOpacity>
      <TouchableOpacity onPress={() => {
         navigation.navigate(ROUTES.OTP_SCREEN)
     }}><Text>LoginScreen</Text></TouchableOpacity> 
    </View>
    )
}

const mapStateToProps = (state:RootState) => {
    return {
        userData: userAuthOperations.userSelectors.getUserData(state).firstName
    }
    
}

const mapDispatchToProps = (dispatch: ThunkDispatch<RootState, void, AnyAction>) => {
    return {
        onVeriftOtp: (userData: UserAuthResponse) => {
            dispatch(userAuthOperations.onAuthSuccess(userData))
        }
    }
    
}


type mapStateToPropsType = ReturnType<typeof mapStateToProps>;
type mapDispatchToPropsType = ReturnType<typeof mapDispatchToProps>;

type LoginScreenProps = AuthStackNavProps<'LoginScreen'> & mapDispatchToPropsType &  mapStateToPropsType

export const LoginScreenContainer = connect(mapStateToProps,mapDispatchToProps)(LoginScreen)