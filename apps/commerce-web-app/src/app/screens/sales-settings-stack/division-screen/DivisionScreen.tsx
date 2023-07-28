import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  highlight,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  Division,
  getAppliedFilters,
  getFiltersActive,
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
import { View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';

export const DivisionScreen: React.FC = () => {
  const [fetch, response] = useLazyGetDivisionsQuery();
  const [search, searchResponse] = useLazyGetDivisionsQuery();
  const [searchEnter, searchEnterResponse] = useLazyGetDivisionsQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);

  const workspaceId = selectedPrincipal?.sellerId;
  const cfaView = selectedPrincipal.isCfa;

  const [data, setData] = useState<Division[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const isFiltersActive = useAppSelector(getFiltersActive);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
  }, [searchTerm, appliedFilters]);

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

  const headerRight: HeaderFeatures[] = cfaView
    ? ['search', 'filter', 'pagination']
    : ['search', 'filter', 'break', 'pagination'];

  return (
    <LinearGradientCard
      colors={
        cfaView
          ? Object.values(theme.linearGradient)
          : Object.values(theme.table.linearGradient)
      }
      cardStyle={{
        borderRadius: 4,
        overflow: 'hidden',
        flex: 1,
        marginHorizontal: 8,
        padding: 8,
        paddingTop: 0,
        height: '100%',
      }}
    >
      <View style={{ paddingVertical: 10 }}>
        <CustomHeader
          left={['heading']}
          right={headerRight}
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
          filter={{
            listInputItemOptions: [ListInputItemOptions.states],
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: searchResponse?.data?.divisions,
            placeholderText: 'Search by Division Name, Division Code',
            showSearchCard: showSearchCard,
            isLoading: searchResponse?.isLoading,
          }}
          iconViewColor={theme.table.linearGradient.primary}
          placeholderText="Search by Division Name, Division Code ...."
        />
      </View>
      <AppliedSmartFilterView />
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          zIndex: -1,
          flex: 1,
        }}
      >
        {response?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <View
              style={{
                borderWidth: 1,
                borderColor: theme.table.highlight,
                backgroundColor: theme.table.highlight,
                marginHorizontal: 10,
              }}
            />
            <LoadingSpinner size={'large'} />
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
          />
        ) : (
          <EmptyView
            image={SVGS.NoCFA}
            header={'No Divisions Available.'}
            subHeader={''}
          />
        )}
      </LinearGradientCard>
    </LinearGradientCard>
  );
};
