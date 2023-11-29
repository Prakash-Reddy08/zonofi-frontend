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
  getAppliedFilters,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  ListInputItemOptions,
  Location,
  updatePaginationKey,
  UpdateProps,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  CfaDetailsDrawer,
  CfaList,
  CfaSearchCard,
} from '@zonofi/commerce-masters-stack';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [cfaCode, setCfaCode] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const [search, SearchResponse] = useLazyGetAllLocationsQuery();
  const [searchEnter, searchEnterResponse] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getData = (filter?: { isActive?: boolean; stateId: any }) => {
    fetch({
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageDetails,
      sortDirection: sortDirection,
      sortBy: sortBy,
      ...filter,
    });
  };
  useEffect(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);

    if (selectedFilters) {
      let temp: any[] = [];
      let selectedStatus: any = [];
      let selectedStates: any = [];
      let filterResult: any = [];
      const findStatus = selectedFilters.find((x) => x[0] === 'CFA_Status');
      const findState = selectedFilters.find((x) => x[0] === 'States');
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedStates = !_.isUndefined(findState) ? findState[1] : [];
      const final = selectedStates.filter((x) => x.selected).map((x) => x.id);
      selectedFilters
        .filter((x) => x[0] !== 'CFA_Status' && 'States')
        ?.map((x) => (temp = [...temp, ...x[1]]));
      console.log(
        selectedStatus
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        'selectedStatus'
      );
      const finalStatus = selectedStatus
        .filter((x) => x.selected)
        .map((x) => x.id)
        .toString();

      _.isEmpty(finalStatus)
        ? (filterResult = {
            stateId: selectedStates.filter((x) => x.selected).map((x) => x.id),
          })
        : (filterResult = {
            isActive: !_.isEmpty(final)
              ? true
              : selectedStatus
                  .filter((x) => x.selected)
                  .map((x) => x.id)
                  .toString() === 'Unlocked',
            stateId: selectedStates.filter((x) => x.selected).map((x) => x.id),
          });
      getData(filterResult);
    } else {
      getData();
    }
  }, [workspaceId, pageDetails, pageNo, sortDirection, sortBy, appliedFilters]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters, pageDetails]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.cfas);
    }
  }, [response]);

  useEffect(() => {
    setPageNo(1)
  },[Object.keys(appliedFilters)?.length])

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  const onOpenDrawer = (obj: UpdateProps) => {
    setOpen(true);
    setSelectedId(obj.id);
    setCfaCode(obj.cfaCode);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    console.log('item', item);
    return (
      <CfaSearchCard
        name={highlight(item?.supplierName, searchKey)}
        code={highlight(item?.fulfillmentLocationCode, searchKey)}
        mobile={item?.phone ?? '-'}
        city={item?.city ?? '-'}
        state={item?.state ?? '-'}
        status={item?.isActive ?? '-'}
        onOpenDrawer={onOpenDrawer}
        id={item?.id}
        enableDivider={true}
      />
    );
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
          if (res?.data?.cfas) {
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

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1,}}
    >
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          width: '99%',
          height: '97%',
          borderRadius: 6,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: 10,
        }}
      >
        <View
          style={{
            zIndex: 99999,
            paddingHorizontal: 20,
            paddingVertical: 10,
          }}
        >
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'break', 'pagination']}
            heading={{ text: 'CFA' }}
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
              listInputItemOptions: [
                ListInputItemOptions.cfaStatus,
                ListInputItemOptions.states,
              ],
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: renderSearchCard,
              searchData: SearchResponse?.data?.cfas,
              placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
              showSearchCard: showSearchCard,
              isLoading: SearchResponse?.isLoading,
            }}
          />
          <AppliedSmartFilterView />
        </View>
        {response?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <View
              style={{
                borderWidth: 1,
                borderColor: theme.table.highlight,
                backgroundColor: theme.table.highlight,
                marginHorizontal: 10,
              }}
            ></View>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ height: '95%' }}>
            {response?.data?.totalRecords > 0 ? (
              <CfaList
                onOpenDrawer={onOpenDrawer}
                data={
                  isSearchShow
                    ? searchEnterResponse?.data?.cfas ?? []
                    : response?.data?.cfas ?? []
                }
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                sortBy={sortBy}
              />
            ) : (
              <EmptyView
                image={SVGS.NoCFA}
                header={'No CFAs records found.'}
                subHeader={''}
              />
            )}
          </View>
        )}
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
    </LinearGradient>
  );
};
