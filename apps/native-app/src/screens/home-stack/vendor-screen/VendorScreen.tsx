import { HomeStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const VendorScreen:React.FC<HomeStackNavProps<'VendorScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
         
     }}><Text>VendorScreen</Text></TouchableOpacity> 
    </View>
    )
}