import { RoutesListItem } from '@zonofi/helpers';
import React, { useState } from 'react';

import { FlatList } from 'react-native';
import ItemRouteList from '../item-route-list/item-route-list';

/* eslint-disable-next-line */
export interface RouteListProps {
  routesList: RoutesListItem[];
  onPress: () => void;
}

export const RouteList: React.FC<RouteListProps> = ({
  routesList,
  onPress,
}) => {
  const [selectedId, setSelectedId] = useState('');

  return (
    <FlatList
      data={routesList}
      keyExtractor={(item) => `key-${item?.id}`}
      renderItem={({ item }) => (
        <ItemRouteList
          key={item.id}
          onPress={() => {
            setSelectedId(item.id);
            onPress();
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
