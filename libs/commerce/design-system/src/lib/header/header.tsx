import React, { useContext } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import {
  colors,
  fontConfig,
  Strings,
  Pagination,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '../assets';
import SearchBar from '../search-bar/search-bar';
import StatusFilter, { StatusFilters } from '../status-filter/status-filter';
import moment from 'moment';
import Calendar from '../calendar/calendar';
import Icon from 'react-native-easy-icon';
import DateRangeCalendar from '../dateRangeCalendar/DateRangeCalendar';

/* eslint-disable-next-line */
export interface HeaderProps {
  title: string;
  totalRecords?: number;
  allowSearch?: boolean;
  searchActive?: boolean;
  setSearchActive?: (state: boolean) => void;
  searchText?: string;
  setSearchText?: (value: string) => void;
  searchPlaceholder?: string;
  allowFilter?: boolean;
  filterActive?: boolean;
  setFilterActive?: (state: boolean) => void;
  filterList?: StatusFilters[];
  selectedFilters?: Map<string, string[]>;
  setSelectedFilters?: (vslue: Map<string, string[]>) => void;
  onFilterSelection?: (value: StatusFilters) => void;
  dateSelectionRange?: Dates;
  setDateSelectionRange?: (value: Dates) => void;
  isDateRange?: boolean;
  setIsDateRange?: (state: boolean) => void;
  allowDateFilter?: boolean;
  startRecord?: number;
  endRecord?: number;
  pageNo?: number;
  setPageNo?: (value: number) => void;
  lastPage?: number;
  navBack?: () => void;
  allowPagination?: boolean;
}

interface Dates {
  startDate: Date;
  endDate: Date;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  totalRecords,
  allowSearch = true,
  searchActive = false,
  setSearchActive,
  searchText = '',
  setSearchText,
  searchPlaceholder,
  allowFilter = true,
  filterActive = false,
  setFilterActive,
  filterList,
  selectedFilters,
  setSelectedFilters,
  onFilterSelection,
  dateSelectionRange,
  setDateSelectionRange,
  isDateRange,
  setIsDateRange,
  allowDateFilter = true,
  startRecord = 0,
  endRecord = 0,
  pageNo = 0,
  setPageNo,
  lastPage = 0,
  navBack,
  allowPagination = true,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={[styles.container, { backgroundColor: theme.table.card }]}>
      <View style={styles.rowContainer}>
        <View style={styles.row}>
          {navBack && (
            <Icon
              type="ionicon"
              name="chevron-back"
              color={theme.text.primary}
              size={25}
              onPress={navBack}
            />
          )}
          <Text
            style={[
              styles.headingText,
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {title}
          </Text>
          {totalRecords ? (
            <View
              style={[
                styles.recordsTagContainer,
                { backgroundColor: theme.tag },
              ]}
            >
              <Text
                style={[
                  styles.regularText,
                  { fontFamily: theme.fontConfig.regular.fontFamily },
                ]}
              >
                {Strings.TOTAL_RECORDS}
              </Text>
              <Text
                style={[
                  styles.boldText,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                  },
                ]}
              >
                {totalRecords}
              </Text>
            </View>
          ) : (
            <View />
          )}
        </View>
        <View style={styles.row}>
          {allowSearch &&
            !filterActive &&
            (!searchActive ? (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  setSearchActive && setSearchActive(true);
                }}
              >
                <img src={SVGS.SearchIconGrey} alt="" height={20} />
              </TouchableOpacity>
            ) : (
              <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
                setSearchActive={setSearchActive}
                placeholder={searchPlaceholder}
              />
            ))}
          {allowFilter && !searchActive && !filterActive && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                setFilterActive && setFilterActive(true);
              }}
            >
              <img src={SVGS.Filter} alt="" height={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {filterActive && (
        <StatusFilter
          statusList={filterList ?? []}
          selectedFilters={selectedFilters ?? new Map<string, string[]>()}
          onFilterSelection={onFilterSelection}
          onFilterClose={() => {
            setFilterActive && setFilterActive(false);
            setSelectedFilters && setSelectedFilters(new Map());
          }}
        />
      )}
      <View style={[styles.rowContainer, { paddingTop: 10 }]}>
        {allowDateFilter && !searchActive ? (
          <View>
            <Text
              style={{
                color: colors.metallicSilver.color,
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {isDateRange ? Strings.SELECTED_DATES : moment().format('MMMM')}
            </Text>
            <Text
              style={{
                // color: colors.white.color,
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!isDateRange && dateSelectionRange
                ? Strings.LAST_30_DAYS
                : `${moment(
                    dateSelectionRange
                      ? dateSelectionRange.startDate
                      : new Date()
                  ).format('Do MMMM')} - ${moment(
                    dateSelectionRange ? dateSelectionRange.endDate : new Date()
                  ).format('Do MMMM')}`}
            </Text>
          </View>
        ) : searchText.length > 0 ? (
          <Text
            style={{
              color: colors.white.color,
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {Strings.SEARCH_MESSAGE.replace('X', searchText)}
          </Text>
        ) : (
          <View />
        )}
        <View style={[styles.row]}>
          {allowDateFilter && !searchActive ? (
            <View
              style={{
                marginRight: '2%',
                paddingRight: '80%',
              }}
            >
              {setDateSelectionRange && setIsDateRange && (
                <Calendar
                  startDate={
                    dateSelectionRange
                      ? dateSelectionRange.startDate
                      : new Date()
                  }
                  endDate={
                    dateSelectionRange ? dateSelectionRange.endDate : new Date()
                  }
                  setDateSelectionRange={setDateSelectionRange}
                  setDateRange={setIsDateRange}
                />
              )}
            </View>
          ) : (
            <View />
          )}
          {allowPagination &&
            (totalRecords ? (
              <Pagination
                startRecord={startRecord}
                endRecord={endRecord}
                totalRecords={totalRecords}
                pageNo={pageNo}
                setPageNo={setPageNo}
                lastPage={lastPage}
              />
            ) : (
              <View />
            ))}
        </View>
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    // backgroundColor: colors.darkGunmetal.color,
    paddingHorizontal: '1%',
    paddingVertical: '1%',
    zIndex: 9999,
    borderRadius: 10,
    margin: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingText: {
    // fontFamily:theme.fontConfig.regular.fontFamily,
    fontSize: 22,
    // color: colors.white.color,
  },
  recordsTagContainer: {
    // backgroundColor: colors.charlestonGreen.tertiary,
    flexDirection: 'row',
    marginLeft: 14,
    borderRadius: 4,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  regularText: {
    color: colors.metallicSilver.primaryShade,
    fontSize: 12,
    // fontFamily:theme.fontConfig.regular.fontFamily,
    lineHeight: 28,
  },
  boldText: {
    // color: colors.white.color,
    fontSize: 12,
    // ...fontConfig.default.semiBold,
    lineHeight: 28,
  },
  actionButton: { marginHorizontal: 10 },
});

export default Header;
