import React, { useContext, useRef, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  ScrollView,
  TextInput,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useNavigate } from 'react-router-dom';

import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import { textInputValidate } from '@zonofi/common';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

interface ListItem {
  id: string;
  name: string;
}
export interface ListItemsDropDown {
  listItems: ListItem[];
  selectedId: string;
  setSelectedId: (id: string) => void;
}

export interface SwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: string[];
  dropDownTabs: string[];
  listItemsData?: ListItemsDropDown;
  tabStyles?: Record<any, any>;
}

export const SwitchTabs: React.FC<SwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  dropDownTabs,
  listItemsData,
  tabStyles,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const popupRef = useRef() as any;
  const [searchText, setSearchText] = useState('');
  const [filteredListData, setFilteredListData] = useState(
    listItemsData?.listItems ?? []
  );
  const [select, setSelect] = useState(0);

  React.useEffect(() => {
    const filteredData = !_.isEmpty(searchText)
      ? (listItemsData?.listItems?.filter((data) =>
          data?.name
            ?.toLowerCase()
            .replace(' ', '')
            .includes(searchText?.toLocaleLowerCase().replace(' ', ''))
        ) ?? [])
      : (listItemsData?.listItems ?? []);
    setFilteredListData(filteredData);
  }, [searchText]);

  const data =
    filteredListData?.length > 0 ? filteredListData : listItemsData?.listItems;
  console.log(tabStyles);
  return (
    <>
      {tabs.map((tab, index) => {
        const isDropDown = dropDownTabs?.includes(tab);
        return isDropDown ? (
          <TouchableOpacity>
            <Popup
              trigger={
                <View
                  style={{
                    height: 35,
                    minWidth: 180,
                    marginRight: 10,
                    justifyContent: 'space-between',
                    borderTopLeftRadius: select === 42 ? 4 : 0,
                    borderBottomLeftRadius: select === 42 ? 4 : 0,
                    borderTopRightRadius: select === 42 ? 4 : 0,
                    borderBottomRightRadius: select === 42 ? 4 : 0,
                    borderWidth: 1,
                    borderColor:
                      select === 42 ? theme.selectedTab.color : '#DFE0E0',
                    alignItems: 'center',
                    paddingHorizontal: 8,
                    flexDirection: 'row',
                  }}
                  key={index}
                >
                  <View
                    style={{
                      borderColor: select
                        ? theme.selectedTab.color
                        : '#DFE0E040',
                    }}
                  >
                    <Text
                      style={{
                        color: select ? theme.selectedTab.color : '#808285',
                        ...theme.fontConfig.bold,
                      }}
                    >
                      {tab}
                    </Text>
                  </View>
                  <Icon
                    type="antdesign"
                    name={showDropdown ? 'caretup' : 'caretdown'}
                    size={15}
                    color={theme.dropDown.arrow}
                    style={{
                      color: '#9295a5',
                      alignSelf: 'center',
                    }}
                  />
                </View>
              }
              ref={popupRef}
              onOpen={() => {
                setSelect(42);
                setShowDropdown(true);
              }}
              onClose={() => {
                setSelect(0);
                setShowDropdown(false);
              }}
              on={['click']}
              arrowStyle={{
                color: theme.enableEdit ? '#808285' : 'transparent',
              }}
              position={['bottom left', 'bottom right', 'bottom center']}
              contentStyle={{ zIndex: 4250000 }}
            >
              {showDropdown && (
                <View
                  style={[
                    styles['dropDown'],
                    {
                      backgroundColor: theme.enableEdit
                        ? theme.linearGradient.primary
                        : theme.primary,
                      borderColor: theme.enableEdit
                        ? theme.input.border
                        : '#C9CCD680',
                    },
                  ]}
                >
                  <View style={styles['searchContainer']}>
                    <Icon
                      type={'feather'}
                      name={'search'}
                      size={20}
                      style={{ width: 20, marginRight: 2 }}
                      color={colors.gray.primary}
                    />
                    <TextInput
                      value={searchText}
                      style={[
                        styles['selectedStyle'],
                        fontConfig.default.segoeRegular,
                        { color: theme.text.primary },
                      ]}
                      onChangeText={(text) => {
                        if (textInputValidate(text).success) {
                          setSearchText(text);
                        }
                      }}
                      placeholder="Search"
                      placeholderTextColor={'#BFC0C2'}
                      editable={true}
                    />
                  </View>

                  <ScrollView
                    showsHorizontalScrollIndicator={true}
                    keyboardShouldPersistTaps="always"
                    nestedScrollEnabled={true}
                    style={{ width: '100%' }}
                  >
                    {data?.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={index}
                          style={[
                            styles['dropDownListStyle'],
                            {
                              backgroundColor:
                                item?.id === listItemsData?.selectedId
                                  ? theme.enableEdit
                                    ? theme.input.label
                                    : '#4481B41A'
                                  : 'transparent',
                            },
                          ]}
                          onPress={() => {
                            listItemsData?.setSelectedId(item?.id);
                          }}
                        >
                          <Text
                            style={[
                              styles['textStyle'],
                              {
                                fontFamily: theme.fontConfig.regular.fontFamily,
                                color:
                                  item?.id === listItemsData?.selectedId
                                    ? theme.enableEdit
                                      ? '#fff'
                                      : '#4481B4'
                                    : theme.enableEdit
                                      ? theme.input.label
                                      : '#1D1D22',
                              },
                            ]}
                          >
                            {item?.name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>
              )}
            </Popup>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => {
              setSelectedTab(index);
            }}
            style={{
              height: 35,
              minWidth: 128,
              justifyContent: 'center',
              borderTopLeftRadius: index === 0 ? 4 : 0,
              borderBottomLeftRadius: index === 0 ? 4 : 0,
              borderTopRightRadius: index === tabs?.length - 1 ? 4 : 0,
              borderBottomRightRadius: index === tabs?.length - 1 ? 4 : 0,
              borderWidth: 1,
              borderColor:
                selectedTab === index ? theme.selectedTab.color : '#DFE0E0',
              alignItems: 'center',
              paddingHorizontal: 8,
              flexDirection: 'row',
              ...tabStyles,
            }}
            key={index}
          >
            <View
              style={{
                borderColor:
                  selectedTab === index ? theme.selectedTab.color : '#DFE0E040',
              }}
            >
              <Text
                style={{
                  color:
                    selectedTab === index ? theme.selectedTab.color : '#808285',
                  ...theme.fontConfig.bold,
                }}
              >
                {tab}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </>
  );
};

export default SwitchTabs;

const styles = EStyleSheet.create({
  dropDown: {
    borderWidth: 1,
    maxHeight: 200,
    borderRadius: '6rem',
    paddingTop: '4rem',
    elevation: 3, // Android elevation
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    minWidth: 180,
    maxWidth: 180,
    shadowOpacity: 0.6,
    shadowRadius: 6,
    width: '100%',
    marginTop: -6,
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '4rem',
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
  },
  textStyle: {
    fontSize: `14rem`,
  },
  selectedStyle: {
    fontSize: `15rem`,
    fontFamily: 'Avenir-Medium',
    width: '100%',
    borderWidth: 0,
    paddingLeft: '2rem',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
  },
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
});
