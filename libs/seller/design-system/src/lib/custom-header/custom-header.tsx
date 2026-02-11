import React, { useEffect, useState } from 'react';
import {
  colors,
  CustomPopUp,
  CustomSvg,
  KeyboardItemMetaData,
  Pagination,
  ThemeContext,
  NewSwitchTabs,
  globalStyles,
  SHARED_SVGS,
  Tooltip,
  Hoverable,
} from '@zonofi/shared';
import { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StyleProp,
  ViewStyle,
} from 'react-native';
import CustomSearchBar from '../custom-search-bar/custom-search-bar';
import {
  dispatch,
  getSearchActive,
  getSearchActiveScreen,
  updateSearchActive,
  updateSearchActiveScreen,
  useAppSelector,
  ListInputItemOptions,
  StringInputItemOptions,
  ColumnKey,
  SiftScreenEnum,
  TreeInputItemOptions,
  getToken,
  store,
  updateRefreshTemplateList,
  clearAppliedFilter,
  getIsTemplateListLoading,
  ListInputItemOptionsWithSearch,
} from '@zonofi/seller-rtk-store';
import SwitchTabs from '../switch-tabs/switch-tabs';
import { SmartFilter } from '../smart-filter/smart-filter';
import _ from 'lodash';
import { Z_SVGS } from '../assets';
import { CalendarComponent } from '../date-range-calender-view/date-range-calender-view';
import AddMembersButton from './add-members-button';
import './custom-header.css';
import { ColumnFilter } from '../column-filter/column-filter';
import { DummySmartFilter } from '../smart-filter/dummy-smart-filter';
import { Spinner } from '../loading-spinner/loading-spinner';
import { ZoAvatar } from '@zonofi/zo-components';
import { borderRadius } from '@mui/system';

export type HeaderFeatures =
  | 'action'
  | 'heading'
  | 'tabs'
  | 'newTabs'
  | 'search'
  | 'searchNew'
  | 'filter'
  | 'refresh'
  | 'columns'
  | 'calendar'
  | 'pagination'
  | 'other'
  | 'share'
  | 'add-members'
  | 'break'
  | 'edit'
  | 'msg'
  | 'customComponent'
  | 'allDivisions'
  | 'add'
  | 'text'
  | 'download'
  | 'scheduler'
  | 'newDownload'
  | 'settings';

