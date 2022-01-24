import { AuthStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, View } from "react-native";

interface OtpScreen {

}

export const OtpScreen:React.FC<AuthStackNavProps<'OtpScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <Text>OtpScreen</Text>
    </View>
    )
}