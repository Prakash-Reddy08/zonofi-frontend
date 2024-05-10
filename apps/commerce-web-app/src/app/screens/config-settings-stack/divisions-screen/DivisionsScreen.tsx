import { View, StyleSheet } from 'react-native';
import React, { useState, useEffect, useContext } from 'react';
import {
  LoadingSpinner,
  ThemeContext,
  LinearGradientCard,
  highlight,
  ListInputItemOptions,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import {
  useAppSelector,
  useLazyGetDivisionsQuery,
  useConfigSummaryMutation,
  Hierarchy,
  getWorkspaceId,
  ConfigSummary,
  getPaginationKey,
  updatePaginationKey,
  dispatch,
  getAppliedFilters,
  getSearchKey,
} from '@zonofi/seller-rtk-store';

import {
  DivisionsList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { DivisionSearchCard } from '@zonofi/commerce-divisions-stack';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';

interface DivisionData {
  id: string;
  name: string;
  noOfModules: string;
  activeSettings: string;
  lastUpdated: string;
}

interface Selected {
  id: string;
  title: string;
}

export const DivisionsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const pagination = useAppSelector(getPaginationKey);
  const [search, searchResponse] = useLazyGetDivisionsQuery();
  const searchTerm = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageDetails, setPageSize] = useState(pagination);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [fetchDivisions, divisionRes] = useLazyGetDivisionsQuery();
  const [fetchConfigSummary, configSummaryRes] = useConfigSummaryMutation();
  const [data, setData] = useState<DivisionData[]>([]);
  const [searchData, setSearchData] = useState<DivisionData[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
  const workspaceId = useAppSelector(getWorkspaceId);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  useEffect(() => {
    search({ workspaceId: workspaceId, searchKey: searchTerm });
  }, [workspaceId, searchTerm]);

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

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const onOpenDrawer = (data: DivisionData) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData({ id: data?.id, title: data?.name });
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };

  const getData = (filter?: { stateId: any }) => {
    setIsLoading(true);
    fetchDivisions({
      workspaceId: workspaceId,
      pageSize: pageDetails,
      pageNo: pageNo,
      ...filter,
    });
    setIsLoading(false);
  };
  useEffect(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    if (selectedFilters) {
      let temp: any[] = [];
      const findState = selectedFilters.find((x) => x[0] === 'States');
      const selectedStates = !_.isUndefined(findState) ? findState[1] : [];
      selectedFilters
        .filter((x) => x[0] !== 'States')
        ?.map((x) => (temp = [...temp, ...x[1]]));

      const filterResult = {
        stateId: selectedStates
          .filter((x) => x.selected)
          .map((x) => x.id ?? ['']),
      };
      getData(filterResult);
    } else {
      getData();
    }
  }, [workspaceId, pageDetails, pageNo, appliedFilters]);

  React.useEffect(() => {
    if (configSummaryRes?.data?.length > 0) {
      const newData = data?.map((y) => {
        const obj: ConfigSummary = configSummaryRes?.data?.filter(
          (x) => y.id === x?.divisionId
        )[0];
        return {
          ...y,
          activeSettings: obj?.noOfSettings ?? '0',
          lastUpdated: getSelectedDay(obj?.lastUpdatedAt) ?? '-',
          noOfModules: obj?.noOfModule ?? '',
        };
      });
      setData(newData);
    }
  }, [configSummaryRes]);

  useEffect(() => {
    if (divisionRes?.data) {
      const entityIds = divisionRes?.data?.divisions?.map((x) => x?.id);
      fetchConfigSummary({
        entityIds: entityIds,
        workspaceId: workspaceId,
        hierarchy: Hierarchy.DIVISION,
      });
      const data = divisionRes.data?.divisions?.map((x) => ({
        id: x.id,
        name: x.name,
        noOfModules: '0',
        activeSettings: '0 settings',
        lastUpdated: '-',
      }));
      setData(data);
    }
  }, [divisionRes?.data]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      {isLoading ? (
        <View
          // @ts-ignore
          style={{ height: '100vh' }}
        >
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <LinearGradientCard cardStyle={styles.cardStyle}>
            <View
              style={{ height: 45, paddingHorizontal: 20, paddingVertical: 10 }}
            >
              <CustomHeader
                left={['heading']}
                right={['search', 'filter', 'break', 'pagination']}
                heading={{ text: `${Hierarchy.DIVISION}s` }}
                pagination={{
                  startRecord: divisionRes.data?.startRecord ?? 0,
                  endRecord: divisionRes?.data?.endRecord ?? 0,
                  totalRecords: divisionRes?.data?.totalRecords ?? 0,
                  lastPage: Math.ceil(
                    divisionRes?.data?.totalRecords / pageDetails
                  ),
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  pageSize: pageDetails,
                  setPageSize: onSelectPage,
                }}
                filter={{
                  listInputItemOptions: [ListInputItemOptions.states],
                }}
                search={{
                  searchData: searchResponse?.data?.divisions,
                  renderSearchCard: renderSearchCard,
                  handleKeyEnter: () => {},
                  showSearchCard: true,
                  placeholderText: 'Search by Division Name',
                }}
              />
              <AppliedSmartFilterView />
            </View>
            {divisionRes?.data?.totalRecords > 0 ? (
              <DivisionsList data={data} onOpenDrawer={onOpenDrawer} />
            ) : (
              <EmptyView
                image={SVGS.NoCFA}
                header={'No Divisions Available.'}
                subHeader={''}
              />
            )}
          </LinearGradientCard>

          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.DIVISION}
          />
        </>
      )}
    </LinearGradient>
  );
};

export default DivisionsScreen;

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginTop: 10,
    paddingHorizontal: 20,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
});
