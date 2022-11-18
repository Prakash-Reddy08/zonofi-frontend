import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { SafeAreaView, Text, TouchableOpacity } from 'react-native';
import { Treemap } from '@zonofi/seller-home-stack';
import { useDispatch } from 'react-redux';
import { logOut } from '@zonofi/seller-rtk-store';
import {ChannelsContainer} from  '@zonofi/seller-channels-stack'
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';


export const MyChannelScreen: React.FC<
  ChannelsStackNavProps<'MyChannelScreen'>
> = ({ navigation }) => {
  const COLORS = [
    '#46917C',
    '#A84F44',
    '#755F98',
    '#439EC9',
    '#5466B1',
    '#DEA944',
    '#BC709F',
    '#D08937',
    '#ED1576',
    '#018b8f',
  ];

  const VARIATION_COLORS = [
    '#418370',
    '#9A4A40',
    '#655283',
    '#3797C4',
    '#4557A3',
    '#CB9A3E',
    '#AA608E',
    '#BE7D33',
    '#C51162',
    '#006063',
  ];
  // const graphHeight = heightPercentageToDP(68);
  // const graphWidth = widthPercentageToDP(78);
  const dispatch = useDispatch();
  return (
    <GradientView>
      <ChannelsContainer/>
      </GradientView>
    // <SafeAreaView style={{ flex: 1 }}></SafeAreaView>
  );
};
