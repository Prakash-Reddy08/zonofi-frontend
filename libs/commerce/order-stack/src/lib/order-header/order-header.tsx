import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../../../Assets';
import { colors } from '@zonofi/shared';
import { color } from 'react-native-reanimated';

export const OrderHeader = (props: any) => {
  const {
    isSearchActive,
    setIsSearchActive,
    isFilterSelected,
    setIsFilterSelected,
    resetFiltersAndSearch = () => {},
    isLoading = false,
    totalRecords = 0,
    isOrderTriggered,
    filters,
    setFilters,
    searchText,
    setSearchText,
  } = props;

  const [text, setText] = useState(searchText);

  const renderTotalRecords = () => (
    <View style={styles.recordsContainer}>
      <Text style={styles.textRecord}>Total Records •</Text>
      <Text style={[styles.textRecord, { color: 'white' }]}>
        {' '}
        {totalRecords}{' '}
      </Text>
    </View>
  );

  const renderOrderTriggeredMessage = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          //   padding: 2 15,
          height: 32,
          backgroundColor: colors.darkGunmetal.secondColor,
          borderWidth: 1,
          borderColor: colors.darkGunmetal.secondColor,
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* <InfoOutlinedIcon
          fontSize={'small'}
          htmlColor="#d5bc51"
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingRight: '6px',
          }}
        /> */}
        <Text style={{ fontSize: 12, color: colors.darkGunmetal.tertiaryColor, textAlign: 'center' }}>
          Order generation is triggered, please wait for the order to be
          generated.
        </Text>
      </View>
    );
  };

  const onSearchCancel = () => {
    setSearchText('');
    resetFiltersAndSearch();
  };

  const renderSearchBar = () => {
    return (
      <View style={styles.searchBarView}>
        <View style={styles.inputView}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search order..."
            placeholderTextColor={colors.manatee.color}
            style={[
              {
                color: 'white',
                paddingVertical: 0,
                width: '21rem',
              },
            ]}
          />
          <Icon
            name="close"
            type="antdesign"
            size={20}
            color={colors.manatee.color}
            onPress={() => {
              setText('');
              setSearchText('');
            }}
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity onPress={() => setSearchText(text)}>
            <Text style={[styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            setIsSearchActive(false);
            setSearchText('');
            setSearchText('');
          }}
        >
          <img src={SVGS.CloseIcon} alt="" height="20px" />
        </TouchableOpacity>
      </View>
    );
  };

  const onFilterSelection = (item) => {
    setFilters(
      filters.map((x) => {
        return x.name === item.name ? { ...x, selected: !x.selected } : x;
      })
    );
  };

  const renderFilters = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {filters.map((item, index) => {
            return (
              <TouchableOpacity
                style={styles.item}
                key={index}
                onPress={() => onFilterSelection(item)}
              >
                <Text style={styles.regularText}>{item.name}</Text>
                <View
                  style={[
                    styles.circleStyle,
                    {
                      backgroundColor: item.selected
                        ? colors.munsellGreen.color
                        : colors.chineseBlack.color,
                      borderColor: item.selected
                        ? colors.munsellGreen.secondary
                        : colors.darkGunmetal.secondary,
                    },
                  ]}
                >
                  {item.selected && (
                    <Icon
                      name="checkmark"
                      type="ionicon"
                      color={colors.white.color}
                      size={18}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity
          style={{
            marginRight: 19,
            marginTop: 14,
          }}
          onPress={() => {
            setIsFilterSelected(false);
          }}
        >
          <img src={SVGS.CloseIcon} alt="" height={20} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ backgroundColor: colors.darkGunmetal.color }}>
      <View style={styles.mainContainer}>
        <View style={{ display: 'flex', flexDirection: 'row' }}>
          <Text style={styles.orderText}>Order View</Text>
          {!isLoading && renderTotalRecords()}
        </View>
        <View style={{ display: 'flex', marginTop: 12 }}>
          {isOrderTriggered && renderOrderTriggeredMessage()}
        </View>
        <View>
          {!isSearchActive && !isFilterSelected && (
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={{
                  marginRight: 19,
                  marginTop: 14,
                }}
                onPress={() => {
                  setIsSearchActive(true);
                }}
              >
                <img src={SVGS.SearchIcon} alt="" height={20} />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  marginRight: 19,
                  marginTop: 14,
                }}
                onPress={() => {
                  setIsFilterSelected(true);
                }}
              >
                <img src={SVGS.Filter} alt="" height={20} />
              </TouchableOpacity>
            </View>
          )}
          {isSearchActive && renderSearchBar()}
        </View>
      </View>
      {isFilterSelected && renderFilters()}
    </View>
  );
};

const styles = StyleSheet.create({
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    marginTop: 12,
  },
  orderText: { marginTop: 15, fontSize: 22, color: colors.zonoWhite.color, marginLeft: 13 },
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recordsContainer: {
    marginTop: 14,
    backgroundColor: colors.independence.primary,
    display: 'flex',
    flexDirection: 'row',
    marginLeft: 14,
    borderRadius: 4,
  },
  textRecord: {
    color: colors.metallicSilver.primaryShade,
    fontSize: 12,
    marginTop: 'auto',
    marginBottom: 'auto',
    borderRadius: 4,
    paddingLeft: 5,
    paddingRight: 10,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '5%',
    marginTop: '2%',
  },
  inputView: {
    width: '30vw',
    borderColor: colors.chalestonGreen.secondary, // #34353e
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: colors.metallicSilver.color,
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  searchBarTouchableCancel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarCancelText: {
    color: colors.metallicSilver.color,
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: colors.onyx.color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconView: {
    position: 'absolute',
    top: 10,
    right: 25,
    backgroundColor: colors.onyx.color,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  iconStyles: {
    color: colors.independence.secondary,
    fontSize: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  item: {
    backgroundColor: colors.eerieBlack.color,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 14,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  regularText: {
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  circleStyle: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderRadius: 11,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default OrderHeader;
