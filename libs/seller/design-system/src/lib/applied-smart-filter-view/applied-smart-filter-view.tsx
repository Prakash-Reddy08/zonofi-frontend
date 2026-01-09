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
  TreeInputItem,
  updateTreeInputItem,
  ListInputItemOptionsWithSearch,
  updateListInputItemWithSearch,
  TreeInput,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import './applied-smart-filter-view.scss';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import dayjs from 'dayjs';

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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [dropDown, setDropdown] = useState<DropDown>({ id: '', isOpen: false });
  const [isFilterChanged, setIsFilterChanged] = useState(false);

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
    if (value === 'Applied Date' || key === 'invoiceDateRange') {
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
        const updateTreeDataSelection = (
          treeData: TreeInput[]
        ): TreeInput[] => {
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
    // Handle invoiceDateRange filter specially
    const isInvoiceDateRange = key === 'invoiceDateRange';
    let displayLabel = key;
    let displayValue = value;

    if (isInvoiceDateRange && value) {
      displayLabel = 'Invoice date';
      try {
        const dateRange = JSON.parse(value);
        if (dateRange.startDate && dateRange.endDate) {
          const startDate = dayjs(dateRange.startDate).format('DD-MM-YYYY');
          const endDate = dayjs(dateRange.endDate).format('DD-MM-YYYY');
          displayValue = `${startDate} - ${endDate}`;
        }
      } catch (e) {
        // If parsing fails, keep original value
      }
    }

    return (
      <Popup
        trigger={
          key ? (
            <View style={styles.filterContainer}>
              {value === 'Applied Date' || isInvoiceDateRange ? (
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
                {displayLabel}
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
              {isInvoiceDateRange ? displayValue : value}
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
          const collectSelectedTreeData = (
            treeData: TreeInput[]
          ): TreeInput[] => {
            const selectedItems: TreeInput[] = [];

            for (const treeItem of treeData) {
              if (treeItem?.selected) {
                if (!treeItem?.TreeData || treeItem.TreeData.length === 0) {
                  selectedItems.push({
                    ...treeItem,
                  });
                } else if (treeItem.TreeData.length !== 0) {
                  selectedItems.push(
                    ...collectSelectedTreeData(treeItem.TreeData)
                  );
                }
              }
            }

            return selectedItems;
          };
          if (key === 'Routes' || key === 'Segments') {
            inputItem = inputItem.reduce((acc, item) => {
              // If the item has TreeData, include the selected TreeData items
              if (item?.TreeData) {
                const selectedTreeData = collectSelectedTreeData(item.TreeData);
                acc.push(...selectedTreeData);
              } else if (item.selected) {
                acc.push(item); // Include the current item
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
                            gap: 4,
                            padding: 4,
                            margin: 0,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.circle,
                            {
                              backgroundColor: theme.enableEdit
                                ? colors.white.color
                                : '#164B68',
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
                              color: '#000',
                              ...theme.fontConfig.regular,
                              minWidth: 78,
                              fontSize: 14,
                              fontWeight: '400',
                            },
                          ]}
                        >
                          {key}
                        </Text>
                        {/* <View style={{ paddingTop: 1, marginHorizontal: 3 }}>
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
                        </View> */}
                        <div style={{ paddingTop: 1, marginInline: 2 }}>
                          {dropDown?.id === key && dropDown.isOpen ? (
                            <SHARED_SVGS.SelectArrowUpComp
                              width={20}
                              height={20}
                              style={{
                                fill: theme.enableEdit ? '#cfcdcc' : '#9295A5',
                                transition: 'transform 0.2s ease',
                              }}
                            />
                          ) : (
                            <SHARED_SVGS.SelectArrowDownComp
                              width={20}
                              height={20}
                              style={{
                                fill: theme.enableEdit ? '#cfcdcc' : '#9295A5',
                                transition: 'transform 0.2s ease',
                              }}
                            />
                          )}
                        </div>
                        {/* <div>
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
                        </div> */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            marginRight: 4,
                          }}
                          onClick={() => handleItemCancellation(key)}
                        >
                          <SHARED_SVGS.CloseIconNewComp
                            width={16}
                            height={16}
                            style={{
                              fill: colors.grey.tertiary,
                              transition: 'all 0.2s ease',
                            }}
                          />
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
                        // inputItem?.map((item, index) => (
                        <div className="applyfilter_hover" key={index}>
                          <View
                            style={[
                              styles.filterContainer,
                              {
                                // backgroundColor: theme.enableEdit
                                //   ? theme.secondary
                                //   : theme.primary,
                                width: '100%',
                                borderWidth: 0,
                                borderBottomWidth: 0,
                                borderRadius: 0,
                                margin: 0,
                                padding: 0,
                                paddingHorizontal: 16,
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                              },
                            ]}
                            key={index}
                          >
                            {/* <Checkbox
                              // checked={item.selected}
                              onChange={(e) => {
                                const updatedValue = inputItem.map((opt) =>
                                  opt.id === item.id
                                    ? { ...opt, selected: e.target.checked }
                                    : { ...opt }
                                );
                                dispatch(
                                  updateListInputItem({
                                    value: updatedValue,
                                    key: key,
                                  })
                                );
                                setIsFilterChanged(true);
                              }}
                              sx={{
                                color: '#999', // Unchecked state color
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
                            /> */}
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
                  {/* <div style={{ textAlign: 'center', margin: '4px 8px 0' }}>
                    <Button
                      variant="contained"
                      color="primary"
                      disabled={!isFilterChanged}
                      sx={{
                        width: '100%',
                        padding: '4px 0px',
                        borderRadius: '4px',
                        backgroundColor: isFilterChanged
                          ? 'rgb(52, 167, 232)'
                          : 'rgba(52, 167, 232, 0.5)',
                        minWidth: 'inherit',
                        textTransform: 'inherit',
                        fontSize: '14px',
                        fontFamily: 'Segoe-UI-SemiBold',
                        boxShadow: 'none',
                        margin: 'auto',
                        '&:hover': {
                          backgroundColor: isFilterChanged
                            ? 'rgb(52, 167, 232)'
                            : 'rgba(52, 167, 232, 0.5)',
                          boxShadow: 'none',
                        },
                      }}
                      onClick={() => {
                        console.log('Apply Filters clicked');
                        // Example: Close the popup and apply filters
                        setDropdown({ id: key, isOpen: false });
                        // You might also want to dispatch an action to apply the filters
                        // dispatch(applyFiltersAction());
                        setIsFilterChanged(false);
                      }}
                    >
                      Apply Filter
                    </Button>
                  </div> */}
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
    loopOuter: for (const key in filterInputs?.stringInputItem) {
      const filter =
        filterInputs?.stringInputItem?.[key as keyof StringInputItem] || [];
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
          if (!treeItem?.TreeData || treeItem.TreeData.length === 0) {
            return true;
          } else if (treeItem.TreeData.length !== 0) {
            if (checkSelectedTreeData(treeItem.TreeData)) {
              return true;
            }
          }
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

  const canDisplayView = useMemo(() => {
    let appliedListInputItems = false;
    let appliedStringInputItems = false;
    let appliedCalendarInputItems = false;
    let appliedTreeInputItems = false;
    let appliedListInputItemsWithSearch = false;

    Object.keys(filterInputs || {}).forEach((input) => {
      const item = filterInputs[input as never];

      if (filterInputs.listInputItem && isListInputItem(item)) {
        appliedListInputItems = getSelectedListItemFilters();
      }

      if (filterInputs.listInputItemWithSearch && isListInputItem(item)) {
        appliedListInputItemsWithSearch =
          getSelectedListItemWithSearchFilters();
      }

      if (filterInputs.listInputItem && isStringInputItem(item)) {
        appliedStringInputItems = getSelectedStringInputFilters();
      }

      if (filterInputs.listInputItem && isTreeInputItem(item)) {
        appliedTreeInputItems = getSelectedTreeInputFilters();
      }

      if (filterInputs.calendarInputItem && isCalendarInputItem(item)) {
        appliedCalendarInputItems = getSelectedCalendarInputFilters();
      }
    });

    const showFilters =
      appliedListInputItems ||
      getSelectedStringInputFilters() ||
      appliedCalendarInputItems ||
      appliedTreeInputItems ||
      appliedListInputItemsWithSearch;
    return showFilters;
  }, [filterInputs]);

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

  console.log('canDisplayView', canDisplayView);

  return canDisplayView ? (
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
              ...theme.fontConfig.regular,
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
                color: theme.enableEdit ? colors.white.color : '#DD360C',
                fontSize: 14,
                fontFamily: theme.fontConfig.regular.fontFamily,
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
