import {
    CustomPopUp,
    CustomSvg,
    Environment,
    LinearGradientCard,
    TableSkeleton,
    ThemeContext,
    colors,
    getConfigValue,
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
  } from '@zonofi/seller-rtk-store';
  import {
    DivisionAddDrawer,
    DivisionList,
    DivisionSearchCard,
    HeadDivisionList,
  } from '@zonofi/commerce-masters-stack';
  import { Pressable, StyleSheet, Text, View } from 'react-native';
  import {
    AppliedSmartFilterView,
    CustomHeader,
  } from '@zonofi/seller-design-system';
  import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
  import { Hoverable } from 'react-native-web-hover';
  import Icon from 'react-native-easy-icon';
  import { useLocation } from 'react-router-dom';
  
  export const CategoryScreen: React.FC = () => {
    const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
    const [search, searchResponse] = useLazyGetDivisionsQuery();
    const [searchEnter, searchEnterResponse] = useLazyGetDivisionsQuery();
  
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
    const [isOpenDrawer, setIsOpenDrawer] = useState<{
      open: boolean;
      type: 'edit' | 'details' | 'new';
    }>({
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
  
    const CreateDropdown = (props: { name: string; label: string }) => {
      return (
        <Hoverable>
          {({ hovered }) => (
            <CustomPopUp
              icon={
                <View
                  style={{
                    backgroundColor: '#E8F4FA',
                    borderWidth: 2,
                    borderColor: '#2C9AD9',
                    borderRadius: 4,
                    borderStyle: 'solid',
                    padding: 8,
                  }}
                >
                  <Text
                    style={{
                      color: '#2C9AD9',
                      fontSize: 15,
                      fontFamily: theme.fontConfig.bold.fontFamily,
                      fontWeight: theme.fontConfig.semiBold.fontWeight,
                    }}
                  >
                    + {props.label}&nbsp;
                    <CustomSvg
                      svg={SVGS.SmallDropdown}
                      colors={{
                        fill: '#2C9AD9',
                      }}
                    />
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
                backgroundColor: hovered ? '#4481B41F' : 'inherit',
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
                    onPress={() =>
                      setIsOpenDrawer({
                        open: true,
                        type: 'new',
                      })
                    }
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
                  <Pressable
                    onPress={
                      props.name === 'headDivision'
                        ? goToUploadHeadDivisions
                        : goToUploadDivision
                    }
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
                isZonoDigital && loggedInUserType === 'principal'
                  ? selectedTab === 0
                    ? [
                        <CreateDropdown
                          name={'headDivision'}
                          label={'Add New Head Division'}
                        />,
                      ]
                    : [
                        <CreateDropdown
                          name="division"
                          label="Add New Division"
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
            {listDivisionAPIResponse?.isLoading ||
            listHeadDivisionAPIResponse?.isLoading ? (
              <View style={{ height: '83vh' }}>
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
              ) : (
                <EmptyView
                  image={SVGS.NoCFA}
                  header={'No Head Divisions Available.'}
                  subHeader={''}
                  minHeight="83vh"
                />
              )
            ) : listDivisionAPIResponse?.data?.totalRecords > 0 ? (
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
            ) : (
              <EmptyView
                image={SVGS.NoCFA}
                header={'No Divisions Available.'}
                subHeader={''}
                minHeight="83vh"
              />
            )}
          </LinearGradientCard>
        </LinearGradientCard>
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
  