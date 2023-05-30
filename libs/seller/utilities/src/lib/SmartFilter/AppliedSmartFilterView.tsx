import {
  ArithmeticOperatorInputItem,
  BooleanInputItem,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  ListInputItem,
  StringInputItem,
  updateAppliedFilters,
  updateListInputItem,
  updateStringInputItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import _, { filter } from 'lodash';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { colors } from './colors';

export const AppliedSmartFilterView: React.FC<any> = () => {
  const [hover, setHover] = useState('');
  const filterInputs = useAppSelector(getAppliedFilters);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const handleItemsCancellation = (key: string, value: string) => {
    dispatch(
      updateStringInputItems({
        value: '',
        key: key,
      })
    );
    dispatch(updateAppliedFilters());
  }
  const handleItemCancellation = (key: string, id?: string) => {
    const newValue = filterInputs.listInputItem[key]?.map((item) => {
      return {
        ...item,
        selected: !_.isUndefined(id)
          ? item.id === id
            ? false
            : item.selected
          : false,
      };
    });
    dispatch(
      updateListInputItem({
        value: newValue,
        key: key,
      })
    );
    dispatch(updateAppliedFilters());
  };
  const RenderStringFilter = (key, value) => {
    return (
      <>
        <Popup
          trigger={
            key && (
              <View style={styles.filterContainer}>
                <View
                  style={[
                    styles.circle,
                    {
                      backgroundColor: theme.filter.tick,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.regularText,
                      { color: colors.white },
                    ]}
                  >
                    {1}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.regularText,
                    { color: colors.gunmetal },
                  ]}
                >
                  {key}
                </Text>
                <div
                  onMouseEnter={() => setHover(key)}
                  onMouseLeave={() => setHover('')}
                >
                  <TouchableOpacity
                    style={[
                      styles.circle,
                      {
                        backgroundColor: colors.manatee,
                      },
                    ]}
                  >
                    <Icon
                      type="entypo"
                      name="cross"
                      onPress={() => {
                        handleItemsCancellation(key, value);
                      }}
                      size={15}
                      color={hover === key ? colors.pictonBlue : colors.white}
                    />
                  </TouchableOpacity>
                </div>
              </View>
            )
          }
          on={'click'}
          position={'bottom center'}
        >
          {
            !_.isEmpty(value) && (
              <View
                style={[
                  styles.filterContainer,
                  { backgroundColor: theme.header.primary },
                ]}
              >
                <Text
                  style={[
                    styles.regularText,
                    { color:colors.gunmetal},
                  ]}
                >
                  {value}
                </Text>
                <div
                  onMouseEnter={() => setHover(value)}
                  onMouseLeave={() => setHover('')}
                >
                  <TouchableOpacity
                    style={[
                      styles.circle,
                      {
                        backgroundColor: colors.manatee,
                      },
                    ]}
                  >
                    <Icon
                      type="entypo"
                      name="cross"
                      onPress={() => {
                        handleItemsCancellation(key, value);
                      }}
                      size={15}
                      color={
                        hover === value
                          ? colors.white
                          : colors.mayaBlue
                      }
                    />
                  </TouchableOpacity>
                </div>
              </View>
            )
          }
        </Popup>
      </>
    );
  }

  const getPopFilter = (listInputItem: ListInputItem) => {
    return (
      <>
        {Object.keys(listInputItem).map((key) => {
          if (!Array.isArray(listInputItem[key]) && listInputItem[key].length > 0) {
            return RenderStringFilter(key, listInputItem[key])
          }
          try {
            return (
              listInputItem[key]?.filter((x) => x?.selected)?.length > 0 && (
                <Popup
                  trigger={
                    listInputItem[key] && (
                      <View style={styles.filterContainer}>
                        <View
                          style={[
                            styles.circle,
                            {
                              backgroundColor: theme.filter.tick,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.regularText,
                              { color: colors.white },
                            ]}
                          >
                            {_.size(
                              listInputItem[key].filter((x) => x.selected)
                            )}
                          </Text>
                        </View>
                        <Text
                          style={[
                            styles.regularText,
                            { color: colors.gunmetal },
                          ]}
                        >
                          {key}
                        </Text>
                        <div
                          onMouseEnter={() => setHover(key)}
                          onMouseLeave={() => setHover('')}
                        >
                          <TouchableOpacity
                            style={[
                              styles.circle,
                              {
                                backgroundColor: colors.manatee,
                              },
                            ]}
                          >
                            <Icon
                              type="entypo"
                              name="cross"
                              onPress={() => {
                                handleItemCancellation(key);
                              }}
                              size={15}
                              color={hover === key ? colors.pictonBlue : colors.white}
                            />
                          </TouchableOpacity>
                        </div>
                      </View>
                    )
                  }
                  on={'click'}
                  position={'bottom center'}
                >
                  {!_.isEmpty(listInputItem[key]) &&
                    listInputItem[key]
                      .filter((x) => x.selected)
                      .map((item) => (
                        <View
                          style={[
                            styles.filterContainer,
                            { backgroundColor: theme.header.primary },
                          ]}
                        >
                          <Text
                            style={[
                              styles.regularText,
                              { color: theme.text.primary },
                            ]}
                          >
                            {item.value}
                          </Text>
                          <div
                            onMouseEnter={() => setHover(item.value)}
                            onMouseLeave={() => setHover('')}
                          >
                            <TouchableOpacity
                              style={[
                                styles.circle,
                                {
                                  backgroundColor: colors.manatee,
                                },
                              ]}
                            >
                              <Icon
                                type="entypo"
                                name="cross"
                                onPress={() => {
                                  handleItemCancellation(key, item.id);
                                }}
                                size={15}
                                color={
                                  hover === item.value
                                    ? colors.white
                                    : colors.mayaBlue
                                }
                              />
                            </TouchableOpacity>
                          </div>
                        </View>
                      ))}
                </Popup>
              )
            );
          } catch (ex) {
            return null;
          }
        })}
      </>
    );
  };

  const getSelectedListItemFilters = () => {
    const selectedValues = Object.keys(filterInputs.listInputItem)
      ?.map((y) => {
        return filterInputs.listInputItem[y].filter((z) => z.selected);
      })
      ?.filter((x) => x?.length > 0);
    return selectedValues;
  };

  const getSelectedStringInputFilters = () => {
    const selectedValues = Object.keys(filterInputs.stringInputItem)
      ?.map((y) => {
        return filterInputs.stringInputItem[y].length > 0
      })
      ?.filter((x) => x !== false);
    return selectedValues
  }

  const canDisplayView = () => {
    let appliedListInputItems = [];
    let appliedStringInputItems = [];
    Object.keys(filterInputs).forEach((input) => {
      if (filterInputs.listInputItem && isListInputItem(filterInputs[input])) {
        appliedListInputItems = getSelectedListItemFilters();
      }
      if (filterInputs.listInputItem && isStringInputItem(filterInputs[input])) {
        appliedStringInputItems = getSelectedStringInputFilters();
      }
    });
    return appliedListInputItems?.length > 0 || appliedStringInputItems.length > 0;
  };
  const FilterOptions = (
    filterInputs:
      | ArithmeticOperatorInputItem
      | ListInputItem
      | StringInputItem
      | BooleanInputItem
  ) => {
    if (filterInputs && isListInputItem(filterInputs)) {
      return getPopFilter(filterInputs);
    }
    return null;
  };
  return canDisplayView() ? (
    <View style={[styles.container, { backgroundColor: theme?.primary }]}>
      <Text style={[styles.regularText, { color:colors.gunmetal, fontFamily: theme.fontConfig.bold.fontFamily, }]}>
        Applied Filters
      </Text>
      {filterInputs &&
        Object.keys(filterInputs).map((filter) => {
          return FilterOptions(filterInputs[filter]);
        })}
      <TouchableOpacity
        onPress={() => dispatch(clearAppliedFilter())}
        style={{ position: 'absolute', right: 20 }}
      >
        <Text
          style={{
            color: theme.filter.tick,
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          Clear All Filters
        </Text>
      </TouchableOpacity>
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    paddingLeft: 25,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    borderRadius: 4,
  },
  regularText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    lineHeight: 20,
  },
  filterContainer: {
    borderColor: '#DFE0E0',
    padding: 10,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 4,
    marginLeft: '1.3%',
  },
  circle: {
    marginHorizontal: 5,
    height: 20,
    width: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export function isListInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
): value is ListInputItem {
  return (
    !_.isEmpty(value) &&
    (value as ListInputItem) !== undefined &&
    !Object.keys(value).includes('searchTerm')
  );
}
export function isBooleanInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
): value is ListInputItem {
  return !_.isEmpty(value) && (value as BooleanInputItem) !== undefined;
}

export function isArithmeticOperatorInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
): value is ListInputItem {
  return (
    !_.isEmpty(value) && (value as ArithmeticOperatorInputItem) !== undefined
  );
}

export function isStringInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
): value is ListInputItem {
  return !_.isEmpty(value) && (value as StringInputItem) !== undefined;
}
