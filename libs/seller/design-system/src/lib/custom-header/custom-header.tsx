import React, { useState } from 'react';
import {
  colors,
  ColumnFilter,
  ColumnKey,
  CustomSvg,
  CustomPopUp,
  KeyboardItemMetaData,
  Pagination,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CustomSearchBar from '../custom-search-bar/custom-search-bar';
import {
  dispatch,
  getSearchActive,
  getSearchActiveScreen,
  ListInputItemOptions,
  StringInputItemOptions,
  updateSearchActive,
  updateSearchActiveScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import SwitchTabs from '../switch-tabs/switch-tabs';
import { SmartFilter } from '../smart-filter/smart-filter';
import _ from 'lodash';
import { Z_SVGS } from '../assets';
import { CalendarComponent } from '../date-range-calender-view/date-range-calender-view';
import { Hoverable } from 'react-native-web-hover';

export type HeaderFeatures =
  | 'heading'
  | 'tabs'
  | 'search'
  | 'filter'
  | 'columns'
  | 'calendar'
  | 'pagination'
  | 'other'
  | 'share'
  | 'break'
  | 'edit';

export interface CustomHeaderProps {
  left: HeaderFeatures[];
  right: HeaderFeatures[];
  heading?: { text: string; fontSize?: number };
  subHeading?: { text: string; fontSize?: number };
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
    handleKeyEnter?: () => void;
    renderSearchCard?: (
      item: any,
      search: string,
      keyboardItemMetaData?: KeyboardItemMetaData
    ) => JSX.Element;
    showSearchCard?: boolean;
    onCancelSearch?: () => void;
    isLoading?: boolean;
    placeholderText?: string;
    multipleKeys?: boolean;
    custom?: React.ReactChild;
    searchKeyboardHandler?: boolean;
    searchActiveScreen?: string;
  };
  share?: JSX.Element;
  extraJSXElements?: React.ReactChild[];
  iconViewColor?: string;
  edit?: {
    editText?: string;
    isEdit?: (val: boolean) => void;
  };
  iconSize?: number;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  left,
  right,
  heading,
  subHeading,
  tabs,
  search,
  filter,
  calendar,
  columnsFilter,
  pagination,
  share,
  extraJSXElements,
  iconViewColor = colors.transparent.color,
  edit,
  iconSize = 30,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const isSearchActive = useAppSelector(getSearchActive);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);

  const features = [
    {
      id: 'heading',
      content: heading ? (
        <View>
          <Text
            style={[
              styles.heading,
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: theme.text.primary,
                fontSize: heading.fontSize ?? 20,
              },
            ]}
          >
            {heading.text}
          </Text>
          {subHeading?.text ?? (
            <Text
              style={[
                styles.subHeading,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  fontSize: 14,
                },
              ]}
            >
              {subHeading?.text}
            </Text>
          )}
        </View>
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
        search && !_.isUndefined(search.custom) ? (
          search.custom
        ) : !isSearchActive ? (
          <TouchableOpacity
            style={[
              {
                paddingHorizontal: 5,
                backgroundColor: iconViewColor,
                borderColor: iconViewColor,
              },
            ]}
            onPress={() => {
              dispatch(updateSearchActive(true));
              if (search?.searchActiveScreen) {
                dispatch(updateSearchActiveScreen(search?.searchActiveScreen));
              }
            }}
          >
            <Image
              source={{ uri: Z_SVGS.SearchNew }}
              style={{ width: iconSize, height: iconSize }}
            />
          </TouchableOpacity>
        ) : null,
    },
    {
      id: 'filter',
      content: filter ? (
        <View
          style={{
            paddingHorizontal: 5,
          }}
        >
          <SmartFilter
            listInputItemOptions={filter.listInputItemOptions}
            stringInputItemOptions={filter.stringInputItemOptions}
            highlight={highlight}
            setHighlight={setHighlight}
            salesPage={filter.sales}
            baseColor={iconViewColor}
            iconSize={iconSize}
          />
        </View>
      ) : null,
    },
    {
      id: 'edit',
      content: edit?.editText ? (
        <TouchableOpacity
          onPress={() => edit?.isEdit && edit?.isEdit(true)}
          style={{
            flexDirection: 'row',
            backgroundColor: colors.steelBlue.color,
            alignItems: 'center',
            justifyContent: 'center',
            width: 150,
            height: 38,
            marginHorizontal: 10,
            marginRight: 12,
            borderRadius: 4,
          }}
        >
          <CustomSvg
            svg={Z_SVGS.CreateIcon}
            colors={{ fill: colors.white.color }}
          />
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: 16,
              color: colors.white.color,
              lineHeight: 21,
              marginLeft: 8,
            }}
          >
            {edit?.editText}
          </Text>
        </TouchableOpacity>
      ) : null,
    },
    {
      id: 'columns',
      content: columnsFilter ? (
        <View
          style={[
            {
              backgroundColor: iconViewColor,
              borderColor: iconViewColor,
            },
          ]}
        >
          <ColumnFilter
            columns={columnsFilter.columns}
            setColumns={columnsFilter.setColumns}
            iconSize={iconSize}
          />
        </View>
      ) : null,
    },
    {
      id: 'calendar',
      content: calendar ? (
        <CalendarComponent
          iconViewColor={iconViewColor}
          calendar={calendar}
          iconSize={iconSize}
        />
      ) : null,
    },
    {
      id: 'pagination',
      content: pagination ? (
        <View
          style={[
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
      id: 'share',
      content: share ? (
        <CustomPopUp
          event={'click'}
          arrow={false}
          icon={
            <View
              style={[
                {
                  paddingHorizontal: 5,
                  backgroundColor: iconViewColor,
                  borderColor: iconViewColor,
                },
              ]}
            >
              <CustomSvg
                svg={Z_SVGS.ShareGrey}
                height={iconSize}
                width={iconSize}
                colors={{
                  stroke: shareOpen
                    ? theme.filter.highlight
                    : theme.filter.text,
                }}
              />
            </View>
          }
          onOpen={() => setShareOpen(true)}
          onClose={() => setShareOpen(false)}
          content={share}
        />
      ) : null,
    },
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

  const containerHeight = subHeading ? '100' : '50';

  return (
    <View style={{ ...styles.container, ...{ height: containerHeight } }}>
      <View style={styles.left}>
        {search &&
        !search.custom &&
        (activeSearchScreen === search.searchActiveScreen ||
          activeSearchScreen === '') &&
        isSearchActive ? (
          <CustomSearchBar
            data={search.searchData}
            handleKeyEnter={search.handleKeyEnter}
            renderSearchCard={search.renderSearchCard}
            showSearchCard={search.showSearchCard}
            viewColor={iconViewColor}
            placeholderText={search?.placeholderText}
            key={heading?.text ?? ''}
            onCancelSearch={search.onCancelSearch}
            isLoading={search?.isLoading}
            multipleKeys={search?.multipleKeys}
            searchKeyboardHandler={search?.searchKeyboardHandler}
          />
        ) : (
          left?.map((x, i) => {
            return (
              <React.Fragment key={i}>
                {features.find((item) => item.id === x)?.content}
              </React.Fragment>
            );
          })
        )}
      </View>
      <View style={styles.right}>
        {right?.map((x, i) => {
          return (
            <React.Fragment key={i}>
              {features.find((item) => item.id === x)?.content}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    marginRight: 10,
  },
  subHeading: {
    fontSize: 16,
    marginRight: 10,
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
    marginHorizontal: 6,
  },
});

export default CustomHeader;
