import { HomeStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { logOut, updateBuyerWorkSpaceId } from "@zonofi/store";
import { useDispatch } from "react-redux";
import { LinearBackgroundWrapper } from "@zonofi/design-system";

export const RewardScreen:React.FC<HomeStackNavProps<'RewardScreen'>> = ({navigation}) => {
    const dispatch = useDispatch()
    return (
        <LinearBackgroundWrapper>
      <TouchableOpacity onPress={() => {
         dispatch(logOut());
         dispatch(updateBuyerWorkSpaceId(''))
     }}><Text style={{color: 'white'}}>RewardScreen</Text></TouchableOpacity> 
    </LinearBackgroundWrapper>
    )
}