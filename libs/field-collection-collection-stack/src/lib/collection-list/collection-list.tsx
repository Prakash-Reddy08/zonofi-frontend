import { CollectionListItem } from '@zonofi/helpers';
import React from 'react';
import { FlatList } from 'react-native';
import { ItemCollectionList } from '../item-collection-list/item-collection-list';

export interface CollectionListProps {
  list: CollectionListItem[];
}

export const CollectionList: React.FC<CollectionListProps> = ({ list }) => {
  return (
    <FlatList
      data={list}
      keyExtractor={(item) => `key-${item.amount}`}
      renderItem={({ item }) => (
        <ItemCollectionList
          amount={item.amount}
          dueDate={item.dueDate}
          lastPaidDate={item.lastPaidDate}
          name={item.name}
        />
      )}
    />
  );
};