export type AddMembersContent = { entity: string; onClick: () => void };
interface ListItem {
  id: string;
  name: string;
}
export interface ListItemsDropDown {
  listItems: ListItem[];
  selectedId: string;
  setSelectedId: (id: string) => void;
}
export interface CustomHeaderProps {
  left: HeaderFeatures[];
  right: HeaderFeatures[];
  customHeading?: React.JSX.Element;
  heading?: {
    text: string;
    fontSize?: number;
    styles?: any;
    profilePic?: string;
  };
  subHeading?: { text: string; fontSize?: number; textColor?: string };
  subHeaderRight?: boolean;
  customHeight?: number;
  tabs?: {
    tabContent: any;
    setSelectedTab: (id: number) => void;
    selectedTab: number;
    dropDownTabs?: string[];
    tabHeight?: number;
    selectedDropDown?: string;
    tabStyles?: Record<any, any>;
    tabButtonStyle?: Record<any, any>;
    tabButtonContainerStyles?: Record<any, any>;
    tabTextStyle?: Record<any, any>;
    changeHoverState?: boolean;
  };
  filter?: {
    listInputItemOptions?: ListInputItemOptions[];
    stringInputItemOptions?: StringInputItemOptions[];
    treeInputItemOptions?: TreeInputItemOptions[];
    listInputItemOptionsWithSearch?: ListInputItemOptionsWithSearch[];
    sales?: boolean;
    showInvoiceDateFilter?: boolean;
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
  settings?: {
    onSettingsOpen?: () => void;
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
    showEnterIcon?: boolean;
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
    custom?: React.ReactNode;
    searchKeyboardHandler?: boolean;
    searchActiveScreen?: string;
    width?: any;
    borderColor?: string;
    setIsSearchFocused?: (val: boolean) => void;
    /** Default value for the search input (e.g. invoice product name in Find/Replace) */
    defaultValue?: string;
  };
  middleText?: string;
  share?: JSX.Element;
  extraJSXElements?: React.ReactNode[];
  textJsxElement?: JSX.Element;
  customComponents?: React.ReactNode[];
  iconViewColor?: string;
  iconSize?: number;
  headingStyle?: any;
  addMembersContent?: AddMembersContent;
  extraMessage?: string;
  listItemsDropDownData?: ListItemsDropDown;
  toggleEdit?: () => void;
  editEnable?: boolean;
  download?: {
    onClick: () => any;
  };
  onScheduleOpen?: () => void;
  SiftScreenType?: SiftScreenEnum;
  onAddAction?: () => void;
  actionJsxElement?: JSX.Element;
  customHeaderStyles?: StyleProp<ViewStyle>;
  refreshOnClickEvent?: () => void;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  left,
  right,
  heading,
  subHeading,
  tabs,
  middleText,
  search,
  filter,
  calendar,
  columnsFilter,
  pagination,
  share,
  extraJSXElements,
  customComponents,
  iconViewColor = colors.transparent.color,
  iconSize = 24,
  headingStyle = {},
  addMembersContent,
  extraMessage,
  listItemsDropDownData,
  textJsxElement,
  toggleEdit,
  editEnable,
  download,
  subHeaderRight,
  customHeight,
  onScheduleOpen,
  SiftScreenType,
  customHeading,
  onAddAction,
  actionJsxElement,
  customHeaderStyles,
  refreshOnClickEvent,
  settings = { onSettingsOpen: () => {} },
}) => {
  const isTemplateListLoading = useAppSelector(getIsTemplateListLoading);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const isSearchActive = useAppSelector(getSearchActive);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const [popup, setPopup] = useState({
    active: false,
    id: '',
  });

  const accessToken = getToken(store.getState());

  const getToolTip = (content: JSX.Element, title: string) => (
    <CustomPopUp
      icon={content}
      arrow={true}
      color={'#9399B0'}
      event={'hover'}
      open={popup.active}
      boxShadow={false}
      onOpen={() => {
        setPopup({ id: title, active: true });
      }}
      onClose={() => {
        setPopup({ id: '', active: false });
      }}
      content={
        <span
          style={{
            backgroundColor: '#9399b0',
            color: colors.white.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
            fontWeight: 600,
            paddingLeft: 4,
            paddingRight: 4,
            paddingTop: 1.1,
            paddingBottom: 1.8,
            zIndex: 1000000,
          }}
        >
          {title}
        </span>
      }
      padding={'5px'}
      borderRadius={6}
      border={{
        borderRadius: 6,
      }}
      containerStyles={{ borderRadius: 6, zIndex: 1000000 }}
      arrowStyles={{ marginTop: 4 }}
    />
  );

  const isEditActive =
    popup.active || editEnable || popup.id === 'Edit Categories';

  const features = [
    {
      id: 'heading',
      content: heading ? (
        <View
          style={[
            heading?.styles ? heading?.styles : {},
            subHeaderRight
              ? {
                  gap: 8,
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
              : {},
          ]}
        >
          <div
            className={`heading ${
              heading?.fontSize ? '' : 'custom-header-heading'
            }`}
            id={heading?.fontSize ? undefined : 'custom-header-heading'}
            style={{
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.text.primary,
              display: 'flex',
              gap: '8px',
              ...(heading?.fontSize && {
                fontSize: heading?.fontSize,
              }),
              ...headingStyle,
            }}
          >
            {heading?.profilePic && <ZoAvatar title={heading?.profilePic} />}
            {heading?.text}
          </div>
          {subHeading?.text && (
            <Text
              style={[
                styles.subHeading,
                theme.fontConfig.regular,
                {
                  color: subHeading?.textColor || theme.text.primary,
                  fontSize: subHeading?.fontSize ? subHeading?.fontSize : 14,
                  ...globalStyles.mT3,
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
      id: 'action',
      content: actionJsxElement,
    },
    {
      id: 'add',
      content: (
        <img
          src={SHARED_SVGS.PlusOutline}
          style={{ cursor: 'pointer', height: 18, marginLeft: 8 }}
          alt=""
          onClick={() => {
            onAddAction && onAddAction();
          }}
        />
      ),
    },
    {
      id: 'allDivisions',
      content: tabs ? (
        <SwitchTabs
          tabs={[tabs.selectedDropDown ?? 'All Divisions']}
          selectedTab={tabs.selectedTab}
          setSelectedTab={tabs.setSelectedTab}
          dropDownTabs={tabs.dropDownTabs ?? []}
          listItemsData={listItemsDropDownData}
        />
      ) : null,
    },
    {
      id: 'tabs',
      content: tabs ? (
        <SwitchTabs
          tabs={tabs.tabContent}
          tabStyles={tabs.tabStyles}
          selectedTab={tabs.selectedTab}
          setSelectedTab={tabs.setSelectedTab}
          dropDownTabs={tabs.dropDownTabs ?? []}
          listItemsData={listItemsDropDownData}
        />
      ) : null,
    },
    {
      id: 'newTabs',
      content: tabs ? (
        <NewSwitchTabs
          tabs={tabs.tabContent}
          selectedTab={tabs.selectedTab}
          setSelectedTab={tabs.setSelectedTab}
          tabButtonContainerStyles={tabs.tabButtonContainerStyles}
          tabTextStyle={tabs.tabTextStyle}
          tabButtonStyle={{ ...tabs.tabButtonStyle, height: tabs.tabHeight }}
          changeHoverState={tabs.changeHoverState || null}
        />
      ) : null,
    },
    {
      id: 'search',
      content:
        search && !_.isUndefined(search.custom) ? (
          search.custom
        ) : !isSearchActive ? (
          <Hoverable>
            {(isHovered) => (
              <Tooltip
                title="Search"
                arrow
                open={isHovered}
                disableHoverListener
                disableFocusListener
                disableTouchListener
              >
                <TouchableOpacity
                  style={[
                    {
                      backgroundColor: isHovered ? '#EBF6FD' : 'transparent',
                      borderColor: iconViewColor,
                      borderRadius: 4,
                      padding: 5,
                      justifyContent: 'center',
                      alignItems: 'center',
                      display: 'flex',
                    },
                  ]}
                  onPress={() => {
                    dispatch(updateSearchActive(true));
                    if (search?.searchActiveScreen) {
                      dispatch(
                        updateSearchActiveScreen(search?.searchActiveScreen)
                      );
                    }
                  }}
                >
                  {/* <CustomSvg
                    svg={Z_SVGS.SearchNewComp}
                    width={20}
                    height={20}
                    colors={{ fill: hovered ? '#32A7E8' : 'black' }}
                    style={{ width: 28, height: 28 }}
                  /> */}
                  <Image
                    source={{ uri: Z_SVGS.SearchNewIcon }}
                    style={{
                      width: iconSize,
                      height: iconSize,
                      tintColor: isHovered ? '#32A7E8' : '#262626',
                    }}
                  />
                </TouchableOpacity>
              </Tooltip>
            )}
          </Hoverable>
        ) : null,
    },
    {
      id: 'filter',
      content: filter ? (
        <Hoverable>
          {(hovered) => (
            <Tooltip
              title="Filter"
              arrow
              open={hovered && !highlight}
              disableHoverListener
              disableFocusListener
              disableTouchListener
            >
              <View
                style={{
                  paddingHorizontal: 4,
                }}
              >
                {![
                  SiftScreenEnum.CUSTOMER_SCREEN,
                  SiftScreenEnum.CAMPAIGN_LIST_SCREEN,
                  SiftScreenEnum.PRODUCTS_SCREEN,
                  SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
                  SiftScreenEnum.ORDER_DETAILS_REPORT,
                  SiftScreenEnum.ORDER_LINE_SCREEN,
                  SiftScreenEnum.INVOICE_REPORTS,
                  SiftScreenEnum.PAYMENTS_REPORT,
                  SiftScreenEnum.PAYMENTS_SCREEN,
                  SiftScreenEnum.PRINCIPAL_ORDER_SCREEN,
                  SiftScreenEnum.PRINCIPAL_INVOICE_SCREEN,
                  SiftScreenEnum.SUPPLY_TRACKER,
                  SiftScreenEnum.CAMPAIGN_ATTEMPTS,
                  SiftScreenEnum.PRICE_LIST_SCREEN,
                  SiftScreenEnum.SEARCH_SELECT_PRODCUTS,
                  SiftScreenEnum.PRODUCT_PERFORMANCE_REPORTS,
                  SiftScreenEnum.TYPEBOT_USER_RESPONSES,
                  SiftScreenEnum.TURNOVER_CUSTOMERS,
                  SiftScreenEnum.TURNOVER_SCHEMES,
                  SiftScreenEnum.TURNOVER_SCHEME_DETAILS,
                  SiftScreenEnum.TURNOVER_CUSTOMER_DETAILS,
                  SiftScreenEnum.CUSTOEMER_CONTACT_SELECTION,
                  SiftScreenEnum.TURNOVER_PENDING_INVOICES,
                ].includes(SiftScreenType!) ? (
                  <SmartFilter
                    listInputItemOptions={filter.listInputItemOptions}
                    stringInputItemOptions={filter.stringInputItemOptions}
                    highlight={hovered}
                    // highlight={highlight}
                    setHighlight={setHighlight}
                    salesPage={filter.sales}
                    // baseColor={iconViewColor}
                    baseColor={hovered ? '#EBF6FD' : iconViewColor}
                    iconSize={iconSize}
                    SiftScreenType={SiftScreenType}
                    showInvoiceDateFilter={filter.showInvoiceDateFilter}
                  />
                ) : (
                  <DummySmartFilter
                    listInputItemOptions={filter.listInputItemOptions}
                    stringInputItemOptions={filter.stringInputItemOptions}
                    treeInputItemOptions={filter.treeInputItemOptions}
                    listInputItemOptionsWithSearch={
                      filter.listInputItemOptionsWithSearch
                    }
                    // highlight={hovered}
                    highlight={highlight}
                    setHighlight={setHighlight}
                    salesPage={filter.sales}
                    baseColor={iconViewColor}
                    // baseColor={hovered ? '#EBF6FD' : iconViewColor}
                    iconSize={iconSize}
                    SiftScreenType={SiftScreenType}
                    showInvoiceDateFilter={filter.showInvoiceDateFilter}
                  />
                )}
              </View>
            </Tooltip>
          )}
        </Hoverable>
      ) : null,
    },
    {
      id: 'refresh',
      content: (
        <Tooltip title="Refresh" arrow>
          <span
            style={{ display: 'inline-flex', paddingLeft: 4, paddingRight: 4 }}
          >
            <Hoverable>
              {(hovered) => (
                <TouchableOpacity
                  style={[
                    // {
                    //   ...styles.refresh,
                    // },
                    {
                      // paddingHorizontal: 5,
                      // backgroundColor: iconViewColor,
                      // borderColor: iconViewColor,
                      padding: 5,
                      backgroundColor: hovered ? '#EBF6FD' : 'transparent',
                      borderRadius: 4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                  onPress={() => {
                    dispatch(clearAppliedFilter());
                    dispatch(updateRefreshTemplateList(true));
                    refreshOnClickEvent && refreshOnClickEvent();
                  }}
                >
                  {/* <Image
            source={{ uri: Z_SVGS.Refresh }}
            style={{ width: 20, height: 20 }}
          /> */}
                  {isTemplateListLoading ? (
                    <Spinner
                      color="#32A7E8"
                      size="small"
                      key={'refreshSpinner'}
                    />
                  ) : (
                    <CustomSvg
                      svg={Z_SVGS.Refresh}
                      colors={{ fill: hovered ? '#32A7E8' : '#262626' }}
                      height={24}
                      width={24}
                    />
                  )}
                  {/* <GetString
                  text="Refresh"
                  className="primary-font-regular"
                  fontColor={hovered ? '#32A7E8' : '#000000'}
                  fontSize="16px"
                  style={{ lineHeight: '22px' }}
                /> */}
                </TouchableOpacity>
              )}
            </Hoverable>
          </span>
        </Tooltip>
      ),
    },
    {
      id: 'columns',
      content: columnsFilter ? (
        <div
          style={{
            backgroundColor: iconViewColor,
            borderColor: iconViewColor,
            zIndex: 100,
          }}
        >
          <ColumnFilter
            columns={columnsFilter.columns}
            setColumns={columnsFilter.setColumns}
          />
        </div>
      ) : null,
    },
    {
      id: 'scheduler',
      content: (
        <Tooltip title="View Scheduled Reports">
          <Hoverable>
            {(hovered) => (
              <TouchableOpacity
                onPress={() => {
                  onScheduleOpen && onScheduleOpen();
                }}
              >
                <View
                  style={{
                    height: 32,
                    width: 32,
                    backgroundColor: hovered ? '#E8F4FA' : 'transparent',
                    borderColor: hovered ? '#32A7E8' : 'transparent',
                    borderStyle: 'solid',
                    borderWidth: hovered ? 1 : 0,
                    borderRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.SchedulerIcon}
                    colors={{ fill: hovered ? '#32A7E8' : '#262626' }}
                    height={24}
                    width={24}
                  />
                </View>
              </TouchableOpacity>
            )}
          </Hoverable>
        </Tooltip>
      ),
    },
    // {
    //   id: 'download',
    //   content: (
    //     <Tooltip title="Download History">
    //       <div
    //         onClick={download?.onClick}
    //         style={{
    //           display: 'flex',
    //           padding: 8,
    //           alignItems: 'center',
    //           justifyContent: 'center',
    //         }}
    //       >
    //         <CustomSvg
    //           svg={Z_SVGS.DownloadHistoryIcon}
    //           colors={{}}
    //           height={24}
    //           width={24}
    //         />
    //       </div>
    //     </Tooltip>
    //   ),
    // },
    {
      id: 'download',
      content: (
        <Hoverable>
          {(hovered) => (
            <Tooltip title="Download History">
              <div
                onClick={download?.onClick}
                style={{
                  display: 'flex',
                  padding: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: hovered ? '#EBF6FD' : 'transparent',
                  borderRadius: 4,
                }}
              >
                <CustomSvg
                  svg={Z_SVGS.DownloadHistoryIcon}
                  colors={{ fill: hovered ? '#32A7E8' : '#262626' }}
                  height={24}
                  width={24}
                />
              </div>
            </Tooltip>
          )}
        </Hoverable>
      ),
    },
    {
      id: 'newDownload',
      content: (
        <Hoverable>
          {(hovered) => (
            <Tooltip title="Download">
              <div
                onClick={download?.onClick}
                style={{
                  display: 'flex',
                  padding: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: hovered ? '#EBF6FD' : 'transparent',
                  borderRadius: 4,
                }}
              >
                <img
                  src={SHARED_SVGS.Download}
                  style={{ width: 24, height: 24 }}
                  alt="download"
                />
                {/* <CustomSvg
                  svg={SHARED_SVGS.DownloadIcon}
                  colors={{ fill: hovered ? '#32A7E8' : '#262626' }}
                  height={24}
                  width={24}
                /> */}
              </div>
            </Tooltip>
          )}
        </Hoverable>
      ),
    },
    {
      id: 'settings',
      content: (
        // <Hoverable
        //   style={{
        //     borderRadius: '4px',
        //     display: 'flex',
        //     flexDirection: 'column',
        //     justifyContent: 'center',
        //     alignItems: 'center',
        //     padding: '4px',
        //   }}
        // >
        <Hoverable>
          {(hovered) => (
            <Tooltip title="Settings" arrow>
              <div
                onClick={() =>
                  settings?.onSettingsOpen && settings?.onSettingsOpen()
                }
                style={{
                  display: 'flex',
                  padding: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: hovered ? '#32A7E8' : '#000',
                  background: hovered ? '#EBF6FD' : 'transparent',
                  borderRadius: 4,
                }}
              >
                {/* <SHARED_SVGS.SettingsIconComponent
                width={24}
                height={24}
                color={`${hovered ? '#32A7E8' : ''}`}
                style={hovered ? { backgroundColor: '#EBF6FD' } : {}}
                onClick={() =>
                  settings?.onSettingsOpen && settings?.onSettingsOpen()
                }
              /> */}
                <SHARED_SVGS.SettingsIconComponent width={24} height={24} />
              </div>
            </Tooltip>
          )}
        </Hoverable>
      ),
    },
    {
      id: 'edit',
      content: getToolTip(
        <div
          style={{
            height: 38,
            marginRight: 2,
            width: 38,
            borderRadius: 5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: isEditActive ? 1.2 : 0,
            ...(isEditActive ? { borderStyle: 'solid' } : {}),
            backgroundColor: isEditActive ? '#e8f4fb' : 'transparent',
            borderColor: isEditActive ? '#78c4ef' : 'transparent',
          }}
          onClick={() => toggleEdit && toggleEdit()}
        >
          <CustomSvg
            svg={Z_SVGS.PencilLarge}
            colors={{
              fill: isEditActive ? '#33A7E8' : '#8691a3',
            }}
            height={25}
            width={25}
          />
        </div>,
        'Edit Categories'
      ),
    },
    {
      id: 'calendar',
      content: calendar ? (
        <div style={{ paddingRight: 4, paddingLeft: 4 }}>
          <CalendarComponent
            iconViewColor={iconViewColor}
            calendar={calendar}
            iconSize={iconSize}
          />
        </div>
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
    {
      id: 'other',
      content: extraJSXElements,
    },
    { id: 'text', content: textJsxElement },
    {
      id: 'share',
      content: share ? (
        <TouchableOpacity>
          <CustomPopUp
            event={'click'}
            arrow={false}
            position={['bottom right']}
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
                  height={20}
                  width={20}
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
        </TouchableOpacity>
      ) : null,
    },
    {
      id: 'add-members',
      content: addMembersContent ? (
        <AddMembersButton addMembersContent={addMembersContent} />
      ) : null,
    },
    {
      id: 'customComponent',
      content: customComponents,
    },
    {
      id: 'break',
      content: (
        <div
          style={{
            width: 2,
            height: 20,
            backgroundColor: theme.filter.divider,
            marginLeft: 8,
            marginRight: 8,
            display: 'inline-block',
          }}
        />
      ),
    },
    {
      id: 'msg',
      content: (
        <Text
          style={{
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
          }}
        >
          {extraMessage}
        </Text>
      ),
    },
  ];

  const containerHeight =
    subHeading && !subHeaderRight ? (customHeight ?? 100) : 60;

  //   useEffect(() => {
  //     pagination?.setPageNo(tabs?.selectedTab || 0 + 1);
  //   }, [tabs?.selectedTab]);

  return (
    <View
      style={{
        ...styles.container,
        ...{
          height: containerHeight,
        },
        ...StyleSheet.flatten(customHeaderStyles),
      }}
    >
      <View
        style={{
          ...styles.left,
          ...(search?.width &&
          isSearchActive &&
          activeSearchScreen === search.searchActiveScreen
            ? { justifyContent: 'space-between', alignItems: 'center' }
            : {}),
        }}
      >
        {search &&
        !search.custom &&
        (activeSearchScreen === search.searchActiveScreen ||
          activeSearchScreen === '') &&
        isSearchActive ? (
          <>
            {search?.width &&
              left?.map((x, i) => {
                return customHeading ? (
                  customHeading
                ) : (
                  <React.Fragment key={i}>
                    {features.find((item) => item.id === x)?.content}
                  </React.Fragment>
                );
              })}
            <CustomSearchBar
              data={search.searchData}
              handleKeyEnter={search.handleKeyEnter}
              renderSearchCard={search.renderSearchCard}
              showSearchCard={search.showSearchCard}
              viewColor={iconViewColor}
              showEnterIcon={search?.showEnterIcon}
              placeholderText={search?.placeholderText}
              key={heading?.text ?? ''}
              onCancelSearch={search.onCancelSearch}
              isLoading={search?.isLoading}
              multipleKeys={search?.multipleKeys}
              searchKeyboardHandler={search?.searchKeyboardHandler}
              iconSize={iconSize}
              containerWidth={search?.width}
              borderColor={search?.borderColor}
              setIsSearchFocused={search?.setIsSearchFocused}
              defaultValue={search?.defaultValue}
            />
          </>
        ) : customHeading ? (
          customHeading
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
      {middleText ? (
        <View style={{ width: 600, ...theme.fontConfig.semiBold }}>
          {middleText}
        </View>
      ) : null}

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
    // @ts-ignore
    maxWidth: '110vw',
    paddingVertical: 5,
    width: '100%',
    // zIndex: 100,
  },
  heading: {
    marginRight: 10,
    marginLeft: 12,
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
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    // @ts-ignore
    cursor: 'pointer',
    marginLeft: 12,
  },
  margin: {
    marginHorizontal: 6,
  },
  toolTip: {
    height: 38,
    marginRight: 2,
    width: 38,
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CustomHeader;
