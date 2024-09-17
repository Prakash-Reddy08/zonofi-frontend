import React, { useContext, useRef, useState, useEffect } from 'react';
import {
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import Popup from 'reactjs-popup';
import { CustomSvg } from '../custom-svg/custom-svg';
import { SHARED_SVGS } from '../assets';
import { ThemeContext } from '../contexts/ThemeContext';
import _ from 'lodash';
import { colors } from '../colors/colors';
import { Button } from '../button/button';
import NewSwitchTabs from '../new-switch-tabs/new-switch-tabs';
import { Avatar } from '../avatar/avatar';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';

export interface FilterOption {
  id: string;
  text: string;
  avatarName?: string;
  avatarUrl?: string;
  subText?: string;
}
interface SearchInput {
  isSearchIncludes: boolean;
  placeholderText?: string;
}
interface TabItems {
  tabName: string;
  tabIcon?: string;
}

interface TabItems {
  tabName: string;
  tabIcon?: string;
}

interface Tabs {
  tabItems: TabItems[];
  selectedTab: number;
  tabButtonStyle: any;
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
}

interface CustomFiltersProps {
  multiSelection: boolean;
  options: FilterOption[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedIds: string[];
  searchInput?: SearchInput;
  textWithImage?: boolean;
  tabs: Tabs;
}

export const CustomFilters: React.FC<CustomFiltersProps> = ({
  multiSelection,
  options,
  setSelectedIds,
  selectedIds,
  searchInput,
  textWithImage,
  tabs,
}) => {
  const [searchText, setSearchText] = useState('');
  const [highlight, setHighlight] = useState(false);
  const [open, setOpen] = useState(false);
  const [filteredData, setFilteredData] = useState<FilterOption[]>([]);

  const [ids, setIds] = useState<string[]>(['all']);

  const theme = useContext(ThemeContext).theme;
  const ref = useRef() as any;
  const scrollViewRef = useRef() as any;

  const baseColor = theme.table.linearGradient.primary;

  const inputRef = useRef<TextInput>(null);
  useEffect(() => {
    // Focus on the input field when the component mounts
    inputRef?.current?.focus();
  }, []);

  useEffect(() => {
    if (_.isEmpty(selectedIds)) {
      setIds([]);
      setSearchText('');
    }
  }, [selectedIds]);

  useEffect(() => {
    if (searchText?.length > 1) {
      const results = options?.filter((x) =>
        x?.text
          ?.toLowerCase()
          ?.replace(' ', '')
          ?.includes(searchText?.toLowerCase()?.replace(' ', ''))
      );
      setFilteredData(results);
    } else {
      setFilteredData(options);
    }
  }, [searchText, tabs]);

  const handleKeyDown = (e: any) => {
    if (e.code === 'Enter') {
      console.log(e, 'event');
      setSearchText(e?.target?.value);
    }
  };

  const all = {
    id: 'all',
    text: 'All',
  };

  const optionsData = [
    all,
    ...(filteredData?.length > 0 ? filteredData : options),
  ];

  const renderListItem = (option: FilterOption) => {
    const isOptionIncludes = ids?.some((x) => x === option.id);
    const updateFilter = () => {
      if (multiSelection && option.id !== 'all') {
        if (isOptionIncludes) {
          const newList = ids?.filter((y) => y !== option.id && y !== 'all');
          setIds(newList);
        } else {
          setIds([...ids, option.id]?.filter((z) => z !== 'all'));
        }
      } else {
        setIds([option.id]);
      }
    };
    return (
      <Hoverable>
        {({ hovered }) => (
          <View
            style={[
              styles.listItem,
              {
                backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                borderColor: hovered ? '#78c4ef' : 'transparent',
              },
            ]}
          >
            <TouchableOpacity onPress={updateFilter}>
              {isOptionIncludes ? (
                <Icon
                  type={!multiSelection ? 'fontisto' : 'material'}
                  name={!multiSelection ? 'radio-btn-active' : 'check-circle'}
                  color={theme.status.success}
                  size={!multiSelection ? 16.5 : 20}
                  style={{
                    paddingRight: !multiSelection ? 4 : 2.4,
                    marginLeft: !multiSelection ? 0 : -2,
                  }}
                />
              ) : (
                <Icon
                  type={!multiSelection ? 'fontisto' : 'entypo'}
                  name={!multiSelection ? 'radio-btn-passive' : 'circle'}
                  color={'#8590A2'}
                  size={!multiSelection ? 16.5 : 16.5}
                  style={{ paddingRight: 4 }}
                />
              )}
            </TouchableOpacity>
            {textWithImage && option.id !== 'all' ? (
              <TouchableOpacity style={styles.flexRow} onPress={updateFilter}>
                <View style={{ marginHorizontal: 4, marginRight: 10 }}>
                  <Avatar
                    title={option.avatarName?.toLocaleUpperCase() ?? ''}
                    cfa={true}
                    profileUrl={option.avatarUrl ?? ''}
                    size={20}
                  />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: hovered ? '#33A7E8' : theme.text.primary,
                      marginRight: 4,
                    }}
                  >
                    {option?.text ?? '-'}
                  </Text>
                  <Text
                    style={{
                      color: '#8590A2',
                      fontSize: 12,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {option?.subText ?? ''}
                  </Text>
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={updateFilter}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: hovered ? '#33A7E8' : theme.text.primary,
                    marginLeft: 8,
                  }}
                >
                  {option?.text ?? '-'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </Hoverable>
    );
  };

  return (
    <TouchableOpacity activeOpacity={1}>
      <Popup
        ref={ref}
        trigger={
          <View
            style={[
              styles.filterButton,
              highlight
                ? theme.filterButton.selected
                : baseColor
                ? { backgroundColor: baseColor, borderColor: baseColor }
                : theme.filterButton.unselected,
            ]}
          >
            <CustomSvg
              svg={SHARED_SVGS.FilterNew}
              height={30}
              width={30}
              colors={{
                fill: highlight ? theme.filter.highlight : theme.filter.text,
              }}
            />
          </View>
        }
        on={['click']}
        position={['bottom left', 'bottom right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.filter.header }}
        onOpen={() => {
          setOpen && setOpen(true);
          !_.isUndefined(setHighlight) && setHighlight(true);
        }}
        onClose={() => {
          setTimeout(() => {
            setOpen && setOpen(false);
          }, 140);
          !_.isUndefined(setHighlight) && setHighlight(false);
        }}
        open={open}
        contentStyle={{
          zIndex: 150000,
          boxShadow: '0px 2px 4px #00000014',
        }}
      >
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.enableEdit
                ? 'rgb(52, 53, 62)'
                : theme.primary,
              borderColor: theme.enableEdit ? 'transparent' : '#C9CCD680',
            },
          ]}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 3,
              marginHorizontal: 15,
            }}
          >
            <Text
              style={[
                styles.semiBoldText,
                {
                  fontSize: 14,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              FILTERS
            </Text>
            <TouchableOpacity
              disabled={ids?.length === 0}
              onPress={() => {
                setIds([]);
                // setSelectedIds([]);
                // ref?.current?.close();
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color:
                    ids?.length > 0
                      ? theme.filter.tick
                      : theme.addToCart.backGround,
                }}
              >
                Clear Filter
              </Text>
            </TouchableOpacity>
          </View>
          <NewSwitchTabs
            tabs={tabs?.tabItems}
            selectedTab={tabs?.selectedTab}
            setSelectedTab={tabs?.setSelectedTab}
            tabButtonStyle={tabs?.tabButtonStyle}
            tabButtonContainerStyles={{ paddingTop: 12 }}
          />
          <View style={styles.hrLine} />
          {searchInput?.isSearchIncludes && (
            <View style={[styles.searchContainer]}>
              <View style={[styles.inputBox]}>
                <Image
                  source={{ uri: SHARED_SVGS.searchIcon }}
                  style={{ width: 26, height: 26 }}
                />
                <TextInput
                  style={{
                    width: '90%',
                    color: theme.text.primary,
                    ...theme.fontConfig.semiBold,
                  }}
                  value={searchText}
                  onKeyPress={handleKeyDown}
                  onChangeText={setSearchText}
                  ref={inputRef}
                  placeholder={searchInput.placeholderText}
                  placeholderTextColor={'#BFC0C2'}
                />
              </View>
            </View>
          )}

          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={true}
            style={styles.lstItemContainer}
          >
            {optionsData?.map((option) => renderListItem(option))}
          </ScrollView>
          <View
            style={{
              marginHorizontal: 15,
              justifyContent: 'center',
            }}
          >
            <Button
              variant="gradient"
              gradientColors={
                ids?.length > 0
                  ? Object.values(theme.gradientButton)
                  : ['#999', '#999']
              }
              text={'Apply Filter'}
              disabled={ids?.length === 0}
              style={styles.button}
              textStyle={[
                styles.buttonText,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                },
              ]}
              onPress={() => {
                ids?.includes('all') ? setSelectedIds([]) : setSelectedIds(ids);
                setSearchText('');
                ref?.current?.close();
              }}
            />
          </View>
        </View>
      </Popup>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  filterButton: {
    borderRadius: 6,
    borderWidth: 1,
  },
  container: {
    borderRadius: 6,
    borderWidth: 1,
    minWidth: 336,
    borderStyle: 'solid',
    shadowColor: '#0000000A',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    paddingVertical: 15,
    height: 534,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  semiBoldText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  inputBox: {
    border: 'none',
    width: '100%',
    borderRadius: 4,
    borderWidth: 0.5,
    padding: 5,
    flexDirection: 'row',
  },
  dropDownStyle: {
    backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    color: colors.white.color,
  },
  listStyle: {
    maxHeight: 125,
    flexWrap: 'wrap',
  },
  button: {
    height: 35,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  searchContainer: {
    borderWidth: 1,
    borderColor: '#D5DAE3',
    flexDirection: 'row',
    borderRadius: 6,
    // width: '100%',
    maxHeight: 36,
    paddingHorizontal: 5,
    marginHorizontal: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 7,
  },
  listItem: {
    width: '100%',
    minHeight: 24,
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: 15,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 8,
  },
  lstItemContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: 248,
    overflow: 'hidden',
    paddingTop: 10,
  },
  hrLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#DFE0E0',
  },
});
