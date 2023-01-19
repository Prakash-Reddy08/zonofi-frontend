import {
  ListInputItem,
  StringInputItem,
  FilterInputs,
  ArithmeticOperatorInputItem,
  useAppSelector,
  getFilters,
  dispatch,
  updateListInputItem,
} from '@zonofi/seller-store';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { colors } from './colors';
import { InputItem, Operator } from './InvoiceFilter';

interface AppliedFiltersViewProps {
  selectedFilters: FilterInputs;
  setAppliedFilters: (keyValues: FilterInputs) => void;
  includePayments?: boolean;
  isReceivePayments?: boolean;
}
export const AppliedFiltersViewCopy: React.FC<any> = ({
  selectedFilters,
  setAppliedFilters,
  includePayments,
  isReceivePayments,
}) => {
  const [filters, setFilters] = useState<FilterInputs>(null);
  const [hover, setHover] = useState('');
  const filterInputs = useAppSelector(getFilters);

  // useEffect(() => {
  //   if (!_.isEmpty(selectedFilters)) {
  //     setFilters(selectedFilters);
  //   }
  // }, [selectedFilters]);

  // const handleItemsCancellation = (key: string) => {

  // };
  const handleItemCancellation = (key: string, id: string) => {
    const newValue = filterInputs.listInputItem[key].map(
      (item) => {
        return {
          ...item,
          selected:
            item.id === id ? false : item.selected,
        };
      }
    );
    dispatch(
      updateListInputItem({
        value: newValue,
        key: key,
      })
    );
  };



  const getPopFilter = (listInputItem: ListInputItem) => {
    return (
      <>
        {Object.keys(listInputItem).map((key) => {
          return (
            listInputItem[key].some((x) => x.selected) && (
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
                          {_.size(listInputItem[key].filter((x) => x.selected))}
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
                              //handleItemsCancellation(filter.key);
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
        })}
      </>
    );
  };

  function isListInputItem(
    value: ArithmeticOperatorInputItem | ListInputItem | StringInputItem
  ): value is ListInputItem {
    return (
      !_.isEmpty(value) &&
      (value as ListInputItem) !== undefined &&
      Object.keys(value).length === 1
    );
  }

  const FilterOptions = (
    filterInputs: ArithmeticOperatorInputItem | ListInputItem | StringInputItem
  ) => {
    if (filterInputs && isListInputItem(filterInputs)) {
      return getPopFilter(filterInputs);
    }
    return null;

  };
  return (
    <View style={styles.container}>
      <Text style={styles.regularText}>Applied Filters</Text>
      {filterInputs &&
        Object.keys(filterInputs).map((filter) => {
          const ff = FilterOptions(filterInputs[filter]);
          return ff;
        })}
    </View>
  );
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
