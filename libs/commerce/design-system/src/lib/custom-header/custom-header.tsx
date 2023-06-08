import React, { useState } from 'react';
import { colors, Pagination, ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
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
import moment from 'moment';
// import { UpdateProps } from '@zonofi/seller-rtk-store';
import {
  dispatch,
  getSearchActive,
  UpdateProps,
  updateSearchActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '../assets';
/* eslint-disable-next-line */

interface DateSelect {
  startDate: string | Date;
  endDate: string | Date;
}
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
  dateSelectionRange?: { startDate: Date; endDate: Date };
  setDateSelectionRange?: (val: { startDate: Date; endDate: Date }) => void;
  setIsSearched?: (value: boolean) => void;
  setIsOpen?: (state: boolean) => void;
  isOpen?: boolean;
  handleKeyEnter?: () => void;
  handleSearch?: (value: boolean) => void;
  pageDetails?: number;
  isSearched?: boolean;
  renderSearchCard?: (item: any, search: string) => JSX.Element;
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
  isOpen,
  handleKeyEnter,
  handleSearch,
  pageDetails,
  isSearched,
  renderSearchCard,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [search, setSearch] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const getSearch = useAppSelector(getSearchActive);

  React.useEffect(() => {
    handleSearch && handleSearch(search);
  }, [search]);

  return (
    // <View>
    <View
      style={[
        styles.container,
        {
          // minHeight: totalRecords > 0 ? '' : hp(6),
          // backgroundColor: 'white',
        },
      ]}
    >
      {!getSearch ? (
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
                    // backgroundColor: theme.filter.header,
                  },
                ]}
              >
                {/* <Icon
                  name={'search'}
                  type={'feather'}
                  size={16}
                  color={theme.filter.text}
                  onPress={() => {
                    setSearch(!search);
                    dispatch(updateSearchActive(true));
                  }}
                /> */}
                <TouchableOpacity
                  onPress={() => {
                    setSearch(!search);
                    dispatch(updateSearchActive(true));
                  }}
                >
                  <Icon
                    name="search"
                    type="feather"
                    size={20}
                    color={theme.input.placeHolder}
                  />
                </TouchableOpacity>
              </View>
            )}
            {includeFilter && (
              <View style={styles.margin}>
                <SmartFilter
                  listInputItemOptions={listInputItemOptions}
                  stringInputItemOptions={stringInputItemOptions}
                  highlight={highlight}
                  setHighlight={setHighlight}
                  icon={
                    theme.enableEdit ? (
                      <View style={{marginTop: 3, marginLeft: 3}}>
                        {highlight
                          ? SVGS.FilterIcon({ color: colors.manatee.color })
                          : SVGS.FilterIcon()
                        }
                      </View>
                    ) : highlight ? (
                      <img src={SVGS.FilterBlue} alt="" />
                    ) : (
                      <img src={SVGS.Filters} alt="" />
                    )
                  }
                  salesPage={sales}
                />
              </View>
            )}
            {includeCalendar && (
              <View style={[styles.icon, styles.margin]}>
                <Icon
                  type={'antdesign'}
                  name={'calendar'}
                  size={16}
                  color={theme.filter.text}
                  onPress={() => {
                    setIsOpen && setIsOpen(!isOpen);
                  }}
                />
                {!_.isUndefined(isOpen) && isOpen && (
                  <DateRangeCalendar
                    closeDialog={() => {
                      setIsOpen && setIsOpen(false);
                    }}
                    startDate={dateSelectionRange?.startDate ?? new Date()}
                    endDate={dateSelectionRange?.endDate ?? new Date()}
                    setDateSelectionRange={setDateSelectionRange}
                  />
                )}
              </View>
            )}
            {totalRecords > 0 && (
              <View
                style={{
                  width: 2,
                  height: hp(2.8),
                  backgroundColor: theme.filter.divider,
                  marginLeft: 7,
                  marginRight: 14,
                }}
              ></View>
            )}
            {includePagination && (
              <View
              // style={styles.margin}
              >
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
                  pageDetails={pageDetails}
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
              handleKeyEnter={handleKeyEnter ? handleKeyEnter : () => {}}
              isSearched={isSearched}
              renderSearchCard={renderSearchCard}
            />
          </View>
          <View style={styles.right}>
            {includeFilter && (
              <View style={styles.margin}>
                <SmartFilter
                  listInputItemOptions={listInputItemOptions}
                  stringInputItemOptions={stringInputItemOptions}
                  salesPage={sales}
                  icon={
                    theme.enableEdit ? (
                      <View style={{marginTop: 3, marginLeft: 3}}>
                        {highlight
                          ? SVGS.FilterIcon({ color: colors.manatee.color })
                          : SVGS.FilterIcon()
                        }
                      </View>
                    ) : highlight ? (
                      <img src={SVGS.FilterBlue} alt="" />
                    ) : (
                      <img src={SVGS.Filters} alt="" />
                    )
                  }
                />
              </View>
            )}
            {totalRecords > 0 && (
              <View
                style={{
                  width: 2,
                  height: hp(2.8),
                  backgroundColor: theme.filter.divider,
                  marginLeft: 7,
                  marginRight: 14,
                }}
              ></View>
            )}
            {includePagination && (
              <View style={{ marginLeft: 18 }}>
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
                  pageDetails={pageDetails}
                />
              </View>
            )}
          </View>
        </>
      )}
    </View>
    // <View
    //   style={{
    //     borderWidth: 1,
    //     borderColor: theme.table.highlight,
    //     backgroundColor: theme.table.highlight,
    //     marginHorizontal: 10,
    //     // marginLeft: 10,
    //     // marginRight: 10,
    //   }}
    // ></View>
    // </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems: 'center',
    // paddingLeft: 18,
    // borderTopLeftRadius: 4,
    // borderTopRightRadius: 4,
    height: 50,
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems: 'center',
    // paddingLeft: 18,
    // borderTopLeftRadius: 4,
    // borderTopRightRadius: 4,

    // width: wp(98),
    // width: wp(98.5),
    // width: '94vw',
    // marginHorizontal: wp(1),
    // marginHorizontal: 10,

    // marginTop: hp(0.8),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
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
    // marginRight: wp(7.5),
    justifyContent: 'flex-end',
  },
  margin: {
    // marginHorizontal: wp(0.3),
    marginHorizontal: 7,
  },
});
export default CustomHeader;
