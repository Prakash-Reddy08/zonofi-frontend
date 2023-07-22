import React, { useCallback, useEffect, useState } from 'react';
import {
  colors,
  ColumnFilter,
  ColumnKey,
  CustomPopUp,
  Pagination,
  ThemeContext,
  useKeyPress,
} from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CustomSearchBar, { KeyboardItemMetaData } from '../custom-search-bar/custom-search-bar';
import {
  dispatch,
  getSearchActive,
  ListInputItemOptions,
  StringInputItemOptions,
  updateSearchActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import SwitchTabs from '../switch-tabs/switch-tabs';
import { SmartFilter } from '../smart-filter/smart-filter';
import DateRangeCalendar from '../data-range-calendar/data-range-calendar';

export interface CustomHeaderProps {
  left: string[];
  right: string[];
  heading?: { text: string; fontSize?: number };
  tabs?: {
    tabContent: string[];
    setSelectedTab: (id: number) => void;
    selectedTab: number;
  };
  filter?: {
    listInputItemOptions?: ListInputItemOptions[];
    stringInputItemOptions?: StringInputItemOptions[];
    sales?: boolean;
  };
  columnsFilter?: {
    columns: any[];
    setColumns?: (val: { key: ColumnKey; value: boolean }) => void;
  };
  calendar?: {
    open: boolean;
    setOpen: (state: boolean) => void;
    dateSelectionRange: { startDate: Date; endDate: Date };
    setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  };
  pagination?: {
    startRecord: number;
    endRecord: number;
    totalRecords: number;
    pageNo: number;
    setPageNo: (value: number) => void;
    lastPage: number;
    setPageSize?: (value: number) => void;
    pageSize?: number;
  };
  search?: {
    searchData?: any[];
    handleKeyEnter: () => void;
    renderSearchCard?: (item: any, search: string, keyboardItemMetaData?: KeyboardItemMetaData) => JSX.Element;
    showSearchCard?: boolean;
    onCancelSearch?: () => void;
    isLoading?:boolean
  };
  extraJSXElements?: React.ReactChild[];
  iconViewColor?: string;
  placeholderText?: string;
  headerType?: string;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  left,
  right,
  heading,
  tabs,
  search,
  filter,
  calendar,
  columnsFilter,
  pagination,
  extraJSXElements,
  iconViewColor = colors.transparent.color,
  placeholderText,
  headerType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);
  const isSearchActive = useAppSelector(getSearchActive);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.altKey && event.key === 's') {
      event.preventDefault();
      dispatch(updateSearchActive(true));
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const features = [
    {
      id: 'heading',
      content: heading ? (
        <Text
          style={[
            styles.heading,
            {
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: theme.text.primary,
              fontSize: heading.fontSize ?? 24,
            },
          ]}
        >
          {heading.text}
        </Text>
      ) : null,
    },
    {
      id: 'tabs',
      content: tabs ? (
        <SwitchTabs
          tabs={tabs.tabContent}
          selectedTab={tabs.selectedTab}
          setSelectedTab={tabs.setSelectedTab}
        />
      ) : null,
    },
    {
      id: 'search',
      content:
        search && !isSearchActive ? (
          <TouchableOpacity
            style={[
              styles.icon,
              styles.margin,
              {
                backgroundColor: iconViewColor,
                borderColor: iconViewColor,
              },
            ]}
            onPress={() => dispatch(updateSearchActive(true))}
          >
            <Icon
              name="search"
              type="feather"
              size={20}
              color={colors.gray.primary}
            />
          </TouchableOpacity>
        ) : null,
    },
    {
      id: 'filter',
      content: filter ? (
        <View style={styles.margin}>
          <SmartFilter
            listInputItemOptions={filter.listInputItemOptions}
            stringInputItemOptions={filter.stringInputItemOptions}
            highlight={highlight}
            setHighlight={setHighlight}
            salesPage={filter.sales}
            baseColor={iconViewColor}
          />
        </View>
      ) : null,
    },
    {
      id: 'columns',
      content: columnsFilter ? (
        <View
          style={[
            styles.icon,
            styles.margin,
            {
              backgroundColor: iconViewColor,
              borderColor: iconViewColor,
            },
          ]}
        >
          <ColumnFilter
            columns={columnsFilter.columns}
            setColumns={columnsFilter.setColumns}
          />
        </View>
      ) : null,
    },
    {
      id: 'calendar',
      content: calendar ? (
        <CustomPopUp
          icon={
            <View
              style={[
                styles.icon,
                styles.margin,
                {
                  backgroundColor: iconViewColor,
                  borderColor: iconViewColor,
                },
              ]}
            >
              <Icon
                type={'antdesign'}
                name={'calendar'}
                size={16}
                color={theme.filter.text}
              />
            </View>
          }
          event="click"
          arrow={false}
          onOpen={() => calendar.setOpen(true)}
          onClose={() => calendar.setOpen(false)}
          content={
            calendar.open ? (
              <DateRangeCalendar
                closeDialog={() => calendar.setOpen(false)}
                startDate={calendar.dateSelectionRange?.startDate}
                endDate={calendar.dateSelectionRange?.endDate}
                setDateSelectionRange={calendar.setDateSelectionRange}
              />
            ) : undefined
          }
        />
      ) : null,
    },
    {
      id: 'pagination',
      content: pagination ? (
        <View
          style={[
            styles.icon,
            styles.margin,
            {
              backgroundColor: iconViewColor,
              borderColor: iconViewColor,
            },
          ]}
        >
          <Pagination
            startRecord={pagination.startRecord}
            endRecord={pagination.endRecord}
            totalRecords={pagination.totalRecords}
            pageNo={pagination.pageNo}
            lastPage={pagination.lastPage}
            setPageNo={pagination.setPageNo}
            enable={true}
            setPageSize={pagination.setPageSize}
            pageSize={pagination.pageSize}
          />
        </View>
      ) : null,
    },
    { id: 'other', content: extraJSXElements },
    {
      id: 'break',
      content: (
        <View
          style={{
            width: 2,
            height: hp(2.8),
            backgroundColor: theme.filter.divider,
            marginLeft: 7,
            marginRight: 14,
          }}
        />
      ),
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {search && isSearchActive ? (
          <CustomSearchBar
            data={search.searchData}
            handleKeyEnter={search.handleKeyEnter}
            renderSearchCard={search.renderSearchCard}
            showSearchCard={search.showSearchCard}
            viewColor={iconViewColor}
            placeholderText={placeholderText}
            title={heading?.text ?? ''}
            key={heading?.text ?? ''}
            headerType={headerType}
            onCancelSearch={search.onCancelSearch}
            isLoading={search?.isLoading}
          />
        ) : (
          left?.map((x) => {
            return <>{features.find((item) => item.id === x)?.content}</>;
          })
        )}
      </View>
      <View style={styles.right}>
        {right?.map((x) => {
          return <>{features.find((item) => item.id === x)?.content}</>;
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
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
    paddingVertical: 9,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
  left: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    flex: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  margin: {
    marginHorizontal: 7,
  },
});

export default CustomHeader;
