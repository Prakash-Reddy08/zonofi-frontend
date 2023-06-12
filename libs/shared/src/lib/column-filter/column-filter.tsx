import React, { useContext, useState } from 'react';

import { ThemeContext } from '../contexts/ThemeContext';
import { View, StyleSheet, Text } from 'react-native';

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import Popup from 'reactjs-popup';
import { DropDownOptions } from '../types';
import { Checkbox, List, Searchbar } from 'react-native-paper';
import { white } from 'react-native-paper/lib/typescript/styles/colors';
import { color } from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ColumnFilterProps {
  columns: any;
  setColumns?: any;
}

export const ColumnFilter: React.FC<ColumnFilterProps> = ({
  columns,
  setColumns,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  console.log(columns, theme, 'color theme');


  const hanldeSearchInput = (val) => {



  } 

  const handleCheckBoxStatus = (itemId) => {
    const old = columns;
    old.find(
      (val) => val.id === itemId && ((val.isVisible = !val.isVisible), true)
    );

    setColumns([...old]);
  };

  return (
    <Popup
      position={'bottom right'}
      trigger={
        <View
          style={[
            styles.columnFilterButton,
            { backgroundColor: theme.filter.header },
          ]}
        >
          <View style={{ paddingRight: 6 }}>
            <Icon
            size={30}
            type='material-community' name={'view-column-outline'} />
          </View>
        </View>
      }
    >
      <View
        style={[styles.container, { backgroundColor: theme?.columnFilter?.background }]}
      >
        <List.Item
          title={
            <Text style={[  
              //  { ...theme.fontConfig.semiBold}, 
               { color: theme.text.primary }]}>
              CUSTOM COLUMNS
            </Text>
          }
        />

        <Searchbar
          placeholder="Search"
          onChangeText={(val) => {hanldeSearchInput(val)}}
          value={searchInput}
          style={[
            styles.filterSearch,
            { backgroundColor: theme.dropDown.background },
          ]}
          clearIcon={() => {return null}}
          iconColor={theme.text.primary}
          inputStyle={[
            styles.filterSearchInputStyle,
            { color: theme.text.primary },
          ]}
        />

        {columns.map((item) => {
          const itemId = item.id;
          const itemName = item?.Header()?.props?.children?.props?.children;
          console.log(item);
          return (
            <List.Item
              title={
                <Text style={[{ color: theme.text.primary }]}>{itemName} </Text>
              }
              left={(props) => (
                <Checkbox
                  status={item.isVisible ? 'checked' : 'unchecked'}
                  onPress={() => {
                    handleCheckBoxStatus(itemId);
                  }}
                />
              )}
            />
          );
        })}
      </View>
    </Popup>
  );
};

const styles = StyleSheet.create({
  columnFilterButton: {
    borderRadius: 6,
    paddingVertical: 40,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 42,
    width: 99,
    alignItems: 'center',
  },
  container: {
    borderRadius: 6,
    // paddingHorizontal: 10,
    paddingVertical: 15,
    width: 250,
  },
  filterSearch: {
    width: '100%',
    borderRadius: 0,

    
  },
  filterSearchInputStyle: {},
  // filterHeaderText: { 
  //   fontWeight: '800',
  //   fontFamily: 'Fira Sans',
  // }
});

export default ColumnFilter;
