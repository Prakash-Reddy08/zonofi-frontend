import React, { useContext, useRef, useState, useEffect } from 'react';
import Popup from 'reactjs-popup';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
  Button,
  NewSwitchTabs,
  globalStyles,
} from '@zonofi/shared';

import _ from 'lodash';
import './custom-filters.scss';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  addListInputItems,
  addStringInputItems,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  updateAppliedFilters,
  updateListInputItem,
  updateStringInputItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomSwitchTabs } from '../custom-switch-tabs/custom-switch-tabs';
import { multiSectionDigitalClockClasses } from '@mui/x-date-pickers';

export interface CustomFilterOption {
  id: string;
  text: string;
  imgUrl?: string;
  subText?: string;
}

interface TabItems {
  tabIds: string[];
  tabName: string;
  tabIcon?: string;
}

interface Tabs {
  tabItems: TabItems[];
}
export interface CustomTextInputItems {
  key: StringInputItemOptions;
  label: string;
  placeholderText: string;
}

export interface CustomListInputItems {
  key: ListInputItemOptions;
  showDropdown: boolean;
  expanded?: boolean;
  label?: string;
  multiSelection?: boolean;
  textWithImage?: boolean;
  options: CustomFilterOption[];
  secondaryOptionsHeader?: string;
  secondaryOptions?: CustomFilterOption[];
}

export interface CustomTabContent {
  tabId: string;
  content: React.ReactNode;
}

interface CustomFiltersProps {
  listInputItems: CustomListInputItems[];
  textInputItems?: CustomTextInputItems[];
  tabs?: Tabs;
  customTabContent?: CustomTabContent[];
}

interface SearchInputs {
  [x: string]: string;
}
interface expandedListInput {
  [x: string]: boolean;
}

interface SelectedListInputItems {
  key: ListInputItemOptions;
  value: {
    id: string;
    value: string;
    selected: boolean;
  }[];
}

