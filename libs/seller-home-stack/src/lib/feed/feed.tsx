/* eslint-disable-next-line */
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { colors } from '@zonofi/seller-app-design-system';
import _ from 'lodash';
import { FeedItem } from '@zonofi/seller-home-stack';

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
      event: 'Payment',
    },
    {
      dateTime: '25th August • 10:30am',
      id: '#425-42652',
      amount: '₹7,231',
      receivedFrom: 'Laxmi Balaji Traders',
      collectedBy: 'Laxmi',
      event: 'Payment',
    },
  ];

  return (
    <View style={styles.container}>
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
    // backgroundColor: colors.gunMetal.color,
    margin: '1%',
    padding: '1%',
    paddingBottom: '3%',
    paddingTop: '3%',
  },
  headingText: {
    color: colors.white.color,
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  // divider: {
  //   borderColor: Colors.onyx,
  //   borderWidth: 1,
  //   marginVertical: '1%',
  //   marginTop: '1%',
  // },
});
