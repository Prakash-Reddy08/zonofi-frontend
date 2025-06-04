import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  updateAppliedFilters,
  updateListInputItem,
  updateCalendarInputItem,
  updateStringInputItems,
  useAppSelector,
  ArithmeticOperatorInputItem,
  BooleanInputItem,
  ListInputItem,
  StringInputItem,
  CalendarInputItem,
  InputItem,
  ListInputItemOptions,
  clearAppliedFiltersByScreen,
  SiftScreenEnum,
  TreeInputItem,
  updateTreeInputItem,
  ListInputItemOptionsWithSearch,
  updateListInputItemWithSearch,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import './applied-smart-filter-view.scss';
import { transparent } from 'react-native-paper/lib/typescript/styles/colors';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import { minWidth, padding, width } from '@mui/system';

interface DropDown {
  id: string;
  isOpen: boolean;
}

interface AppliedSmartFilterViewProps {
  isSift?: boolean;
  extraJSXElements?: {
    left?: React.JSX.Element[];
    right?: React.JSX.Element[];
  };
}

export const AppliedSmartFilterView: React.FC<AppliedSmartFilterViewProps> = ({
  isSift,
  extraJSXElements,
}) => {
  const filterInputs = useAppSelector(getAppliedFilters);
  console.log('filterInputs', filterInputs);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [dropDown, setDropdown] = useState<DropDown>({ id: '', isOpen: false });
  const getSelectedListItemFilters = () => {
    let hasSelectedValues = false;
    loopOuter: for (const key in filterInputs.listInputItem) {
      const filter =
        filterInputs.listInputItem[key as ListInputItemOptions] || [];
      for (const item of filter) {
        if (item.selected) {
          hasSelectedValues = true;
          break loopOuter;
        }
      }
    }
    return hasSelectedValues;
  };
  const getSelectedListItemWithSearchFilters = () => {
    let hasSelectedValues = false;
    loopOuter: for (const key in filterInputs.listInputItemWithSearch) {
      const filter =
        filterInputs.listInputItemWithSearch[
          key as ListInputItemOptionsWithSearch
        ] || [];
      for (const item of filter) {
        if (item.selected) {
          hasSelectedValues = true;
          break loopOuter;
        }
      }
    }
    return hasSelectedValues;
  };

  const handleItemsCancellation = (key: string, value: string) => {
    if (value === 'Applied Date') {
      dispatch(
        updateCalendarInputItem({
          value: '',
          key: key,
        })
      );
    } else {
      dispatch(
        updateStringInputItems({
          value: '',
          key: key,
        })
      );
    }
    dispatch(updateAppliedFilters());
  };

  const handleItemCancellation = (key: string, id?: string | number) => {
    console.log('key in handleItemCancellation : ', key);
    const inputItem = filterInputs.listInputItem
      ? (filterInputs.listInputItem[key as ListInputItemOptions] as InputItem[])
      : [];

    const newValue = inputItem?.map((item) => {
      return {
        ...item,
        selected: !_.isUndefined(id)
          ? item.id === id
            ? false
            : item.selected
          : false,
      };
    });

    if (inputItem) {
      dispatch(
        updateListInputItem({
          value: newValue,
          key: key,
        })
      );
    }
    const treeInputITem =
      filterInputs?.treeInputItem?.[key as keyof TreeInputItem] || [];
    if (treeInputITem) {
      const treeNewValue = treeInputITem?.map((item) => {
        const updateTreeDataSelection = (treeData) => {
          return treeData.map((treeItem) => {
            const updatedTreeItem = {
              ...treeItem,
              ...(treeItem?.selected &&
                !treeItem?.TreeData && {
                  selected: false,
                }),

              ...(treeItem?.TreeData && {
                TreeData: updateTreeDataSelection(treeItem.TreeData),
              }),
            };

            // If the current tree item matches the given ID, remove its selected state
            // if (updatedTreeItem.id === id) {
            //   updatedTreeItem.selected = false;
            // }

            return updatedTreeItem;
          });
        };

        // Clone the item to avoid mutation
        const updatedItem = {
          ...item,
          selected: !_.isUndefined(id)
            ? item.id === id
              ? false // Set the selected state to false if the id matches
              : item.selected
            : false,
          // If the item has TreeData, update its selection state recursively
          TreeData: item?.TreeData
            ? updateTreeDataSelection(item.TreeData)
            : item?.TreeData,
        };

        return updatedItem;
      });

      dispatch(
        updateTreeInputItem({
          value: treeNewValue,
          key: key,
        })
      );
    }
    const listInputItemWithSearch =
      filterInputs?.listInputItemWithSearch?.[
        key as ListInputItemOptionsWithSearch
      ] || [];
    if (listInputItemWithSearch) {
      const listNewValue = listInputItemWithSearch?.map((item) => {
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
        updateListInputItemWithSearch({
          value: listNewValue,
          key: key,
        })
      );
    }
    dispatch(updateAppliedFilters());
  };

  const RenderStringFilter = (key: string, value: string) => {
    return (
      <Popup
        trigger={
          key ? (
            <View style={styles.filterContainer}>
              {value === 'Applied Date' ? (
                <View style={{ paddingHorizontal: 4 }}>
                  <Icon
                    name="calendar"
                    type="antdesign"
                    size={16}
                    color={theme.enableEdit ? '#cfcdcc' : '#9295A5'}
                  />
                </View>
              ) : (
                <View
                  style={[
                    styles.circle,
                    {
                      backgroundColor: theme.enableEdit
                        ? colors.white.color
                        : '#6BBE4D',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.regularText,
                      { color: theme.primary, ...theme.fontConfig.regular },
                    ]}
                  >
                    {1}
                  </Text>
                </View>
              )}
              <Text
                style={[
                  styles.regularText,
                  { color: theme.text.primary, ...theme.fontConfig.regular },
                ]}
              >
                {key}
              </Text>
              <div>
                <TouchableOpacity
                  style={[
                    styles.circle,
                    {
                      backgroundColor: '#9295A5',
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
                    color={colors.white.color}
                  />
                </TouchableOpacity>
              </div>
            </View>
          ) : (
            <View />
          )
        }
        on={'click'}
        position={'bottom center'}
      >
        {!_.isEmpty(value) && value !== 'Applied Date' && (
          <View
            style={[
              styles.filterContainer,
              {
                backgroundColor: theme.enableEdit
                  ? theme.secondary
                  : theme.primary,
              },
              { width: 'auto' },
            ]}
          >
            <Text
              style={[
                styles.regularText,
                { color: theme.text.primary, ...theme.fontConfig.regular },
              ]}
            >
              {value}
            </Text>
            <div>
              <TouchableOpacity
                style={[
                  styles.circle,
                  {
                    backgroundColor: '#9295A5',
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
                  color={colors.white.color}
                />
              </TouchableOpacity>
            </div>
          </View>
        )}
      </Popup>
    );
  };

  const getPopFilter = (
    filterInputs:
      | ArithmeticOperatorInputItem
      | ListInputItem
      | StringInputItem
      | BooleanInputItem
      | CalendarInputItem
      | TreeInputItem
  ) => {
    return (
      <>
        {Object.keys(filterInputs).map((key) => {
          let inputItem = filterInputs[key as never] as InputItem[];
          console.log(key, 'retun keky');
          console.log(inputItem, 'dsdd');
          const collectSelectedTreeData = (treeData, parentId = null) => {
            const selectedItems = [];

            for (const treeItem of treeData) {
              if (treeItem.selected) {
                selectedItems.push({
                  ...treeItem,
                  parentId, // Add parentId for hierarchical reference
                });
              }

              // Recurse into nested TreeData if present
              if (treeItem?.TreeData) {
                selectedItems.push(
                  ...collectSelectedTreeData(treeItem.TreeData, treeItem.id)
                );
              }
            }

            return selectedItems;
          };
          if (key === 'Routes' || key === 'Segments') {
            inputItem = inputItem.reduce((acc, item) => {
              acc.push(item); // Include the current item

              // If the item has TreeData, include the selected TreeData items
              if (item?.TreeData) {
                const selectedTreeData = collectSelectedTreeData(
                  item.TreeData,
                  item.id
                );
                acc.push(...selectedTreeData);
              }
              return acc;
            }, [] as InputItem[]);
          }

          if (
            !Array.isArray(filterInputs[key as never]) &&
            inputItem?.length > 0
          ) {
            return RenderStringFilter(key, filterInputs[key as never]);
          }
          try {
            return (
              inputItem?.filter((x) => x?.selected)?.length > 0 && (
                <Popup
                  arrow={false}
                  trigger={
                    filterInputs[key as never] && (
                      <View
                        style={[
                          styles.filterContainer,
                          {
                            padding: 4,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.circle,
                            {
                              backgroundColor: theme.enableEdit
                                ? colors.white.color
                                : '#6BBE4D',
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.regularText,
                              {
                                color: theme.primary,
                                ...theme.fontConfig.regular,
                              },
                            ]}
                          >
                            {_.size(inputItem.filter((x) => x.selected))}
                          </Text>
                        </View>
                        <Text
                          style={[
                            styles.regularText,
                            {
                              color: theme.text.primary,
                              ...theme.fontConfig.regular,
                              minWidth: 78,
                              marginLeft: 4,
                              marginRight: 0,
                            },
                          ]}
                        >
                          {key}
                        </Text>
                        <View style={{ paddingTop: 1, marginHorizontal: 3 }}>
                          <Icon
                            type="font-awesome"
                            name={
                              dropDown?.id === key && dropDown.isOpen
                                ? 'caret-up'
                                : 'caret-down'
                            }
                            color={theme.enableEdit ? '#cfcdcc' : '#9295A5'}
                            size={18}
                          />
                        </View>
                        <div>
                          <TouchableOpacity
                            style={[
                              styles.circle,
                              {
                                // backgroundColor: '#9295A5',
                                backgroundColor: 'transparent',
                              },
                            ]}
                          >
                            <Icon
                              type="entypo"
                              name="cross"
                              onPress={() => {
                                // key !== 'calendarInputItem' ? handleItemCancellation(key) : handleItemsCancellation(key, filterInputs.calendarInputItem);
                                handleItemCancellation(key);
                              }}
                              size={18}
                              // color={colors.white.color}
                              color={colors.grey.secondary}
                            />
                          </TouchableOpacity>
                        </div>
                      </View>
                    )
                  }
                  on={'click'}
                  position={'bottom center'}
                  onOpen={() => setDropdown({ isOpen: true, id: key })}
                  onClose={() => setDropdown({ isOpen: false, id: key })}
                  contentStyle={{
                    padding: '8px 0px', // Add padding inside the popup
                    boxShadow: '1px 2px 8px #ddd', // Add shadow to the popup
                    backgroundColor: 'white', // Adjust based on your theme
                    borderRadius: '4px', // Optional: Round the corners
                    border: '1px solid #eee',
                    minWidth: '160px',
                    marginTop: 7,
                  }}
                >
                  {!_.isEmpty(filterInputs[key as never]) &&
                    inputItem
                      .filter((x) => x.selected)
                      .map((item, index) => (
                        <div className="applyfilter_hover">
                          <View
                            style={[
                              styles.filterContainer,
                              {
                                // backgroundColor: theme.enableEdit
                                //   ? theme.secondary
                                //   : theme.primary,
                                paddingHorizontal: 0,
                                width: '100%',
                                borderWidth: 0,
                                borderBottomWidth: 0,
                                borderRadius: 0,
                                margin: 0,
                                padding: 0,
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                              },
                            ]}
                            key={index}
                          >
                            <Checkbox
                              sx={{
                                color: '#ccc', // Unchecked state color
                                padding: '2px',
                                borderRadius: 0,
                                margin: '0 4px',
                                '&.Mui-checked': {
                                  color: 'rgb(52, 167, 232)', // Checked state color
                                },
                                '& .MuiSvgIcon-root': {
                                  width: 20, // Custom width
                                  height: 20, // Custom height
                                  boxShadow: 'none', // Remove inner shadow
                                  borderRadius: '2px',
                                  padding: '2px',
                                },
                                '&:hover': {
                                  backgroundColor: 'rgba(107, 190, 77, 0.1)', // Hover effect for checkbox
                                },
                              }}
                            />
                            <Text
                              style={[
                                styles.regularText,
                                {
                                  color: theme.text.primary,
                                  ...theme.fontConfig.regular,
                                  fontSize: 14,
                                },
                              ]}
                            >
                              {item.value}
                            </Text>
                            <div style={{ display: 'none' }}>
                              <TouchableOpacity
                                style={[
                                  styles.circle,
                                  {
                                    // backgroundColor: '#9295A5',
                                    backgroundColor: 'transparent',
                                  },
                                ]}
                              >
                                <Icon
                                  style={{ color: '#666' }}
                                  type="entypo"
                                  name="cross"
                                  onPress={() => {
                                    handleItemCancellation(key, item.id);
                                  }}
                                  size={17}
                                  // color={colors.white.color}
                                />
                              </TouchableOpacity>
                            </div>
                          </View>
                        </div>
                      ))}
                  <div style={{ textAlign: 'center', margin: '4px 8px 0' }}>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        width: '100%', // Full width button
                        padding: '4px 0px',
                        borderRadius: '4px',
                        backgroundColor: 'rgb(52, 167, 232)', // Use theme primary color
                        minWidth: 'inherit',
                        textTransform: 'inherit',
                        fontSize: '14px',
                        fontFamily: 'Segoe-UI-SemiBold',
                        boxShadow: 'none',
                        margin: 'auto',
                        '&:hover': {
                          backgroundColor:
                            'rgb(52, 167, 232)' || 'rgb(52, 167, 232)', // Hover color
                          boxShadow: 'none',
                        },
                      }}
                      onClick={() => {
                        // Your apply filters logic here
                        console.log('Apply Filters clicked');
                        // Example: Close the popup and apply filters
                        setDropdown({ id: key, isOpen: false });
                        // You might also want to dispatch an action to apply the filters
                        // dispatch(applyFiltersAction());
                      }}
                    >
                      Apply Filter
                    </Button>
                  </div>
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

  const getSelectedStringInputFilters = () => {
    let hasSelectedValues = false;
    loopOuter: for (const key in filterInputs.stringInputItem) {
      const filter =
        filterInputs.stringInputItem?.[key as keyof StringInputItem] || [];
      for (const item of filter) {
        if (item.trim().length > 0) {
          hasSelectedValues = true;
          break loopOuter;
        }
      }
    }
    return hasSelectedValues;
  };
  const getSelectedTreeInputFilters = () => {
    let hasSelectedValues = false;

    const checkSelectedTreeData = (treeData) => {
      for (const treeItem of treeData) {
        if (treeItem?.selected) {
          return true;
        }

        if (treeItem?.TreeData && checkSelectedTreeData(treeItem.TreeData)) {
          return true;
        }
      }
      return false;
    };

    for (const key in filterInputs.treeInputItem) {
      const filter = filterInputs.treeInputItem[key as keyof TreeInputItem];

      for (const item of filter) {
        if (item.TreeData && checkSelectedTreeData(item.TreeData)) {
          hasSelectedValues = true;
          return hasSelectedValues; // Return early if a selected value is found
        } else if (item?.selected) {
          hasSelectedValues = true;
          return hasSelectedValues;
        }
      }
    }

    return hasSelectedValues;
  };

  const getSelectedCalendarInputFilters = () => {
    let hasSelectedValues = false;
    loopOuter: for (const key in filterInputs.calendarInputItem) {
      const filter =
        filterInputs.calendarInputItem?.[key as keyof CalendarInputItem] || [];
      for (const item of filter) {
        if (item.trim().length > 0) {
          hasSelectedValues = true;
          break loopOuter;
        }
      }
    }
    return hasSelectedValues;
  };

  const canDisplayView = () => {
    let appliedListInputItems = false;
    let appliedStringInputItems = false;
    let appliedCalendarInputItems = false;
    let appliedTreeInputItems = false;
    let appliedListInputItemsWithSearch = false;
    Object.keys(filterInputs).forEach((input) => {
      if (
        filterInputs.listInputItem &&
        isListInputItem(filterInputs[input as never])
      ) {
        appliedListInputItems = getSelectedListItemFilters();
      }
      if (
        filterInputs.listInputItemWithSearch &&
        isListInputItem(filterInputs[input as never])
      ) {
        appliedListInputItemsWithSearch =
          getSelectedListItemWithSearchFilters();
      }
      if (
        filterInputs.listInputItem &&
        isStringInputItem(filterInputs[input as never])
      ) {
        appliedStringInputItems = getSelectedStringInputFilters();
      }
      if (
        filterInputs.listInputItem &&
        isTreeInputItem(filterInputs[input as never])
      ) {
        appliedTreeInputItems = getSelectedTreeInputFilters();
      }
      if (
        filterInputs.calendarInputItem &&
        isCalendarInputItem(filterInputs[input as never])
      ) {
        appliedCalendarInputItems = getSelectedCalendarInputFilters();
      }
    });
    const showFilters =
      appliedListInputItems ||
      appliedStringInputItems ||
      appliedCalendarInputItems ||
      appliedTreeInputItems ||
      appliedListInputItemsWithSearch;
    return showFilters;
  };

  const FilterOptions = (
    filterInputs:
      | ArithmeticOperatorInputItem
      | ListInputItem
      | StringInputItem
      | BooleanInputItem
      | CalendarInputItem
      | TreeInputItem
  ) => {
    if (filterInputs && isListInputItem(filterInputs)) {
      console.log('Reached here for calendarInputItem as well');
      return getPopFilter(filterInputs);
    }
    return null;
  };

  return canDisplayView() ? (
    <>
      <View
        style={{
          height: 1,
          marginLeft: -20,
          marginRight: -20,
          backgroundColor: theme.enableEdit
            ? 'transparent'
            : theme.filter.divider,
        }}
      />
      <View
        style={[
          styles.container,
          {
            zIndex: 0,
            // marginHorizontal: 16,
            backgroundColor: theme.enableEdit
              ? theme.header.primary
              : theme.primary,
          },
        ]}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              ...theme.fontConfig.bold,
              fontSize: 14,
              whiteSpace: 'nowrap',
            }}
          >
            Applied Filters
          </span>

          {filterInputs &&
            Object.keys(filterInputs)
              .filter((k) => k !== 'sortField')
              .map((filter, idx) => {
                console.log('new fiter key : ', {
                  [idx]: filter,
                  [filter]: filterInputs[filter],
                });
                return FilterOptions(filterInputs[filter as never]);
              })}
          <TouchableOpacity
            onPress={() => {
              dispatch(clearAppliedFilter());
              // if (SiftScreenType) {
              //   dispatch(
              //     clearAppliedFiltersByScreen({ screen: SiftScreenType })
              //   );
              // }
            }}
            style={{}}
          >
            <Text
              style={{
                color: theme.enableEdit ? colors.white.color : '#6BBE4D',
                fontSize: 14,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Clear All Filters
            </Text>
          </TouchableOpacity>
        </div>
        {extraJSXElements?.left && extraJSXElements.left.map((item) => item)}
      </View>
    </>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    paddingLeft: 16,
    zIndex: -1,
  },
  regularText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    lineHeight: 20,
  },
  filterContainer: {
    borderColor: '#DFE0E0',
    height: 30,
    marginHorizontal: 5,
    paddingTop: 4,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 4,
    // marginLeft: '1.3%',
  },
  circle: {
    marginHorizontal: 4,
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
    | CalendarInputItem
    | TreeInputItem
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
    | CalendarInputItem
): value is BooleanInputItem {
  return !_.isEmpty(value) && (value as BooleanInputItem) !== undefined;
}

export function isArithmeticOperatorInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
): value is ArithmeticOperatorInputItem {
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
    | CalendarInputItem
    | TreeInputItem
): value is StringInputItem {
  return !_.isEmpty(value) && (value as StringInputItem) !== undefined;
}
export function isTreeInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
    | TreeInputItem
): value is StringInputItem {
  return !_.isEmpty(value) && (value as StringInputItem) !== undefined;
}

export function isCalendarInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
): value is CalendarInputItem {
  return !_.isEmpty(value) && (value as CalendarInputItem) !== undefined;
}
