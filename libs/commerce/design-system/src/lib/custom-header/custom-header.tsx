import React, { useState } from 'react';
import { Pagination, ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  // TextInput,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { SmartFilter } from '@zonofi/seller-utilities';
import CustomSearchBar from '../custom-search-bar/custom-search-bar';
import DateRangeCalendar from '../date-range-calendar/date-range-calendar';
import moment from 'moment'
// import { UpdateProps } from '@zonofi/seller-rtk-store';
import { UpdateProps } from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
/* eslint-disable-next-line */
export interface CustomHeaderProps {
  heading: string;
  includeSearch?: boolean;
  includeFilter?: boolean;
  includePagination?: boolean;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  pageNo: number;
  setPageNo?: (value: number) => void;
  lastPage: number;
  listInputItemOptions?: any;
  stringInputItemOptions?: any;
  setPageSize?: (value: number) => void;
  onSelect?: (value: number) => void;
  data?: any;
  left?: JSX.Element;
  right?: JSX.Element;
  searchText: string;
  setSearchText?: (value: string) => void;
  setSelectedId?: (id: number) => void;
  sales?: boolean;
  onOpenDrawer?: (obj: UpdateProps) => void;
  includeCalendar?: boolean;
  dateSelectionRange?: Dates;
  setDateSelectionRange?: (value: Dates) => void;
  setIsSearched?: (value: boolean) => void;
  setIsOpen?: (state: boolean) => void;
}

interface Dates {
  startDate: Date;
  endDate: Date;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  heading,
  includeSearch,
  includeFilter,
  includePagination,
  startRecord,
  endRecord,
  totalRecords,
  pageNo,
  setPageNo,
  lastPage,
  listInputItemOptions,
  stringInputItemOptions,
  setPageSize,
  onSelect,
  data,
  left,
  right,
  searchText,
  setSearchText,
  setSelectedId,
  sales,
  onOpenDrawer,
  includeCalendar,
  dateSelectionRange,
  setDateSelectionRange,
  setIsSearched,
  setIsOpen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [highlight, setHighlight] = useState(false);

  return (
    <View
      style={[
        styles.container,
        {
          minHeight: totalRecords > 0 ? '' : hp(6),
        },
      ]}
    >
      {!search ? (
        <>
          <View style={styles.left}>
            <Text
              style={[
                styles.heading,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {heading}
            </Text>
          </View>
          <View style={styles.right}>
            {includeSearch && (
              <View
                style={[
                  styles.icon,
                  styles.margin,
                  {
                    backgroundColor: theme.filter.header,
                  },
                ]}
              >
                <Icon
                  name={'search'}
                  type={'feather'}
                  size={16}
                  color={theme.filter.text}
                  onPress={() => {
                    setSearch(!search);
                  }}
                />
              </View>
            )}
            {includeFilter && (
              <View style={styles.margin}>
                <SmartFilter
                  listInputItemOptions={listInputItemOptions}
                  stringInputItemOptions={stringInputItemOptions}
                  icon={
                    <>
                      {highlight ? (
                        <img src={SVGS.FilterBlue} />
                      ) : (
                        <img src={SVGS.Filters} />
                      )}{' '}
                    </>
                  }
                  highlight={highlight}
                  setHighlight={setHighlight}
                />
              </View>
            )}
            {includeCalendar && (
              <View
                style={[
                  styles.icon,
                  styles.margin,
                  {
                    backgroundColor: theme.filter.header,
                  },
                ]}
              >
                <Icon
                  type={'antdesign'}
                  name={'calendar'}
                  size={16}
                  color={theme.filter.text}
                    onPress={() => {
                    setIsOpen(true);
                  }}
                />
                {isOpen && (
                  <DateRangeCalendar
                    closeDialog={() => {
                      setIsOpen(false)
                    }}
                    getRangeDates={(fromDate, toDate) => {
                      const startDate = new Date(
                        moment(fromDate, 'YYYY-MM-DD')
                          .subtract(30, 'days')
                          .format('YYYY-MM-DD')
                      );
                      const endDate = new Date(
                        moment(toDate, 'YYYY-MM-DD').format('YYYY-MM-DD')
                      );
                      setDateSelectionRange &&
                        setDateSelectionRange({ startDate, endDate });
                    }}
                  />
                )}
              </View>
            )}
            {includePagination && (
              <View style={styles.margin}>
                <Pagination
                  startRecord={startRecord}
                  endRecord={endRecord}
                  totalRecords={totalRecords}
                  pageNo={pageNo}
                  lastPage={lastPage}
                  setPageNo={setPageNo}
                  enable={true}
                  onSelect={onSelect}
                  setPageSize={onSelect}
                />
              </View>
            )}
          </View>
        </>
      ) : (
        <>
          <View style={styles.left}>
            <CustomSearchBar
              search={search}
              setSearch={setSearch}
              searchText={searchText}
              data={data}
              setSearchText={setSearchText}
              heading={heading}
              setSelectedId={setSelectedId}
              onOpenDrawer={onOpenDrawer}
              setIsSearched={setIsSearched}
              setIsOpen={setIsOpen}
              // left={left}
              // right={right}
            />
          </View>
          <View style={styles.right}>
            {includeFilter && (
              <View style={styles.margin}>
                <SmartFilter
                  listInputItemOptions={listInputItemOptions}
                  salesPage={sales}
                />
              </View>
            )}
            {includePagination && (
              <View style={styles.margin}>
                <Pagination
                  startRecord={startRecord}
                  endRecord={endRecord}
                  totalRecords={totalRecords}
                  pageNo={pageNo}
                  lastPage={lastPage}
                  setPageNo={setPageNo}
                  enable={true}
                  onSelect={onSelect}
                  setPageSize={onSelect}
                />
              </View>
            )}
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginHorizontal: wp(1),
    marginTop: hp(0.8),
  },
  heading: {
    fontSize: 24,
  },
  icon: {
    paddingVertical: 13,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  left: {
    // width: wp(20),
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    // width: wp(70),
    marginRight: wp(7.5),
    justifyContent: 'flex-end',
  },
  margin: {
    marginHorizontal: wp(0.3),
  },
});
export default CustomHeader;
