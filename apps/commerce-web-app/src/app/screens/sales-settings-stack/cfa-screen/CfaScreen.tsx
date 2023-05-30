import {
  LinearGradientCard,
  LoadingSpinner,
  Pagination,
  ThemeContext,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import // CfaList,
  // CfaDetailsDrawer,
  // UpdateProps,
  '@zonofi/commerce-sales-settings-stack';
import {
  CustomHeader,
  EmptyView,
  FloatingNav,
  SVGS,
} from '@zonofi/commerce-design-system';
import {
  dispatch,
  getAppliedFilters,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  ListInputItemOptions,
  Location,
  updatePaginationKey,
  UpdateProps,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import { CfaDetailsDrawer, CfaList } from '@zonofi/commerce-masters-stack';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [cfaCode, setCfaCode] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const [search, SearchResponse] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersApplied,setFiltersApplied] = useState(false)
  const appliedFilters = useAppSelector(getAppliedFilters);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    // setPageNo(1);
  };

  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  console.log(appliedFilters, 'appliedFilters');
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
      setFiltersApplied(Object.keys(appliedFilters)?.length > 0)
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedStatus: any;
      let selectedStates: any;
      let filterResult: any;
      console.log(selectedFilters, 'selectedFilters');
      const findStatus = selectedFilters.find((x) => x[0] === 'CFA_Status');
      const findState = selectedFilters.find((x) => x[0] === 'States');
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedStates = !_.isUndefined(findState) ? findState[1] : [];
      let final = selectedStates.filter((x) => x.selected).map((x) => x.id);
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
      let finalStatus = selectedStatus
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
    search({ workspaceId: workspaceId, searchKey: searchTerm });
  }, [searchTerm, workspaceId]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.cfas);
    }
  }, [response]);

  const onOpenDrawer = (obj: UpdateProps) => {
    setOpen(true);
    setSelectedId(obj.id);
    setCfaCode(obj.cfaCode);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
  };
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginTop: 20 }}
    >

      {/* <View style={{ zIndex: 99999, marginTop: hp(1) }}>
        <CustomHeader
          heading={'CFA'}
          includeFilter={response?.data?.totalRecords > 0}
          includePagination={response?.data?.totalRecords > 0}
          includeSearch={response?.data?.totalRecords > 0}
          startRecord={response.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          totalRecords={response?.data?.totalRecords ?? 0}
          setPageNo={setPageNo}
          pageNo={pageNo}
          lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
          listInputItemOptions={[
            ListInputItemOptions.cfaStatus,
            ListInputItemOptions.states,
          ]}
          onSelect={onSelectPage}
          data={SearchResponse?.data?.cfas}
          searchText={searchTerm}
          setSearchText={setSearchTerm}
          onOpenDrawer={onOpenDrawer}
        />
      </View> */}
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          // justifyContent: 'space-between',
          width: '99%',
          height: '97%',
          borderRadius: 10,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: 5,
        }}
      >
        <View
          style={{
            zIndex: 99999,
          }}
        >
          <CustomHeader
            heading={'CFA'}
            includeFilter={true}
            includePagination={true}
            includeSearch={true}
            startRecord={response.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            totalRecords={response?.data?.totalRecords ?? 0}
            setPageNo={setPageNo}
            pageNo={pageNo}
            lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
            listInputItemOptions={[
              ListInputItemOptions.cfaStatus,
              ListInputItemOptions.states,
            ]}
            onSelect={onSelectPage}
            data={SearchResponse?.data?.cfas}
            searchText={searchTerm}
            setSearchText={setSearchTerm}
            onOpenDrawer={onOpenDrawer}
            pageDetails={pageDetails}
          />
        </View>
        {/* <View style={{ alignItems: 'flex-end' }}>
          <Pagination
            startRecord={response.data?.startRecord}
            endRecord={response.data?.endRecord}
            totalRecords={response.data?.totalRecords}
            pageNo={pageNo}
            lastPage={Math.ceil(response.data?.totalRecords / pageSize)}
          />
        </View> */}
        {/* <CfaList onOpenDrawer={onOpenDrawer} data={data} /> */}
        {/* <FloatingNav
          onPress={() => {
            onOpenDrawer({id: '', cfaCode: ''});
          }}
        /> */}
        <AppliedSmartFilterView />
        {response?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <View
              style={{
                borderWidth: 1,
                borderColor: theme.table.highlight,
                backgroundColor: theme.table.highlight,
                marginHorizontal: 10,
                // marginLeft: 10,
                // marginRight: 10,
              }}
            ></View>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ height: filtersApplied ? '85%' : '95%' }}>
            {response?.data?.totalRecords > 0 ? (
              <CfaList
                onOpenDrawer={onOpenDrawer}
                data={data}
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                sortBy={sortBy}
              />
            ) : (
              <EmptyView
                image={SVGS.NoCFA}
                header={'No CFAs Invited.'}
                subHeader={''}
              />
            )}
          </View>
        )}
      </LinearGradientCard>
      {/* <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      /> */}
      <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
    </LinearGradient>
  );
};
