import React from 'react';
import { SectionList, Text, View, ActivityIndicator } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import TransactionDetailsItem from './TransactionDetailsItem';

const LedgerDetailsListView = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
    ledgerItems,
    onPagination,
    onOpenExpandView,
    isLoading,
    onScroll,
    isSearchOpen,
    HEADER_MAX_HEIGHT,
    selectedFilter,
    headerScrollHeight,
  } = props;

  const renderFooterItem = () => {
    if (isLoading) {
      return (
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: colors.white,
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            marginBottom: 100,
            marginTop: 10,
          }}
        >
          <ActivityIndicator size="large" color="#1ebf7e" />
        </View>
      );
    } else {
      return <View style={{ height: 50 }} />;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {ledgerItems?.length ? (
        <SectionList
          ListFooterComponent={renderFooterItem}
          sections={ledgerItems}
          onScroll={onScroll}
          // stickySectionHeadersEnabled={true}
          // alwaysBounceVertical={true}
          style={{ marginTop: 6 }}
          keyExtractor={(item, index) => item + index}
          renderItem={({ item }) => (
            <TransactionDetailsItem
              item={item}
              onOpenExpandView={onOpenExpandView}
            />
          )}
          scrollEventThrottle={16}
          stickyHeaderIndices={[0]}
          renderSectionHeader={({ section: { title } }) => (
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: colors.white,
                  paddingVertical: 4,
                  paddingLeft: 20,
                  // marginTop: !headerScrollHeight ? -250 : 0,
                },
              ]}
            >
              {title}
            </Text>
          )}
          keyboardShouldPersistTaps="always"
          keyboardDismissMode="on-drag"
          contentContainerStyle={{
            marginTop: !isSearchOpen ? HEADER_MAX_HEIGHT : 70,
            paddingBottom: HEADER_MAX_HEIGHT,
            //backgroundColor: "red",
          }}
          onEndReachedThreshold={0.6}
          onEndReached={() => {
            onPagination();
          }}
        />
      ) : (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            marginTop: selectedFilter?.size ? 0 : 200,
          }}
        >
          <Text style={[fonts.regular, { color: colors.white }]}>
            {selectedFilter?.size
              ? 'There are no transactions as per the selected filters.'
              : 'There are no transactions in the given dates.'}
          </Text>
        </View>
      )}
    </View>
  );
};

export default LedgerDetailsListView;
