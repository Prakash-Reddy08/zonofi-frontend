import { VendorStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const VendorDetailScreen:React.FC<VendorStackNavProps<'VendorDetailScreen'>> = ({navigation}) => {
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
         
     }}><Text>VendorDetailScreen</Text></TouchableOpacity> 
    </View>
    )
}