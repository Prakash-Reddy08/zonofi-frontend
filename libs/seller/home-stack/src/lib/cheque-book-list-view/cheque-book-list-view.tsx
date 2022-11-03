import { fontConfig, colors } from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';

import { Record } from '@zonofi/seller-rtk-store';
import { ChequeBookListItem } from '../chequebook-list-item/chequebook-list-item';

export interface ChequeBookListViewProps {
  isLoading?: boolean;
  onPagination: () => void;
  flatListRef: any;
  chequeItems: any;
}
export const ChequeBookListView: React.FC<ChequeBookListViewProps> = ({
  isLoading,
  onPagination,
  flatListRef,
  chequeItems,
}) => {
  const [list, setList] = useState<Record[]>([]);
  const renderFooterItem = () => {
    if (isLoading) {
      return (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#1ebf7e" />
        </View>
      );
    } else {
      return <View style={{ height: 50 }} />;
    }
  };

  const renderItem = ({ item }) => <ChequeBookListItem {...item} />;
  const LoadMoreRandomData = () => {
    return onPagination();
  };
  const renderHeader = () => (
    <View style={styles.listHeader}>
      <Text style={[styles.headerCell, styles.regular]}> Cheque no. </Text>
      <Text style={[styles.headerCell, styles.regular]}> Scroll date </Text>
      <Text style={[styles.headerCell, styles.regular]}> Amount </Text>
      <Text style={[styles.headerCell, styles.regular]}> Status </Text>
    </View>
  );
  return (
    <View
      style={{
        justifyContent: 'center',
        flex: 1,
        backgroundColor: '#1a1b23',
      }}
    >
      <FlatList
        ref={flatListRef}
        ListFooterComponent={renderFooterItem}
        data={chequeItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onEndReachedThreshold={0.6}
        initialNumToRender={10}
        onEndReached={() => {
          onPagination();
        }}
        maxToRenderPerBatch={1}
        keyboardShouldPersistTaps="always"
        numColumns={1}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listHeader: {
    flexDirection: 'row',
    backgroundColor: colors.richBlack.color,
    paddingHorizontal: 26,
    height: 44,
  },
  headerCell: {
    color: '#9295a5',
    flex: 1,
    lineHeight: 44,
    fontSize: 12,
  },
  loader: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 100,
    marginTop: 10,
  },
  regular: {
    ...fontConfig.default.regular,
  },
});
