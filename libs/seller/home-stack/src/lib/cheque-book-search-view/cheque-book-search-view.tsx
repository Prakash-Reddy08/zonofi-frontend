import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Appbar } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import ChequeBookHeader from '../cheque-book-header/cheque-book-header';

/* eslint-disable-next-line */
export interface ChequeBookSearchViewProps {
  searchText: any;
  onChangeText: any;
  onCloseSearch: any;
  filterData: any;
  onFilterSelection: any;
  selectedFilter: any;
  showExpandView: any;
  linkedWorkSpaceData: any;
  searchOpen: any;
  goBack: any;
  onCloseExpandView: any;
  triggerSearch: any;
  onSearchCheque: any;
}

export const ChequeBookSearchView: React.FC<ChequeBookSearchViewProps> = ({
  searchText,
  onChangeText,
  onCloseSearch,
  filterData,
  onFilterSelection,
  selectedFilter,
  showExpandView,
  linkedWorkSpaceData,
  searchOpen,
  goBack,
  onCloseExpandView,
  triggerSearch,
  onSearchCheque,
}) => {
  return (
    <View style={{ backgroundColor: '#020203' }}>
      {!selectedFilter.size && <StatusBar backgroundColor="#020203" />}
      {selectedFilter.size ? (
        <ChequeBookHeader
          searchOpen={searchOpen}
          linkedWorkSpaceData={linkedWorkSpaceData}
          goBack={goBack}
          showExpandView={showExpandView}
          isSearchView={false}
          onCloseExpandView={onCloseExpandView}
          onDownload={undefined}
          isDownloadInProgress={undefined}
        />
      ) : (
        <View
          style={{
            marginHorizontal: 10,
            marginTop: 15,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <View style={styles.inputView}>
            <TextInput
              value={searchText}
              onChangeText={onChangeText}
              placeholder="Search cheques..."
              placeholderTextColor="#9295a5"
              autoFocus
              returnKeyType="search"
              onSubmitEditing={onSearchCheque}
              style={[
                {
                  color: colors.white.color,
                  width: '92%',
                  paddingVertical: 0,
                  ...fontConfig.default.regular,
                  fontSize: 14,
                },
              ]}
            />
            <TouchableOpacity onPress={onSearchCheque}>
              <Icon name="search" size={30} color="#9295a5" type={'evilicon'} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={onCloseSearch}>
            <Text
              style={[
                {
                  color: '#a1a3b4',
                  letterSpacing: 1.2,
                  ...fontConfig.default.semiBold,
                  fontSize: 12,
                },
              ]}
            >
              CANCEL
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        horizontal
        keyboardShouldPersistTaps="always"
        contentContainerStyle={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {filterData?.map((item, index: React.Key | null | undefined) => {
          let isSelected = selectedFilter.get(item.type);
          return (
            <TouchableOpacity
              style={styles.item}
              key={index}
              onPress={() => {
                onFilterSelection(item);
                // AnalyticsService.logEvent({
                //   category: 'Chequebook',
                //   action: 'cheque_filter_selected',
                // });
              }}
            >
              <Text
                style={[
                  {
                    color: '#a1a3b4',
                    ...fontConfig.default.regular,
                    fontSize: 12,
                  },
                ]}
              >
                {item.name}
              </Text>

              <View
                style={[
                  styles.circleStyle,
                  {
                    backgroundColor: isSelected ? '#00c17f' : '#0f0f12',
                    borderColor: isSelected ? '#00c17f' : '#21222b',
                  },
                ]}
              >
                {isSelected && (
                  <Icon
                    name="checkmark"
                    color={colors.white.color}
                    style={styles.iconStyle}
                    type={'ionicon'}
                  />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  inputView: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#34353e',
    height: '48rem',
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '15rem',
  },
  item: {
    backgroundColor: '#1a1b23',
    // height: '34rem',
    borderRadius: 20,
    paddingVertical: '6rem',
    paddingHorizontal: '10rem',
    marginTop: 15,
    marginLeft: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleStyle: {
    width: '22rem',
    height: '22rem',
    borderWidth: 1,
    borderRadius: 11,
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    fontSize: 20,
    marginLeft: '-2rem',
  },
});

export default ChequeBookSearchView;
