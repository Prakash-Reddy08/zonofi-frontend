import { Z_SVGS } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { max } from 'lodash';
import React, { useContext, useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';

interface Data {
  heading: string;
  icon: string;
  value: number;
}

export const ConsolidatedDataStrip: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [width, setWidth] = useState(0);

  const consolidatedData: Data[] = [
    { heading: 'New Orders', icon: Z_SVGS.PoOrders, value: 24 },
    { heading: 'Need Action In Orders', icon: Z_SVGS.ActionNeeded, value: 14 },
    { heading: 'Billed Orders', icon: Z_SVGS.BilledOrders, value: 10 },
    { heading: 'Shipped Orders', icon: Z_SVGS.ShippedOrders, value: 32 },
    { heading: 'Delivered Orders', icon: Z_SVGS.DeliveredOrders, value: 12 },
    // { heading: 'New Returns', icon: Z_SVGS.NewReturns, value: 4 },
    // {
    //   heading: 'Waiting for Credit Note',
    //   icon: Z_SVGS.ReturnsCreditNote,
    //   value: 7,
    // },
  ];

  const Card = ({ item }) => {
    const { heading, icon, value } = item;
    const itemWidth = max([(width - 48) / 7, 150]);
    return (
      <View
        style={{
          backgroundColor: theme.primary,
          borderRadius: 4,
          width: itemWidth,
          height: 100,
          padding: 16,
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text
            style={[
              theme.fontConfig.semiBold,
              { fontSize: 12, color: '#808285', width: '70%' },
            ]}
            numberOfLines={2}
          >
            {heading}
          </Text>
          <Image
            source={{ uri: icon, height: 16, width: 30 }}
            resizeMode="center"
          />
        </View>
        <Text
          style={[
            theme.fontConfig.bold,
            { fontSize: 20, color: theme.text.primary, paddingTop: 8 },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };

  return (
    <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <Text
        style={[
          theme.fontConfig.bold,
          { color: theme.text.primary, fontSize: 16, marginVertical: 16 },
        ]}
      >
        Consolidated Orders
      </Text>
      <FlatList
        horizontal={true}
        data={consolidatedData}
        renderItem={({ item }) => <Card item={item} />}
        ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
      />
    </View>
  );
};