export const CustomFilters: React.FC<CustomFiltersProps> = ({
  listInputItems,
  tabs,
  textInputItems,
  customTabContent,
}) => {
  const [highlight, setHighlight] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchInputs, setSearchInputs] = useState<SearchInputs>();
  const [ids, setIds] = useState<string[]>([]);
  const [expandedListInputs, setExpandedListInputs] =
    useState<expandedListInput>();
  const theme = useContext(ThemeContext).theme;
  const ref = useRef() as any;
  const scrolldivRef = useRef() as any;
  const [selectedListInputItems, setSelectedListInputItems] = useState<
    SelectedListInputItems[]
  >([]);
  const [selectedTabIds, setSelectedTabIds] = useState<string[]>(
    tabs?.tabItems?.[0]?.tabIds ?? []
  );
  const appliedFilters = useAppSelector(getAppliedFilters);

  const setInitializer = () => {
    let searchInputsData: SearchInputs = {};
    textInputItems?.forEach((item) => {
      searchInputsData = {
        ...searchInputsData,
        [item?.key]: '',
      };
    });

    searchInputsData &&
      Object?.keys(searchInputsData)?.map((key) => {
        dispatch(
          addStringInputItems({
            key: key,
            value: '',
          })
        );
      });
    setSearchInputs(searchInputsData);
    let expandedListInputsData: expandedListInput = {};
    listInputItems?.forEach((item) => {
      if (item?.expanded) {
        expandedListInputsData = {
          ...expandedListInputsData,
          [item?.key]: true,
        };
      } else {
        expandedListInputsData = {
          ...expandedListInputsData,
          [item?.key]: false,
        };
      }
    });
    setExpandedListInputs(expandedListInputsData);
    let listInputItemsData = listInputItems?.map((x) => ({
      key: x?.key,
      value: x?.secondaryOptions
        ? [...x?.options, ...x?.secondaryOptions]?.map((y) => ({
            id: y?.id,
            value: y?.text,
            selected: false,
          }))
        : x?.options?.map((z) => ({
            id: z?.id,
            value: z?.text,
            selected: false,
          })),
    }));
    listInputItemsData = listInputItemsData?.map((data) => {
      if (appliedFilters?.listInputItem?.[data?.key]) {
        data.value = appliedFilters?.listInputItem?.[data?.key];
      }
      dispatch(
        addListInputItems({
          inputItems: appliedFilters?.listInputItem?.[data?.key] ?? data?.value,
          key: data?.key,
        })
      );
      return data;
    });
    setSelectedListInputItems(listInputItemsData);
  };
  console.log(selectedListInputItems, 'debug hoga 2');

  useEffect(() => {
    setInitializer();
  }, [listInputItems]);

  useEffect(() => {
    const listIds = selectedListInputItems?.map((x) => x?.key) ?? [];
    const keys = searchInputs ? Object.keys(searchInputs) : [];
    setIds([...listIds, ...keys]);
  }, [selectedListInputItems, selectedListInputItems]);

  const renderListItem = (
    option: CustomFilterOption,
    key: ListInputItemOptions,
    textWithImage: boolean,
    multiSelection: boolean
  ) => {
    const isOptionIncludes = selectedListInputItems
      ?.find((x) => x?.key === key)
      ?.value?.find((y) => y?.id === option?.id)?.selected;
    const updateFilter = () => {
      const newSelectedListInputItems = selectedListInputItems?.map((x) => {
        if (x?.key === key) {
          const newValues = x?.value?.map((valueItem) => {
            if (valueItem?.id === option?.id && valueItem?.selected) {
              return { ...valueItem, selected: false };
            } else if (valueItem?.id === option?.id) {
              return { ...valueItem, selected: true };
            } else {
              return multiSelection
                ? valueItem
                : { ...valueItem, selected: false };
            }
          });
          return {
            ...x,
            value: newValues,
          };
        }
        return x;
      });
      setSelectedListInputItems(newSelectedListInputItems);
    };

    return (
      <div className="custom-filters-list-item" onClick={() => updateFilter()}>
        {isOptionIncludes ? (
          <img
            src={SHARED_SVGS.CheckBoxZonoBlue}
            style={{
              paddingRight: 4,
              marginLeft: 4,
              height: 18,
              width: 18,
            }}
          />
        ) : (
          <img
            src={SHARED_SVGS.CheckBoxDefault}
            style={{
              paddingRight: 4,
              marginLeft: 4,
              height: 18,
              width: 18,
            }}
          />
        )}
        {textWithImage ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                marginLeft: 4,
                marginRight: 4,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <img
                src={option.imgUrl}
                alt=""
                style={{ height: 20, width: 20 }}
              />
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: '#242b35',
                marginRight: 4,
              }}
            >
              {option?.text ?? '-'}
            </div>
          </div>
        ) : (
          <div
            style={{
              ...theme.fontConfig.regular,
              fontSize: 14,
              marginLeft: 8,
            }}
          >
            {option?.text ?? '-'}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="custom-filters-root">
      <Popup
        ref={ref}
        trigger={
          <div
            style={{
              borderRadius: 6,
              marginTop: 4,
              borderWidth: 1,
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.FilterNew}
              height={25}
              width={25}
              colors={{
                fill: highlight ? theme.filter.highlight : theme.filter.text,
              }}
            />
          </div>
        }
        on={['click']}
        position={['bottom left', 'bottom right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.filter.header }}
        onOpen={() => {
          setOpen && setOpen(true);
          !_.isUndefined(setHighlight) && setHighlight(true);
        }}
        onClose={() => {
          setTimeout(() => {
            setOpen && setOpen(false);
          }, 140);
          !_.isUndefined(setHighlight) && setHighlight(false);
        }}
        open={open}
        contentStyle={{
          zIndex: 150000,
          boxShadow: '0px 2px 4px #00000014',
        }}
      >
        <div className="custom-filters-popup-container">
          <div className="customer-filters-top-container">
            <div className="custom-filters-popup-header-container">
              <div
                style={theme.fontConfig.bold}
                className="custom-filters-popup-header-text"
              >
                FILTERS
              </div>
            </div>

            <div style={{ ...globalStyles.displayFlex }}>
              {tabs && (
                <CustomSwitchTabs
                  tabs={tabs?.tabItems}
                  selectedTabIds={selectedTabIds}
                  setSelectedTabIds={setSelectedTabIds}
                />
              )}

              <div
                style={{ width: '100%', maxHeight: 252, overflow: 'scroll' }}
              >
                {customTabContent?.map(
                  (customContent) =>
                    selectedTabIds?.includes(customContent.tabId) && (
                      <div
                        key={customContent.tabId}
                        style={{ padding: '12px' }}
                      >
                        {customContent.content}
                      </div>
                    )
                )}
                {textInputItems?.map(
                  (item) =>
                    selectedTabIds?.includes(item?.key) && (
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div
                          style={{
                            ...theme.fontConfig.regular,
                            fontSize: 14,
                            color: '#242b35',
                            marginLeft: 16,
                            lineHeight: '16px',
                            marginTop: 12,
                          }}
                        >
                          {item?.label ?? ''}
                        </div>
                        <div
                          style={{
                            marginLeft: 15,
                            marginRight: 15,
                            marginTop: 7,
                            display: 'flex',
                          }}
                        >
                          <div
                            style={{
                              border: '1px solid #D9D9D9',
                              width: '100%',
                              borderRadius: 6,
                              borderWidth: 1,
                              padding: 5,
                              display: 'flex',
                              alignItems: 'center',
                              height: 30,
                            }}
                          >
                            <img
                              src={SHARED_SVGS.searchIcon}
                              style={{ width: 26, height: 26 }}
                            />
                            <input
                              style={{
                                width: '100%',
                                border: 'none',
                                color: theme.text.primary,
                                ...theme.fontConfig.semiBold,
                              }}
                              value={
                                searchInputs ? searchInputs[item?.key] : ''
                              }
                              onChange={(e) => {
                                setSearchInputs({
                                  ...searchInputs,
                                  [item?.key]: e?.target?.value,
                                });
                              }}
                              placeholder={item.placeholderText}
                              // placeholderTextColor={'#BFC0C2'}
                            />
                          </div>
                        </div>
                      </div>
                    )
                )}
                {listInputItems?.map(
                  (listInputItem) =>
                    selectedTabIds?.includes(listInputItem?.key) && (
                      <>
                        {listInputItem?.showDropdown && (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              cursor:
                                expandedListInputs &&
                                expandedListInputs[listInputItem.key]
                                  ? 'pointer'
                                  : 'default',
                            }}
                            onClick={() => {
                              if (
                                expandedListInputs &&
                                expandedListInputs[listInputItem.key]
                              ) {
                                setExpandedListInputs({
                                  ...expandedListInputs,
                                  [listInputItem.key]: false,
                                });
                              }
                            }}
                          >
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                fontSize: 14,
                                color: '#242b35',
                                lineHeight: '24px',
                                marginTop: 12,
                                marginLeft: 16,
                              }}
                            >
                              {listInputItem?.label}
                            </div>

                            {expandedListInputs &&
                              expandedListInputs[listInputItem.key] && (
                                <img
                                  src={SHARED_SVGS.ArrowUpNew}
                                  alt=""
                                  style={{
                                    height: 20,
                                    width: 20,
                                    marginRight: 20,
                                    marginTop: 10,
                                  }}
                                />
                              )}
                          </div>
                        )}
                        {listInputItem?.showDropdown &&
                          !(
                            expandedListInputs &&
                            expandedListInputs[listInputItem.key]
                          ) && (
                            <div
                              style={{
                                border: '1px solid #D9D9D9',
                                borderRadius: 6,
                                borderWidth: 1,
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                display: 'flex',
                                height: 40,
                                marginLeft: 15,
                                marginRight: 15,
                                marginTop: 7,
                                marginBottom: 20,
                                paddingLeft: 4,
                                paddingRight: 4,
                                cursor: 'pointer',
                              }}
                              onClick={() => {
                                setExpandedListInputs({
                                  ...expandedListInputs,
                                  [listInputItem.key]: true,
                                });
                              }}
                            >
                              <div
                                style={{
                                  ...theme.fontConfig.regular,
                                  fontSize: 14,
                                  color: '#8C8C8C',
                                  marginLeft: 4,
                                  lineHeight: '16px',
                                }}
                              >
                                {listInputItem?.label ?? 'Select'}
                              </div>
                              <img
                                src={SHARED_SVGS.DownArrow}
                                alt=""
                                style={{
                                  height: 20,
                                  width: 20,
                                  marginRight: 4,
                                }}
                              />
                            </div>
                          )}
                        {expandedListInputs &&
                          expandedListInputs[listInputItem.key] && (
                            <>
                              <div
                                ref={scrolldivRef}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  paddingTop: 10,
                                }}
                              >
                                {listInputItem?.options?.map((option) =>
                                  renderListItem(
                                    option,
                                    listInputItem.key,
                                    listInputItem.textWithImage ?? false,
                                    listInputItem?.multiSelection
                                  )
                                )}
                              </div>
                              {listInputItem?.secondaryOptions && (
                                <>
                                  <div className="hr-line" />
                                  <div
                                    style={{
                                      ...theme.fontConfig.regular,
                                      fontSize: 14,
                                      color: '#242b35',
                                      marginLeft: 16,
                                      lineHeight: '16px',
                                      marginTop: 10,
                                      marginBottom: 2,
                                    }}
                                  >
                                    {listInputItem?.secondaryOptionsHeader ??
                                      ''}
                                  </div>
                                  <div
                                    ref={scrolldivRef}
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      paddingTop: 6,
                                    }}
                                  >
                                    {listInputItem?.secondaryOptions?.map(
                                      (option) =>
                                        renderListItem(
                                          option,
                                          listInputItem?.key,
                                          listInputItem.textWithImage ?? false,
                                          listInputItem?.multiSelection
                                        )
                                    )}
                                  </div>
                                </>
                              )}
                            </>
                          )}
                      </>
                    )
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="hr-line" />
            <div
              style={{
                marginLeft: 15,
                marginRight: 15,
                display: 'flex',
                alignItems: 'center',
                height: 48,
                justifyContent: 'space-between',
              }}
            >
              <div
                onClick={() => {
                  setInitializer();
                  dispatch(clearAppliedFilter());
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    ...theme.fontConfig.semiBold,
                    color:
                      ids?.length > 0 ? '#DD360C' : theme.addToCart.backGround,
                    cursor: 'pointer',
                  }}
                >
                  Clear Filter
                </div>
              </div>
              <Button
                variant="gradient"
                gradientColors={
                  ids?.length > 0
                    ? Object.values(theme.gradientButton)
                    : ['#999', '#999']
                }
                text={'Apply'}
                disabled={false}
                style={{
                  height: 32,
                  width: 132,
                  borderRadius: 4,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                textStyle={{
                  color: '#fff',
                  fontSize: 14,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                }}
                onPress={() => {
                  if (selectedListInputItems?.length > 0) {
                    selectedListInputItems?.forEach((x) => {
                      dispatch(
                        updateListInputItem({
                          value: x?.value,
                          key: x?.key,
                        })
                      );
                    });
                  }
                  if (searchInputs && Object.keys(searchInputs)?.length > 0) {
                    Object.keys(searchInputs)?.map((key) => {
                      dispatch(
                        updateStringInputItems({
                          key,
                          value: searchInputs[key],
                        })
                      );
                    });
                  }
                  setTimeout(() => {
                    dispatch(updateAppliedFilters());
                  }, 500);
                  ref?.current?.close();
                }}
              />
            </div>
          </div>
        </div>
      </Popup>
    </div>
  );
};
