import {
  CustomPopUp,
  CustomSvg,
  EmptyViewNew,
  Environment,
  LinearGradientCard,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  highlight,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext, useMemo } from 'react';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  Division,
  getAppliedFilters,
  getConfigByDrawerKey,
  getConfigByTableKey,
  getNavigateFunctions,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  HeadDivision,
  updatePaginationKey,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  useGetLoggedInUserType,
  isOpenDrawerProps,
} from '@zonofi/seller-rtk-store';
import {
  DivisionAddDrawer,
  DivisionList,
  DivisionSearchCard,
  HeadDivisionList,
} from '@zonofi/commerce-divisions-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { useLocation } from 'react-router-dom';
import { getConfigValue } from '@zonofi/common';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { ZoButton } from '@zonofi/zo-components';

export const DivisionScreen: React.FC = () => {
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [search, searchResponse] = useLazyGetDivisionsQuery();
  const [searchEnter, searchEnterResponse] = useLazyGetDivisionsQuery();
  const [popup, setPopup] = useState(false);

  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();

  const workspaceId = selectedPrincipal?.sellerId;

  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [selectedTab, setSelectedTab] = useState(1);
  const tabs = isZonoDigital && ['Head Divisions', 'Divisions'];
  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });
  const headDivisionDrawerConfig = useAppSelector(
    getConfigByDrawerKey('HeadDivisionDrawer')
  );

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const divisionDrawerConfig = useAppSelector(
    getConfigByDrawerKey('DivisionDrawer')
  );
  const [selectedDivisionDetails, setSelectedDivisionDetails] =
    useState<Division>();
  const [selectedHeadDivisionDetails, setSelectedHeadDivisionDetails] =
    useState<HeadDivision>();

  const divisionColumnConfig = useAppSelector(getConfigByTableKey('divisions'));
  const headDivisionColumnConfig = useAppSelector(
    getConfigByTableKey('headDivisions')
  );

  const columnConfig = useMemo(() => {
    if (isZonoDigital) {
      const updatedDivisionConfig = { ...divisionColumnConfig };
      updatedDivisionConfig.headerDivisionName = {
        ...updatedDivisionConfig.headerDivisionName,
        name: 'Head Division Name',
      };

      updatedDivisionConfig.headerDivisionCode = {
        ...updatedDivisionConfig.headerDivisionCode,
        name: 'Head Division Code',
      };

      return selectedTab === 0
        ? headDivisionColumnConfig
        : updatedDivisionConfig;
    } else {
      const { action, ...rest } = divisionColumnConfig;
      return rest;
    }
  }, [isZonoDigital, selectedTab]);

  const getData = (filter?: { stateId: any }) => {
    if (selectedTab === 0) {
      listHeadDivisionAPI(selectedPrincipal.sellerId);
    } else {
      listDivisionAPI({
        workspaceId: workspaceId,
        pageSize: pageDetails,
        pageNo: pageNo,
        sortDirection: sortDirection,
        sortBy: sortBy,
        ...filter,
      });
    }
  };

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleSearch = async (eventType: string) => {
    const params = {
      workspaceId: workspaceId,
      searchKey: searchTerm,
    };

    try {
      if (searchTerm) {
        if (eventType === 'searchTerm') {
          await search(params);
        } else {
          const res = await searchEnter(params);
          if (res?.data?.divisions) {
            setIsSearchShow(true);
          }
        }
      }
    } catch (error) {
      // Handle any errors that occur during the search
      console.error('Error occurred during search:', error);
    }
  };

  useEffect(() => {
    if (searchTerm) {
      setShowSearchCard(true);
      handleSearch('searchTerm');
    }
  }, [workspaceId, searchTerm]);

  // useEffect(() => {
  //   if (searchEnterResponse?.data?.divisions) {
  //     setIsSearchShow(true);
  //   }
  // }, [searchEnterResponse]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
  };

  useEffect(() => {
    setPageNo(1);
  }, [searchTerm, Object.keys(appliedFilters)?.length]);

  useEffect(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);

    if (selectedFilters) {
      let temp: any[] = [];
      let selectedStates: any = [];
      let filterResult: any = {};
      const findState = selectedFilters.find((x) => x[0] === 'States');
      selectedStates = !_.isUndefined(findState) ? findState[1] : [];
      selectedFilters
        .filter((x) => x[0] != 'States')
        ?.map((x) => (temp = [...temp, ...x[1]]));

      filterResult = {
        stateId: selectedStates
          .filter((x) => x.selected)
          .map((x) => x.id ?? ['']),
      };
      getData(filterResult);
    } else {
      getData();
    }
  }, [
    workspaceId,
    pageDetails,
    pageNo,
    sortBy,
    sortDirection,
    appliedFilters,
    selectedTab,
  ]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <DivisionSearchCard
        name={highlight(item?.name ?? '-', searchKey)}
        code={highlight(item?.code ?? '-', searchKey)}
        customers={item?.numberOfCustomer ?? '-'}
        state={item?.state?.name ?? '-'}
      />
    );
  };

  const goToUploadHeadDivisions = () => {
    return navigateFunctions.navigateToUploadHeadDivisions();
  };

  const goToUploadDivision = () => {
    return navigateFunctions.navigateToUploadDivisions();
  };

  const onBulkUploadClick = (name) => {
    if (name === 'headDivision') {
      goToUploadHeadDivisions();
    } else {
      goToUploadDivision();
    }
  };

  const CreateDropdown = (props: {
    name: string;
    label: string;
    width: number;
  }) => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            open={popup}
            onOpen={() => setPopup(true)}
            onClose={() => setPopup(false)}
            icon={
              <View
                style={[
                  {
                    flexDirection: 'row',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 38,
                    borderWidth: 1.2,
                    borderRadius: 4,
                    borderStyle: 'solid',
                    width: props?.width,
                    backgroundColor:
                      hovered || popup ? '#e8f4fb' : 'transparent',
                    borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                  },
                ]}
              >
                <View
                  style={{
                    backgroundColor: '#33A7E8',
                    borderRadius: 15,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    marginRight: 4,
                    paddingBottom: 0.3,
                    height: 18,
                    width: 18,
                  }}
                >
                  <span style={{ color: '#fff' }}>+</span>
                </View>
                <Text
                  style={{
                    color: '#33A7E8',
                    fontFamily: theme.fontConfig.medium.fontFamily,
                    fontSize: 16,
                    marginBottom: 3,
                  }}
                >
                  {props.label}
                </Text>
              </View>
            }
            iconStyles={{
              padding: 10,
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom left', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                }}
              >
                <Pressable
                  onPress={() => {
                    setIsOpenDrawer({
                      open: true,
                      type: 'new',
                    });
                    setPopup(false);
                  }}
                  style={{
                    flexDirection: 'row',
                    paddingHorizontal: 15,
                    paddingVertical: 10,
                    alignItems: 'center',
                  }}
                >
                  <Icon
                    type={'feather'}
                    name={'plus-circle'}
                    size={18}
                    style={{ marginTop: 2, marginLeft: 3, fontWeight: 'bold' }}
                  />
                  <Text
                    style={{
                      fontSize: 16,
                      marginLeft: 5,
                    }}
                  >
                    {props.label}
                  </Text>
                </Pressable>
                {props.name === 'division' && (
                  <Pressable
                    onPress={() => {
                      onBulkUploadClick(props.name);
                    }}
                    style={[]}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.UploadIcon}
                        colors={{ fill: theme.text.primary }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Bulk Upload
                      </Text>
                    </View>
                  </Pressable>
                )}
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

  const onClickEdit = (selectedDivisionId: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });

    if (selectedTab === 0) {
      const selectedHeadDivision = listHeadDivisionAPIResponse?.data?.filter(
        (division) => division?.id === selectedDivisionId
      )[0];

      setSelectedHeadDivisionDetails(selectedHeadDivision);
    } else {
      const selectedDivision = listDivisionAPIResponse?.data?.divisions?.filter(
        (division) => division?.id === selectedDivisionId
      )[0];

      setSelectedDivisionDetails(selectedDivision);
    }
  };

  const resetSelected = () => {
    setSelectedDivisionDetails(undefined);
    setSelectedHeadDivisionDetails(undefined);
  };

  useEffect(() => {
    if (location?.state && location?.state?.selectedTab === 0) {
      setSelectedTab(0);
    }
  }, [location]);

  const isUserPermittedToCreateDivisions = useGetIsUserPermitted([
    'division_write',
  ]);

  return (
    <>
      <LinearGradientCard
        colors={Object.values(theme.table.linearGradient)}
        cardStyle={{
          borderRadius: 4,
          overflow: 'hidden',
          flex: 1,
          height: '100%',
          margin: 8,
        }}
      >
        <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
          <CustomHeader
            left={isZonoDigital ? ['tabs'] : ['heading']}
            right={
              selectedTab === 0
                ? ['other']
                : ['search', 'other', 'break', 'pagination']
            }
            heading={{ text: 'Divisions' }}
            pagination={{
              startRecord: listDivisionAPIResponse?.data?.startRecord ?? 0,
              endRecord: listDivisionAPIResponse?.data?.endRecord ?? 0,
              totalRecords: listDivisionAPIResponse.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                listDivisionAPIResponse?.data?.totalRecords / pageDetails
              ),
              setPageSize: onSelectPage,
              pageSize: pageDetails,
            }}
            filter={{}}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: renderSearchCard,
              searchData: searchResponse?.data?.divisions,
              showSearchCard: showSearchCard,
              placeholderText: 'Search by Division Name, Division Code ....',
              isLoading: searchResponse?.isLoading,
            }}
            iconViewColor={theme.table.linearGradient.primary}
            extraJSXElements={
              isZonoDigital &&
              loggedInUserType !== 'distributor' &&
              isUserPermittedToCreateDivisions
                ? selectedTab === 0
                  ? [
                      <CreateDropdown
                        name={'headDivision'}
                        label={'Add New Head Division'}
                        width={210}
                      />,
                    ]
                  : [
                      <CreateDropdown
                        name="division"
                        label="Add New Division"
                        width={168}
                      />,
                    ]
                : []
            }
          />
          <AppliedSmartFilterView />
        </View>
        <LinearGradientCard
          cardStyle={{
            borderRadius: 4,
            zIndex: -1,
            flex: 1,
          }}
        >
          {listDivisionAPIResponse?.isFetching ||
          listDivisionAPIResponse?.isLoading ||
          listDivisionAPIResponse?.isUninitialized ||
          listHeadDivisionAPIResponse?.isFetching ||
          listHeadDivisionAPIResponse?.isLoading ? (
            <View
              // @ts-ignore
              style={{ height: '83vh' }}
            >
              <TableSkeleton
                // columnCount={Object?.keys(columnConfig)?.length}
                columnCount={5}
              />
            </View>
          ) : selectedTab === 0 ? (
            listHeadDivisionAPIResponse?.data?.length > 0 ? (
              <HeadDivisionList
                data={listHeadDivisionAPIResponse?.data}
                columnConfig={columnConfig}
                onClickEdit={onClickEdit}
              />
            ) : isSearchShow ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSearchResultsImage}
                heading={'No Search Results Found'}
                text={
                  'We couldn’t find any head divisions matching your search. Try a different keyword.'
                }
                textContainerStyles={{
                  width: '320px',
                }}
              />
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoHeadDivisions}
                text={'No head divisions added yet, would you like to add now?'}
                button={
                  <ZoButton
                    onClick={() => {
                      setIsOpenDrawer({ open: true, type: 'new' });
                    }}
                    label={'Add Head Division'}
                    startIcon={
                      <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                    }
                    style={{
                      width: '200px',
                      color: '#ffffff',
                      fontSize: '14px',
                    }}
                  />
                }
              />
            )
          ) : (!isSearchShow &&
              listDivisionAPIResponse?.data?.totalRecords > 0) ||
            (isSearchShow &&
              searchEnterResponse?.data?.divisions.length > 0) ? (
            <DivisionList
              data={
                isSearchShow
                  ? searchEnterResponse?.data?.divisions ?? []
                  : listDivisionAPIResponse?.data?.divisions ?? []
              }
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              sortBy={sortBy}
              columnConfig={columnConfig}
              onClickEdit={onClickEdit}
            />
          ) : isSearchShow ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any divisions matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoDivisionsImage}
              text={'No divisions added yet, would you like to add now?'}
              button={
                <ZoButton
                  onClick={() => {
                    setIsOpenDrawer({ open: true, type: 'new' });
                  }}
                  label={'Add Division'}
                  startIcon={
                    <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                  }
                  style={{
                    width: '160px',
                    color: '#ffffff',
                    fontSize: '14px',
                  }}
                />
              }
            />
          )}
        </LinearGradientCard>
      </LinearGradientCard>
      {isOpenDrawer.open && (
        <DivisionAddDrawer
          isOpenDrawer={isOpenDrawer}
          setIsOpenDrawer={setIsOpenDrawer}
          getDivisions={getData}
          getHeadDivisions={getData}
          selectedTab={selectedTab}
          selectedDivisionDetails={selectedDivisionDetails}
          selectedHeadDivisionDetails={selectedHeadDivisionDetails}
          resetSelected={resetSelected}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
});
