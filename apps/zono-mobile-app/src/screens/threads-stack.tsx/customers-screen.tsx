import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  ACTUAL_WIDTH,
  Avatar,
  HeaderWithSub,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { Pressable, RefreshControl, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';

interface Props {}
interface ThreadData {
  name: string;
  message: string;
  time: string;
  messageCount?: number;
}
const data = [
  {
    name: 'Apple Pharmaceuticals',
    message: 'Please feel free to reach me any…',
    time: '12:52 PM',
    messageCount: 88,
  },
  {
    name: 'Bhavani Medicals',
    message: 'Thank you!',
    time: '12:52 PM',
    messageCount: 88,
  },
  {
    name: 'Daxia Healthcare Pvt Ltd',
    message: 'Send an image',
    time: '12:52 PM',
    messageCount: 88,
  },
  {
    name: 'Dev Life-sciences Pvt Ltd',
    message: 'Can you send me product list of …',
    time: '12:52 PM',
  },
  {
    name: 'Ganraj Medico',
    message:
      'Get up to 8% off + extra on buying it from afafd  afafaffafafafaasfafafafafafd',
    time: '12:52 PM',
  },
  {
    name: 'Human Medical Stores',
    message: 'What is my recent invoice amou…',
    time: '12:52 PM',
  },

  {
    name: 'Bhavani Medicals',
    message: 'Thank you!',
    time: '12:52 PM',
    messageCount: 88,
  },
  {
    name: 'Daxia Healthcare Pvt Ltd',
    message: 'Send an image',
    time: '12:52 PM',
    messageCount: 88,
  },
  {
    name: 'Dev Life-sciences Pvt Ltd',
    message: 'Can you send me product list of …',
    time: '12:52 PM',
  },
  {
    name: 'Ganraj Medico',
    message:
      'Get up to 8% off + extra on buying it from afafd  afafaffafafafaasfafafafafafd',
    time: '12:52 PM',
  },
  {
    name: 'Human Medical Stores 1',
    message: 'What is my recent invoice amou…',
    time: '12:52 PM',
  },
];

export const CustomersScreen: React.FC<Props> = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const updateRefresh = (val: boolean) => {
    setRefreshing(val);
  };

  return (
    <FlashList
      data={data}
      estimatedItemSize={180}
      contentContainerStyle={{
        paddingBottom: 10,
        backgroundColor: colors['lightTheme'].white,
        paddingTop: 16,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <CustomerThread key={index} data={item} />
      )}
      keyExtractor={(_, index) => `${index}`}
      ItemSeparatorComponent={() => (
        <Divider style={[globalStyles.divider, globalStyles.mV16]} />
      )}
      initialScrollIndex={data.length - 1}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => updateRefresh(false)}
        />
      }
    />
  );
};

interface CustomerThreadProps {
  data: ThreadData;
}

const CustomerThread: React.FC<CustomerThreadProps> = ({ data }) => {
  const navigation = useNavigation();
  const onPress = () => {
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    });
  };
  return (
    <Pressable
      style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mR16]}
      onPress={onPress}
    >
      <View
        style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.gap4]}
      >
        <Avatar title={data.name} />
        <View>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {data.name}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              globalStyles.ttHovesRegular16,
              globalStyles.lineHeight24,

              {
                color: colors['lightTheme'].darkGrey,
                overflow: 'hidden',
                maxWidth: ACTUAL_WIDTH * 0.68,
              },
            ]}
          >
            {data.message}
          </Text>
        </View>
        <View></View>
      </View>
      <View>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.lineHeight24,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {data.time}
        </Text>
        {data.messageCount && (
          <Text
            style={[
              globalStyles.alignSelfFlexEnd,
              globalStyles.ttHovesDemiBold12,
              globalStyles.p2,
              globalStyles.borderRd100,
              {
                color: colors['lightTheme'].white,
                backgroundColor: colors['lightTheme'].cherryRed,
              },
            ]}
          >
            {data.messageCount}
          </Text>
        )}
      </View>
    </Pressable>
  );
};
