import React, { useEffect, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  LatestReturnCard,
  RNSmartFilter,
  SearchBar,
  SortDirection,
  Strings,
  ZONOAPPROUTES,
  batchCountFilter,
  colors,
  dateFilter,
  getSelectedFilterIds,
  getSelectedFilterValues,
  globalStyles,
  returnAmountFilter,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';
import {
  ListInputItemOptions,
  ReturnOrder,
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  useAppSelector,
  useGetReturnsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const ICON_SIZE = 28;
export const ReturnsScreen: React.FC<
  BottomNavigationStackNavProps<'ReturnsScreen'>
> = ({ navigation }) => {
  const [fetch, response] = useGetReturnsMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const searchTerm = useAppSelector(getSearchKey);
  const cfaView = selectedPrincipal.isCfa;
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>(
    SortDirection.DESCENDING
  );
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(
      moment()
        .subtract(cfaView ? 30 : 90, 'days')
        .format('YYYY-MM-DD')
    ),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [list, setList] = useState<ReturnOrder[]>([]);
  const [stopFetching, setStopFetching] = useState(false);

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const toggleSort = () => {
    if (sortDirection === SortDirection.ASCENDING)
      setSortDirection(SortDirection.DESCENDING);
    else {
      setSortDirection(SortDirection.ASCENDING);
    }
  };

  useEffect(() => {
    if (searchTerm.length > 2) {
      setPage(1);
      setList([]);
      setStopFetching(true);
    }
  }, [selectedPrincipal, appliedFilters, dateSelectionRange, searchTerm]);

  useEffect(() => {
    const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);

    const handleSearchAndReturns = () => {
      // if (!selectedPrincipal.sellerId || !page) {
      //   return;
      // }
      const selectedImportSources = getSelectedValues(
        ListInputItemOptions.returnType
      );
      const selectedCfa = getSelectedIds(ListInputItemOptions.cfa);
      const selectedStatus = getSelectedValues(
        ListInputItemOptions.returnStatus
      );

      const filters = {
        ...(selectedImportSources.length > 0
          ? { importSources: selectedImportSources }
          : {}),
        ...(selectedCfa.length > 0 ? { cfaIds: selectedCfa } : {}),
        ...(selectedStatus.length > 0 ? { status: selectedStatus } : {}),
      };

      const body = {
        includeProduct: false,
        includeSummary: true,
        includeImportSources: true,
        includeStatus: true,
        includecfaIds: true,
        pageNo: page,
        pageSize: 20,
        searchKeyword: searchTerm,
        sortBy: sortBy,
        sortDirection: sortDirection,
        customerId: '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
        userType: 'C',
        // customerId: selectedPrincipal.inviteId,
        // userType: cfaView ? 'CFA' : selectedPrincipal.type === 'P' ? 'C' : '',
        filters: filters,
        startDate: moment(dateSelectionRange?.startDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate?.toString()).format(
          'YYYY-MM-DD'
        ),
      };
      if (searchTerm.length === 0 || searchTerm.length > 2) {
        fetch({
          workSpaceId: '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
          // workSpaceId: selectedPrincipal.sellerId,
          body: body,
          dispatchFilters: Object.keys(appliedFilters)?.length === 0,
        });
      }
    };

    if (!stopFetching) {
      handleSearchAndReturns();
    }
  }, [
    sortBy,
    sortDirection,
    page,
    searchTerm,
    selectedPrincipal,
    dateSelectionRange,
    appliedFilters,
    cfaView,
  ]);

  useEffect(() => {
    if (response.isSuccess) {
      if (!_.isEmpty(response.data.returnOrders))
        setList([...list, ...response.data.returnOrders]);
      else setStopFetching(true);
    }
  }, [response]);

  const onListEnd = () => {
    if (!stopFetching) {
      setPage(page + 1);
    }
  };

  const onEmptyList = () => {
    return (
      <View style={globalStyles.flexColAlCenterJcCenter}>
        {response.isLoading ? (
          <ActivityIndicator size={'large'} />
        ) : (
          <Text style={{ color: colors.lightTheme.black }}>
            {Strings.NO_RETURNS}
          </Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.mH12,
            globalStyles.mT10,
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold18,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.RETURNS}
          </Text>
          <TouchableOpacity onPress={handlePresentModalPress}>
            <Icon
              name="sliders"
              type="font-awesome"
              size={ICON_SIZE}
              color={colors['lightTheme'].secondary}
              style={[globalStyles.mH12]}
            />
          </TouchableOpacity>
        </View>
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mV12,
            globalStyles.mR12,
          ]}
        >
          <SearchBar placeholder={Strings.SEARCH_RETURNS} />
        </View>
      </View>

      {page === 1 && response.isLoading ? (
        <ActivityIndicator
          size={'large'}
          color={colors['lightTheme'].grey75Opacity}
          style={globalStyles.height100}
        />
      ) : (
        <FlatList
          data={list}
          style={[globalStyles.mH12]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <LatestReturnCard
              isLatest={false}
              item={item}
              key={item.id}
              onPress={(id) => {
                // @ts-ignore
                navigation.navigate(ZONOAPPROUTES.RETURNS_STACK, {
                  screen: ZONOAPPROUTES.RETURN_DETAILS_SCREEN,
                });
              }}
            />
          )}
          ListEmptyComponent={onEmptyList}
          onEndReachedThreshold={0.001}
          onEndReached={onListEnd}
        />
      )}
      <RNSmartFilter
        ref={bottomSheetModalRef}
        listInputItemOptions={[
          ListInputItemOptions.returnStatus,
          ListInputItemOptions.returnType,
        ]}
        sortDirection={sortDirection}
        toggleSort={toggleSort}
        setSortBy={setSortBy}
        sortFilters={[dateFilter, batchCountFilter, returnAmountFilter]}
      />
    </SafeAreaView>
  );
};
