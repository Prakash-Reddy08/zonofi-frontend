import { BankAccountLinkageStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ROUTES } from "@zonofi/helpers";

export const AddBankDetailsScreen:React.FC<BankAccountLinkageStackNavProps<'AddBankDetailsScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
     }}><Text>AddBankDetailsScreen</Text></TouchableOpacity> 
    </View>
    )
}