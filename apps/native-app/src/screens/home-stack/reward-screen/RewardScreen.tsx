import { HomeStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { logOut } from "@zonofi/store";
import { useDispatch } from "react-redux";

export const RewardScreen:React.FC<HomeStackNavProps<'RewardScreen'>> = ({navigation}) => {
    const dispatch = useDispatch()
    return (
        <View style={{ flex: 1, height: 100,  alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity onPress={() => {
         dispatch(logOut());
     }}><Text>RewardScreen</Text></TouchableOpacity> 
    </View>
    )
}