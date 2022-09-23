import React, { useRef, useState, useEffect } from 'react';
import { FlatList, Text, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

import Item from './Item';

const ListView = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
    isLoading,
    onScroll,
    chequeItems,
    onPagination,
    HEADER_MAX_HEIGHT,
    isSearchOpen,
    selectedFilter,
    flatListRef,
  } = props;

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

  const renderItem = ({ item }) => <Item {...item} />;
  const LoadMoreRandomData = () => {
    return onPagination();
  };
  const renderHeader = () => (
    <View style={styles.listHeader}>
      <Text style={[styles.headerCell, fonts.regular]}> Cheque no. </Text>
      <Text style={[styles.headerCell, fonts.regular]}> Scroll date </Text>
      <Text style={[styles.headerCell, fonts.regular]}> Amount </Text>
      <Text style={[styles.headerCell, fonts.regular]}> Status </Text>
    </View>
  );

  return (
    <View
      style={{
        justifyContent: 'center',
        flex: 1,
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

const styles = EStyleSheet.create({
  listHeader: {
    flexDirection: 'row',
    backgroundColor: '#020203',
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
});

export default ListView;
