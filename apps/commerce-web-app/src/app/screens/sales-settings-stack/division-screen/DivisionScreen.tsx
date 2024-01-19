import {
  AllInclusiveDrawer,
  CustomPopUp,
  CustomSvg,
  Environment,
  LinearGradientCard,
  LoadingSpinner,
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
  DivisionFormDetails,
  getAppliedFilters,
  getConfigByDrawerKey,
  getConfigByTableKey,
  getNavigateFunctions,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  ListInputItemOptions,
  updatePaginationKey,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  DivisionList,
  DivisionSearchCard,
} from '@zonofi/commerce-masters-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { useDrawer, useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';

export const DivisionScreen: React.FC = () => {
  const [fetch, response] = useLazyGetDivisionsQuery();
  const [search, searchResponse] = useLazyGetDivisionsQuery();
  const [searchEnter, searchEnterResponse] = useLazyGetDivisionsQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const loggedInUserType = useGetLoggedInUserType();

  const workspaceId = selectedPrincipal?.sellerId;

  const [data, setData] = useState<Division[]>([]);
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
  const divisionColumnConfig = useAppSelector(getConfigByTableKey('divisions'));

  const columnConfig = useMemo(() => {
    if (isZonoDigital) {
      return divisionColumnConfig;
    } else {
      const { action, ...rest } = divisionColumnConfig;
      return rest;
    }
  }, [isZonoDigital]);

  const [headDivisionDetails, setHeadDivisionDetails] = useState<any>({
    name: '',
    code: '',
    companyCode: '',
  });
  const [divisionDetails, setDivisionDetails] = useState<DivisionFormDetails>({
    name: '',
    code: '',
    headDivision: '',
  });

  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
  });

  const onChangeHeadDivision = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setHeadDivisionDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const onChangeDivision = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setFormEdited(true);
    setDivisionDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const getData = (filter?: { stateId: any }) => {
    fetch({
      workspaceId: workspaceId,
      pageSize: pageDetails,
      pageNo: pageNo,
      sortDirection: sortDirection,
      sortBy: sortBy,
      ...filter,
    });
  };

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data.divisions);
    }
  }, [response]);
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
  }, [workspaceId, pageDetails, pageNo, sortBy, sortDirection, appliedFilters]);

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
              <>
                Add {props.label}&nbsp;
                <CustomSvg
                  svg={SVGS.DropDown}
                  colors={{
                    fill: colors.steelBlue.color,
                  }}
                />
              </>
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
                  }}
                >
                  <CustomSvg
                    svg={SVGS.AddCircle}
                    colors={{ fill: theme.text.primary }}
                  />
                  <Text
                    style={{
                      fontSize: 16,
                      marginLeft: 5,
                    }}
                  >
                    Add {props.label}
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

  const headDivisiondrawer = useDrawer({
    drawerConfig: headDivisionDrawerConfig,
    onChange: onChangeHeadDivision,
    formDetails: headDivisionDetails,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
  });

  const divisiondrawer = useDrawer({
    drawerConfig: divisionDrawerConfig,
    onChange: onChangeDivision,
    formDetails: divisionDetails,
    tabIcons: [
      { icon: SVGS.Details, focused: SVGS.DetailsGreen },
      { icon: SVGS.OtherInfo, focused: SVGS.OtherInfoGreen },
    ],
  });

  const onCloseAddDivisionDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // getProducts();
    } else {
      setDivisionDetails({
        name: '',
        code: '',
        headDivision: '',
      });
      setHeadDivisionDetails({});
    }
  };

  const drawerName = useMemo(() => {
    return selectedTab === 0 ? 'Head Division' : 'Division';
  }, [selectedTab]);

  const onClickEdit = (selectedDivisionId: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    const selectedDivision = response?.data?.divisions?.filter(
      (division) => division?.id === selectedDivisionId
    )[0];

    setDivisionDetails({
      name: selectedDivision?.name,
      code: selectedDivision?.code,
      headDivision: selectedDivision?.headDivision?.name,
    });
  };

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
            right={['search', 'other', 'break', 'pagination']}
            heading={{ text: 'Divisions' }}
            pagination={{
              startRecord: response?.data?.startRecord ?? 0,
              endRecord: response?.data?.endRecord ?? 0,
              totalRecords: response.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(response?.data?.totalRecords / pageDetails),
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
                        label={'Head Division'}
                      />,
                    ]
                  : [<CreateDropdown name="division" label="Division" />]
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
          {response?.isLoading ? (
            <View style={{ height: '83vh' }}>
              <TableSkeleton
                // columnCount={Object?.keys(columnConfig)?.length}
                columnCount={5}
              />
            </View>
          ) : selectedTab === 0 ? (
            <></>
          ) : response?.data?.totalRecords > 0 ? (
            <DivisionList
              data={
                isSearchShow
                  ? searchEnterResponse?.data?.divisions ?? []
                  : response?.data?.divisions ?? []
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
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddDivisionDrawer}
        type={isOpenDrawer?.type}
        isLoading={false}
        isError={false}
        btnIsLoading={false}
        btnText={false ? 'Please Wait...' : 'Save'}
        isBtnDisabled={false}
        onSubmit={() => {}}
        tabs={selectedTab === 0 ? headDivisiondrawer.tabs : divisiondrawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName={drawerName}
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
