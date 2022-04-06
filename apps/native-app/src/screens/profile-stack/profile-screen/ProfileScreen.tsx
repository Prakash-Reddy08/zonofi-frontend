import { ProfileStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { logOut, updateBuyerWorkSpaceId } from "@zonofi/store";
import { useDispatch } from "react-redux";
import { LinearBackgroundWrapper } from "@zonofi/design-system";

export const ProfileScreen:React.FC<ProfileStackNavProps<'ProfileScreen'>> = ({navigation}) => {
    return (
        <LinearBackgroundWrapper>
      <TouchableOpacity onPress={() => {
         
     }}><Text style={{color: 'white'}}>ProfileScreen</Text></TouchableOpacity> 
    </LinearBackgroundWrapper>
    )
}