import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ThreadsContainer } from '@zonofi/seller-threads-stack';
import { LinearGradientCard } from '@zonofi/shared';

export const ThreadsScreen: React.FC<
  ChannelsStackNavProps<'ThreadsScreen'>
> = ({ navigation }) => {
  return (
    <View>
      {/* <Text>Threads Screen</Text> */}
      {/* <LinearGradientCard>
        <ThreadsContainer
          setForwardModal={undefined}
          setOpenDetails={function (state: boolean): void {
            throw new Error('Function not implemented.');
          }}
          channelID={''}
          navigateToChannelDetailsScreen={function (): void {
            throw new Error('Function not implemented.');
          }}
        />
      </LinearGradientCard> */}
    </View>
  );
};
