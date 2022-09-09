import React, { useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
//todo
import Popup from 'reactjs-popup';
//todo
import {
  MaterialIcons,
  AntDesign,
  Entypo,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { FilterIcon } from '../../Icons';
import { AnalyticsService } from '@zonofi/seller-helpers';

const RenderFilterOption = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const {
    filterData,
    setSelectedFilter,
    selectedFilter,
    onFilterSelection,
    setIsFilterOpen,
  } = props;
  console.log('filterData', filterData);
  return (
    <TouchableOpacity style={{ marginRight: 10 }}>
      <Popup
        trigger={
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: 4,
              backgroundColor: '#34353e',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <FilterIcon />
          </View>
        }
        onOpen={() => {
          setIsFilterOpen(true);
          AnalyticsService.logEvent({
            category: 'Ledger',
            action: 'ledger_filter_opened',
          });
        }}
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        <View style={styles.popOver}>
          <Text
            style={[
              fonts.regular,
              fontSize.p10,
              {
                color: '#9295a5',
                marginTop: 15,
                marginBottom: 10,
                letterSpacing: 1,
              },
            ]}
          >
            FILTERS
          </Text>
          <ScrollView
            style={{
              backgroundColor: '#34353e',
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
                      category: 'Ledger',
                      action: 'ledger_filter_selected',
                    });
                  }}
                >
                  <Text
                    style={[fonts.regular, { color: '#ffffff', fontSize: 14 }]}
                  >
                    {item.name}
                  </Text>

                  <View
                    style={[
                      styles.circleStyle,
                      {
                        backgroundColor: isSelected ? '#11d02f' : '#0f0f12',
                        borderColor: isSelected ? '#00c17f' : '#21222b',
                      },
                    ]}
                  >
                    {isSelected && (
                      <Ionicons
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
      </Popup>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  popOverView: {
    backgroundColor: '#34353e',
    // marginRight: 40,
    paddingLeft: 15,
    paddingVertical: 10,
    borderRadius: 4,
    width: 188,
  },
  popOverTitle: {
    color: '#9295a5',
    letterSpacing: 1,
    marginBottom: 5,
  },
  editIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    color: '#e85b49',
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 15,
  },
  item: {
    borderRadius: '20rem',
    paddingVertical: '6rem',
    paddingHorizontal: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  popOver: {
    backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    height: '150rem',
    width: '250rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
    fontSize: '14px',
  },
});

export default RenderFilterOption;
