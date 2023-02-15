import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { useDispatch } from 'react-redux';
import { ChannelsContainer } from '@zonofi/seller-channels-stack'
import { GradientView } from '@zonofi/seller-design-system';


export const MyChannelScreen: React.FC<
  ChannelsStackNavProps<'MyChannelScreen'>
> = ({ navigation }) => {

  // const graphHeight = heightPercentageToDP(68);
  // const graphWidth = widthPercentageToDP(78);
  const dispatch = useDispatch();
  return (
    <GradientView>
      <ChannelsContainer />
    </GradientView>
    // <SafeAreaView style={{ flex: 1 }}></SafeAreaView>
  );
};
