import { VendorStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const VendorPaymentScreen:React.FC<VendorStackNavProps<'VendorPaymentScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
         
     }}><Text>VendorPaymentScreen</Text></TouchableOpacity> 
    </View>
    )
}