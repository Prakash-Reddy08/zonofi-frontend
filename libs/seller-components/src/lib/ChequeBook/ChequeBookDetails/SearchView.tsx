import React from 'react';
import {
  Text,
  View,
  StatusBar,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { EvilIcons, Ionicons } from '@expo/vector-icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import Header from './header';
import { AnalyticsService } from '@zonofi/seller-helpers';

const SearchView = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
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
  } = props;

  return (
    <View style={{ backgroundColor: '#020203' }}>
      {!selectedFilter.size && <StatusBar backgroundColor="#020203" />}
      {selectedFilter.size ? (
        <Header
          searchOpen={searchOpen}
          linkedWorkSpaceData={linkedWorkSpaceData}
          goBack={goBack}
          showExpandView={showExpandView}
          isSearchView={false}
          onCloseExpandView={onCloseExpandView}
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
                fontSize.p1,
                fonts.regular,
                { color: colors.white, width: '92%', paddingVertical: 0 },
              ]}
            />
            <TouchableOpacity onPress={onSearchCheque}>
              <Icon type="evilicon" name="search" size={30} color="#9295a5" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={onCloseSearch}>
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: '#a1a3b4', letterSpacing: 1.2 },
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
        {filterData?.map((item, index) => {
          let isSelected = selectedFilter.get(item.type);
          return (
            <TouchableOpacity
              style={styles.item}
              key={index}
              onPress={() => {
                onFilterSelection(item);
                AnalyticsService.logEvent({
                  category: 'Chequebook',
                  action: 'cheque_filter_selected',
                });
              }}
            >
              <Text style={[fonts.regular, fontSize.p0, { color: '#a1a3b4' }]}>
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
                    type="ionicon"
                    name="checkmark"
                    color={colors.white}
                    style={styles.iconStyle}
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

const styles = EStyleSheet.create({
  inputView: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#34353e',
    height: '48rem',
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '15rem',
  },
  item: {
    backgroundColor: '#1a1b23',
    // height: '34rem',
    borderRadius: '20rem',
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
    borderRadius: '11rem',
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    fontSize: '20rem',
    marginLeft: '-2rem',
  },
});

export default SearchView;
