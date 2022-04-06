import { ProfileStackNavProps } from "../../../navigation/stack-param-list";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { logOut, updateBuyerWorkSpaceId } from "@zonofi/store";
import { useDispatch } from "react-redux";
import { LinearBackgroundWrapper } from "@zonofi/design-system";

export const ZcoinLedgerScreen:React.FC<ProfileStackNavProps<'ZcoinLedgerScreen'>> = ({navigation}) => {
    return (
        <LinearBackgroundWrapper>
      <TouchableOpacity onPress={() => {
         
     }}><Text style={{color: 'white'}}>ZcoinLedgerScreen</Text></TouchableOpacity> 
    </LinearBackgroundWrapper>
    )
}