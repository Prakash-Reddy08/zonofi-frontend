import { Button, ButtonVariants, colors } from '@zonofi/design-system';
import { RoutesListItem, Strings } from '@zonofi/helpers';
import React, { useState } from 'react';

import { View, Text, FlatList } from 'react-native';
import ItemRouteList from '../item-route-list/item-route-list';

/* eslint-disable-next-line */
export interface RouteListProps {
  routesList: RoutesListItem[];
}

export const RouteList: React.FC<RouteListProps> = ({ routesList }) => {
  const [selectedId, setSelectedId] = useState('');

  return (
    <FlatList
      data={routesList}
      keyExtractor={(item, index) => `key-${item?.id}`}
      renderItem={({ item }) => (
        <ItemRouteList
          key={item.id}
          onPress={() => {
            setSelectedId(item.id);
          }}
          id={item.id}
          address={item.address}
          selectedId={selectedId}
        />
      )}
    />
  );
};

export default RouteList;
