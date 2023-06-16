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
import { colors } from '../colors/colors';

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
  const [ filteredItems, setFilteredItems ] = useState(columns);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  console.log(columns, setColumns, '453 column filter');

  const hanldeSearchInput = (val) => {

     const filtered = columns.filter((item) =>
      item.name.toLowerCase().includes(val.toLowerCase())
    );
    setFilteredItems(filtered);
    setSearchInput(val)
  };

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
          <View>
            <Icon
              size={22}
              type="material-community"
              name={'view-column-outline'}
              color={theme.filter.text}
            />
          </View>
        </View>
      }
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme?.communication?.sideListBackground,
            borderColor: theme.columnFilter.border,
            width: '15vw',
            maxHeight: '50vh',
          },
        ]}
      >
        <List.Item
          title={
            <Text
              style={[
                //  { ...theme.fontConfig.semiBold},
                {
                  color: colors.manatee.color,
                  fontFamily: 'Segoe UI',
                  fontSize: 15,
                },
              ]}
            >
              CUSTOM COLUMNS
            </Text>
          }
        />

        <Searchbar
          placeholder="Search"
          onChangeText={(val) => {
            hanldeSearchInput(val);
          }}
          value={searchInput}
          style={[
            styles.filterSearch,
            {
              backgroundColor: theme.dropDown.background,
              borderColor: theme.columnFilter.border,
            },
          ]}
          clearIcon={() => {
            return null;
          }}
          iconColor={colors.manatee.color}
          inputStyle={[
            styles.filterSearchInputStyle,
            { color: theme.text.primary },
          ]}
        />
        {filteredItems &&
          filteredItems.map((item) => {
            const itemId = item.id;
            // const itemName = item?.Header()?.props?.children?.props?.children;
            console.log(item);
            if (!item.isDefault ) {
              return (
                <List.Item
                  title={
                    <Text style={[{ color: theme.text.primary, display: 'flex', alignItems: 'center' }]}>
                      {item.name}{' '}
                    </Text>
                  }
                  left={(props) => (
                    <Checkbox
                      color={theme.secondary}
                      disabled={item.isDefault}
                      
                      uncheckedColor={theme.columnFilter.checkBoxUnchecked}
                      status={item.isVisible ? 'checked' : 'unchecked'}
                      onPress={() => {
                        handleCheckBoxStatus(itemId);
                      }}
                    />
                  )}
                />
              );
            }
            return undefined;
          })}
      </View>
    </Popup>
  );
};

const styles = StyleSheet.create({
  columnFilterButton: {
    // borderRadius: 6,
    // paddingVertical: 40,
    // paddingHorizontal: 20,
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // height: 42,
    // width: 99,
    // alignItems: 'center',
  },
  container: {
    borderRadius: 6,
    // paddingHorizontal: 10,
    paddingVertical: 15,
    width: 250,
    borderWidth: 1,
    overflowY: 'scroll',
  },
  listItems: {
    height: '100%',
    // overflow: 'scroll',
  },
  filterSearch: {
    width: '100%',
    borderRadius: 0,
    boxShadow: 'none',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderStyle: 'solid',
  },
  filterSearchInputStyle: {},
  // filterHeaderText: {
  //   fontWeight: '800',
  //   fontFamily: 'Fira Sans',
  // }
});

export default ColumnFilter;
