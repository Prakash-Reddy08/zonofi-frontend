import {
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
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  Division,
  getAppliedFilters,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  ListInputItemOptions,
  updatePaginationKey,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddDivisionFormDrawer,
  DivisionList,
  DivisionSearchCard,
} from '@zonofi/commerce-masters-stack';
import { Pressable, Text, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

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
  const coluumnConfig = useAppSelector(getConfigByTableKey('divisions'));
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isOpenAddDivision, setIsOpenAddDivision] = useState(true);
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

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

  const AddNewBtn = (label, name) => {
    return (
      <Pressable
        onPress={() => {
          if (name === 'division') {
            setIsOpenAddDivision(true);
          }
        }}
        style={{
          flexDirection: 'row',
          padding: 10,
        }}
      >
        <CustomSvg
          svg={SVGS.AddCircle}
          colors={{
            fill: colors.steelBlue.color,
          }}
        />
        <Text
          style={{
            color: colors.steelBlue.color,
            fontSize: 16,
            marginLeft: 5,
            ...theme.fontConfig.bold,
          }}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  const onCloseDrawer = () => {
    setIsOpenAddDivision(false);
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
            left={['heading']}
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
                ? [
                    AddNewBtn('Add Header Division', 'headDivision'),
                    AddNewBtn('Add Division', 'division'),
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
          {response?.isLoading ? (
            <View style={{ height: '83vh' }}>
              <TableSkeleton
                // columnCount={Object?.keys(columnConfig)?.length}
                columnCount={5}
              />
            </View>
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
              isLoading={
                isSearchShow
                  ? searchEnterResponse?.isLoading
                  : response?.isLoading
              }
              columnConfig={coluumnConfig}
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
      <AddDivisionFormDrawer
        open={isOpenAddDivision}
        closeDrawer={onCloseDrawer}
      />
    </>
  );
};
