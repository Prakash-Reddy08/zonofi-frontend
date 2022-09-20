/* eslint-disable-next-line */
import React from 'react';
import { FlatList, StyleSheet, View, Text } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-app-design-system';
import _ from 'lodash';
import { FeedItem } from '@zonofi/seller-home-stack';
import { Strings } from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
export interface FeedProps {
  // getEvents: any;
  // workSpaceId: string;
  // lastRefreshedDateTime?: number;
  // events: any;
  // entityTypes?: EntityType[];
  // selectedPrincipal?: string;
}

export const Feed: React.FC<FeedProps> = (
  {
    // getEvents,
    // workSpaceId,
    // lastRefreshedDateTime,
    // events,
    // entityTypes,
    // selectedPrincipal,
  }
) => {
  // const [data, setData] = useState([]);
  // const [pageNo, setPageNo] = useState(1);
  // const [stopFetching, setStopFetching] = useState(false);
  const data = [
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Mahesh',
      event: 'payment',
      isRead: false,
    },
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Laxmi',
      event: 'payment',
      isRead: false,
    },
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Laxmi',
      event: 'payment',
      isRead: false,
    },
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Mahesh',
      event: 'invoice',
      isRead: true,
    },
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Mahesh',
      event: 'invoice',
      isRead: true,
    },
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Mahesh',
      event: 'order',
      isRead: true,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{Strings.ALL_NOTIFICATIONS}</Text>
      <FlatList
        data={data}
        renderItem={({ item }) => <FeedItem data={item} />}
        extraData={data}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    height: '100%',
    width: '100%',
    margin: '1%',
    padding: '1%',
    paddingBottom: '3%',
    paddingTop: '3%',
  },
  text: {
    color: colors.white.color,
    fontSize: 12,
    textAlign: 'left',
    paddingLeft: wp(2),
    fontFamily: fontConfig.default.medium.fontFamily,
  },
});
