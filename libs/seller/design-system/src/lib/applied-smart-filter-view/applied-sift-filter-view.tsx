import {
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
  getAppliedFiltersByScreen,
  getValidAppliedFiltersByScreen,
  clearAppliedFiltersByScreen,
  getSiftByScreen,
  SiftScreenEnum,
  EpochScreenType,
  getEpochRangeWithScreen,
  updateEpochTimeWithScreen,
  ScreenNameEnums,
} from '@zonofi/seller-rtk-store';
import {
  getSiftKey,
  routeSiftMap,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import _, { startCase } from 'lodash';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Popup from 'reactjs-popup';
import './applied-smart-filter-view.scss';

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
  epochScreenType?: EpochScreenType;
  preferenceScreenEnum?: ScreenNameEnums;
}

export const AppliedSiftFilterView: React.FC<AppliedSmartFilterViewProps> = ({
  extraJSXElements,
  epochScreenType,
  preferenceScreenEnum,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const filterInputs = useAppSelector(getAppliedFilters);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const { updatePreferences } = useUserViewPreferenceUtils(
    preferenceScreenEnum ?? ScreenNameEnums.DRAFT_LIST
  );

  const dateSelectionRange =
    epochScreenType && useAppSelector(getEpochRangeWithScreen(epochScreenType));

  const [dropDown, setDropdown] = useState<DropDown>({ id: '', isOpen: false });

  const [params] = useSearchParams();

  const allParams = Object.fromEntries(params.entries());

  const getSelectedListItemFilters = () => {
    const selectedValues = Object.keys(
      filterInputs.listInputItem as ListInputItem
    )
      ?.map((y) => {
        const inputs = filterInputs.listInputItem
          ? filterInputs.listInputItem[y as never]
          : [];
        return inputs?.filter((z: InputItem) => z.selected);
      })
      ?.filter((x) => x?.length > 0);
    return selectedValues;
  };

  const defaultDates = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const isAppliedDateSelection =
    dateSelectionRange &&
    !(
      moment(dateSelectionRange?.startDate).format('YYYY-MM-DD') ===
        moment(defaultDates?.startDate).format('YYYY-MM-DD') &&
      moment(dateSelectionRange?.endDate).format('YYYY-MM-DD') ===
        moment(defaultDates.endDate).format('YYYY-MM-DD')
    );

  const handleItemsCancellation = (key: string, value: string) => {
    if (value === 'Applied Date') {
      dispatch(
        updateCalendarInputItem({
          value: '',
          key: '',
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
    dispatch(
      updateListInputItem({
        value: newValue,
        key: key,
      })
    );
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
              {/* <div> */}
              {/* <TouchableOpacity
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
              </div> */}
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
            {/* <div>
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
            </div> */}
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
  ) => {
    return (
      <>
        {Object.keys(filterInputs).map((key) => {
          const inputItem = filterInputs[key as never] as InputItem[];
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
                  trigger={
                    filterInputs[key as never] && (
                      <View style={styles.filterContainer}>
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
                        {/* <div>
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
                                handleItemCancellation(key);
                              }}
                              size={15}
                              color={colors.white.color}
                            />
                          </TouchableOpacity>
                        </div> */}
                      </View>
                    )
                  }
                  on={'click'}
                  position={'bottom center'}
                  onOpen={() => setDropdown({ isOpen: true, id: key })}
                  onClose={() => setDropdown({ isOpen: false, id: key })}
                >
                  {!_.isEmpty(filterInputs[key as never]) &&
                    inputItem
                      .filter((x) => x.selected)
                      .map((item, index) => (
                        <View
                          style={[
                            styles.filterContainer,
                            {
                              backgroundColor: theme.enableEdit
                                ? theme.secondary
                                : theme.primary,
                              paddingHorizontal: 5,
                              width: '100%',
                            },
                          ]}
                          key={index}
                        >
                          <Text
                            style={[
                              styles.regularText,
                              {
                                color: theme.text.primary,
                                ...theme.fontConfig.regular,
                              },
                            ]}
                          >
                            {item.value}
                          </Text>
                          {/* <div>
                            <TouchableOpacity
                              style={[
                                styles.circle,
                                {
                                  backgroundColor: '#9295A5',
                                },
                              ]}
                            > */}
                          {/* <Icon
                                type="entypo"
                                name="cross"
                                onPress={() => {
                                  handleItemCancellation(key, item.id);
                                }}
                                size={15}
                                color={colors.white.color}
                              /> */}
                          {/* </TouchableOpacity>
                          </div> */}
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

  const getSelectedStringInputFilters = () => {
    const selectedValues = Object.keys(
      (filterInputs.stringInputItem as StringInputItem) || {}
    )
      ?.map((y) => {
        const inputs = filterInputs.stringInputItem
          ? filterInputs.stringInputItem[y as never]
          : '';
        return inputs.length > 0;
      })
      ?.filter((x) => x !== false);
    return selectedValues;
  };

  const getSelectedCalendarInputFilters = () => {
    const selectedValues = Object.keys(
      (filterInputs.calendarInputItem as CalendarInputItem) || {}
    )
      ?.map((y) => {
        const inputs = filterInputs.calendarInputItem
          ? filterInputs.calendarInputItem[y as never]
          : '';
        return inputs.length > 0;
      })
      ?.filter((x) => x !== false);
    return selectedValues;
  };

  const canDisplayView = () => {
    let appliedListInputItems = [];
    let appliedStringInputItems = [];
    let appliedCalendarInputItems = [];
    Object.keys(filterInputs).forEach((input) => {
      if (
        filterInputs.listInputItem &&
        isListInputItem(filterInputs[input as never])
      ) {
        appliedListInputItems = getSelectedListItemFilters();
      }
      if (
        filterInputs.listInputItem &&
        isStringInputItem(filterInputs[input as never])
      ) {
        appliedStringInputItems = getSelectedStringInputFilters();
      }
      if (
        filterInputs.calendarInputItem &&
        isCalendarInputItem(filterInputs[input as never])
      ) {
        appliedCalendarInputItems = getSelectedCalendarInputFilters();
      }
    });
    const showFilters =
      appliedListInputItems?.length > 0 ||
      appliedStringInputItems.length > 0 ||
      appliedCalendarInputItems.length > 0;
    return showFilters;
  };

  const FilterOptions = (
    filterInputs:
      | ArithmeticOperatorInputItem
      | ListInputItem
      | StringInputItem
      | BooleanInputItem
      | CalendarInputItem
  ) => {
    if (filterInputs && isListInputItem(filterInputs)) {
      return getPopFilter(filterInputs);
    }
    return null;
  };

  const toDynamicRoute = (pathname: string) => {
    const uuidRegex =
      /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    const segments = pathname.split('/');
    const last = segments[segments.length - 1];

    if (uuidRegex.test(last)) {
      segments[segments.length - 1] = ':id';
      return segments.join('/');
    }

    return pathname;
  };

  const currentScreenShiftKey =
    location && toDynamicRoute(location.pathname) in routeSiftMap
      ? getSiftKey(toDynamicRoute(location.pathname))
      : undefined;

  const appliedFilterValuesForCurrentScreen = useAppSelector(
    currentScreenShiftKey
      ? getValidAppliedFiltersByScreen(currentScreenShiftKey)
      : () => false
  );
  const isFilterAppliedForCurrentScreen = React.useMemo(() => {
    if (!appliedFilterValuesForCurrentScreen) return false;

    return Object.values(appliedFilterValuesForCurrentScreen).some((value) => {
      if (Array.isArray(value)) {
        return value.length > 0;
      }
      if (typeof value === 'string') {
        return value.trim() !== '';
      }
      return value != null && value !== undefined;
    });
  }, [appliedFilterValuesForCurrentScreen]);

  const siftValue = useAppSelector(
    getSiftByScreen(currentScreenShiftKey as SiftScreenEnum)
  );
  const getValueFromId = (id: string, filterKey: string) => {
    return siftValue?.[filterKey]?.find((item: any) => item.id === id)?.value;
  };

  const FilterOptions3 = (appliedFilterData: any) => {
    return (
      <>
        {Object.entries(appliedFilterData).map(([key, selectedIds]) => (
          <Popup
            key={key}
            arrow={false}
            trigger={
              <View
                style={[
                  styles.filterContainer,
                  { gap: 4, padding: 4, margin: 0 },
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
                    {(selectedIds as string[]).length}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.regularText,
                    {
                      color: '#000',
                      ...theme.fontConfig.regular,
                      fontSize: 14,
                      fontWeight: '400',
                    },
                  ]}
                >
                  {startCase(key)}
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
                <div style={{ paddingTop: 1, marginInline: 2, marginRight: 4 }}>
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
                        backgroundColor: '#9295A5',
                      },
                    ]}
                  > */}
                {/* <Icon
                      type="entypo"
                      name="cross"
                      onPress={() => {
                        handleItemCancellation(key);
                      }}
                      size={15}
                      color={colors.white.color}
                    /> */}
                {/* </TouchableOpacity>
                </div> */}
              </View>
            }
            on={'click'}
            position={'bottom center'}
            onOpen={() => setDropdown({ isOpen: true, id: key })}
            onClose={() => setDropdown({ isOpen: false, id: key })}
            contentStyle={{
              padding: '8px 0px',
              boxShadow: '1px 2px 8px #ddd',
              backgroundColor: 'white',
              borderRadius: '4px',
              border: '1px solid #eee',
              minWidth: '160px',
              marginTop: 7,
            }}
          >
            {Array.isArray(selectedIds) && selectedIds.length > 0 ? (
              (selectedIds as string[])?.map((id) => (
                <div className="applyfilter_hover">
                  <View
                    key={id}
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
                  >
                    <Text
                      style={[
                        styles.regularText,
                        {
                          color: theme.text.primary,
                          ...theme.fontConfig.regular,
                          fontSize: 14,
                          paddingHorizontal: 16,
                        },
                      ]}
                    >
                      {getValueFromId(id, key)}
                    </Text>
                    {/* <div>
                    <TouchableOpacity
                      style={[
                        styles.circle,
                        {
                          backgroundColor: '#9295A5',
                        },
                      ]}
                    > */}
                    {/* <Icon
                        type="entypo"
                        name="cross"
                        onPress={() => {
                          handleItemCancellation(key, id);
                        }}
                        size={15}
                        color={colors.white.color}
                      /> */}
                    {/* </TouchableOpacity>
                  </div> */}
                  </View>
                </div>
              ))
            ) : (
              <View style={styles.filterContainer}>
                <Text
                  style={[
                    styles.regularText,
                    {
                      color: theme.text.primary,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  No items selected
                </Text>
              </View>
            )}
          </Popup>
        ))}
      </>
    );
  };

  const FilterOptions4 = () => {
    return (
      <Popup
        trigger={
          dateSelectionRange ? (
            <View style={styles.filterContainer}>
              <View style={{ paddingHorizontal: 4 }}>
                <Icon
                  name="calendar"
                  type="antdesign"
                  size={16}
                  color={theme.enableEdit ? '#cfcdcc' : '#9295A5'}
                />
              </View>

              <Text
                style={[
                  styles.regularText,
                  { color: theme.text.primary, ...theme.fontConfig.regular },
                ]}
              >
                {`${moment(dateSelectionRange.startDate).format(
                  'DD MMMM YYYY'
                )} - ${moment(dateSelectionRange.endDate).format(
                  'DD MMMM YYYY'
                )} `}
              </Text>
            </View>
          ) : (
            <View />
          )
        }
        on={'click'}
        position={'bottom center'}
      >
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
            {dateSelectionRange
              ? `${moment(dateSelectionRange.startDate).format(
                  'DD MMMM YYYY'
                )} - ${moment(dateSelectionRange.endDate).format(
                  'DD MMMM YYYY'
                )} `
              : ''}
          </Text>
        </View>
      </Popup>
    );
  };

  return isFilterAppliedForCurrentScreen || isAppliedDateSelection ? (
    <>
      <View
        style={{
          height: 1,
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
            paddingHorizontal: 16,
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

          {appliedFilterValuesForCurrentScreen &&
            FilterOptions3(appliedFilterValuesForCurrentScreen)}
          {isAppliedDateSelection && FilterOptions4()}
          <TouchableOpacity
            onPress={() => {
              if (currentScreenShiftKey) {
                const keys = Object.keys(appliedFilterValuesForCurrentScreen);
                let excludedParams: Record<string, string> = {};
                Object.keys(allParams)?.forEach((x) => {
                  if (!keys?.includes(x)) {
                    excludedParams = { ...excludedParams, [x]: allParams[x] };
                  }
                });

                const currentPath = location.pathname;
                const queryString = new URLSearchParams(
                  excludedParams
                ).toString();

                navigate({
                  pathname: currentPath,
                  search: queryString ? `?${queryString}` : '',
                });

                dispatch(
                  clearAppliedFiltersByScreen({
                    screen: currentScreenShiftKey,
                  })
                );
              }
              preferenceScreenEnum &&
                updatePreferences({
                  dateRange: {
                    startDate: defaultDates?.startDate.toString(),
                    endDate: defaultDates?.endDate.toString(),
                  },
                  pageNo: 1,
                });

              if (isAppliedDateSelection) {
                dispatch(
                  updateEpochTimeWithScreen({
                    startDate: defaultDates?.startDate,
                    endDate: defaultDates?.endDate,
                    screen: epochScreenType,
                  })
                );
              }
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
    zIndex: -1,
  },
  regularText: {
    fontSize: 12,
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
    borderRadius: 5,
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

function isListInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
): value is ListInputItem {
  return (
    !_.isEmpty(value) &&
    (value as ListInputItem) !== undefined &&
    !Object.keys(value).includes('searchTerm')
  );
}
function isBooleanInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
): value is BooleanInputItem {
  return !_.isEmpty(value) && (value as BooleanInputItem) !== undefined;
}

function isArithmeticOperatorInputItem(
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

function isStringInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
): value is StringInputItem {
  return !_.isEmpty(value) && (value as StringInputItem) !== undefined;
}

function isCalendarInputItem(
  value:
    | ArithmeticOperatorInputItem
    | ListInputItem
    | StringInputItem
    | BooleanInputItem
    | CalendarInputItem
): value is CalendarInputItem {
  return !_.isEmpty(value) && (value as CalendarInputItem) !== undefined;
}
