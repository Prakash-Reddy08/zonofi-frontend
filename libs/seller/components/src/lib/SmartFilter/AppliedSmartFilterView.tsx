import {
  ListInputItem,
  StringInputItem,
  ArithmeticOperatorInputItem,
  useAppSelector,
  dispatch,
  updateListInputItem,
  updateStringInputItems,
  getAppliedFilters,
  updateAppliedFilters,
  BooleanInputItem,
} from '@zonofi/seller-store';

import _ from 'lodash';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { colors } from './colors';

export const AppliedSmartFilterView: React.FC<any> = () => {
  const [hover, setHover] = useState('');
  const filterInputs = useAppSelector(getAppliedFilters);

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

  const getPopFilter = (listInputItem: ListInputItem) => {
    return (
      <>
        {Object.keys(listInputItem).map((key) => {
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
                              backgroundColor: colors.jade,
                            },
                          ]}
                        >
                          <Text style={styles.regularText}>
                            {_.size(
                              listInputItem[key].filter((x) => x.selected)
                            )}
                          </Text>
                        </View>
                        <Text style={styles.regularText}>{key}</Text>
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
                              color={hover === key ? colors.onyx : colors.white}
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
                        <View style={styles.filterContainer}>
                          <Text style={styles.regularText}>{item.value}</Text>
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
                                    ? colors.onyx
                                    : colors.white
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

  enum getValue {
    customerCode = 'customer code is',
  }

  const getTextFilter = (filter: StringInputItem) => {
    const onRemoveItem = (key) => {
      dispatch(
        updateStringInputItems({
          value: '',
          key: key,
        })
      );
      dispatch(updateAppliedFilters());
    }
    return (
      <>
        {Object.keys(filter).map(key => (
          <View style={styles.filterContainer}>
          <Text style={styles.regularText}>
            {getValue[key]}{' '}{filter[key]}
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
                  onRemoveItem(key);
                }}
                size={15}
                color={hover == key ? colors.onyx : colors.white}
              />
            </TouchableOpacity>
          </div>
        </View>
        ))}
      </>
    );
    
  };

  const canDisplayView = () => {
    let appliedListInputItems = [];
    let appliedStringInputItem = [];
    if (filterInputs.stringInputItem) {
      appliedStringInputItem = Object.keys(filterInputs.stringInputItem).map((y) => filterInputs.stringInputItem[y])
    }
    Object.keys(filterInputs).forEach((input) => {
      if (filterInputs.listInputItem && isListInputItem(filterInputs[input])) {
        appliedListInputItems = Object.keys(filterInputs.listInputItem).map((y) => filterInputs.listInputItem[y]);
      }
    });
    return appliedListInputItems?.length > 0 || appliedStringInputItem?.length > 0;
  };
  
  const FilterOptions = (
    filters:
      | ArithmeticOperatorInputItem
      | ListInputItem
      | StringInputItem
      | BooleanInputItem
  ) => {
    if (filters && isStringInputItem(filters)) {
      return (
        <>
        { Object.keys(filters).map((y) => {
            if (filters[y] !== '') {
              return getTextFilter(filters)
            }
            return null; 
          })
        }
        </>
      )
    }
    if (filters && isListInputItem(filters)) {
      return getPopFilter(filters);
    }
    return null;
  };

  return canDisplayView() ? (
    <View style={styles.container}>
      <Text style={styles.regularText}>Applied Filters</Text>
      {filterInputs &&
        Object.keys(filterInputs).map((filter) => {
          return FilterOptions(filterInputs[filter]);
        })}
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunmetal,
    paddingVertical: 10,
    paddingHorizontal: 30,
    paddingLeft: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white,
    lineHeight: 20,
  },
  filterContainer: {
    backgroundColor: colors.onyx,
    borderColor: colors.outerSpace,
    padding: 10,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 4,
    marginLeft: '1.3%',
    bordeRadius: 5,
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
): value is StringInputItem {
  const stringInputItem =   ['paymentId', 'customerCode', 'mobileNumber']
  const isUndefined =  Object.keys(value).some((y) => stringInputItem.includes(y) && !_.isUndefined(value[y]))  
  return !_.isEmpty(value) && (value as StringInputItem) !==  undefined && isUndefined;
}
