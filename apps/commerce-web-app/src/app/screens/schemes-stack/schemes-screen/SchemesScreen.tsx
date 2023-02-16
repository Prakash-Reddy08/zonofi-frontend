import React, { useContext, useEffect, useState } from 'react';
import {
  SchemesDetailsDrawer,
  SchemesList,
} from '@zonofi/commerce-schemes-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  SchemeTypes,
  SharedDataContext,
  Strings,
} from '@zonofi/shared';
import { Header } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  getToken,
  useAppSelector,
  useLazyGetAllSchemesQuery,
  useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ROUTES } from '../../../navigation';

const Filters = [
  { name: 'Buy X Get Y Free', value: [SchemeTypes.BUYXGETY] },
  { name: 'Product Discount', value: [SchemeTypes.PRODUCTDISCOUNT] },
];

export const SchemesScreen: React.FC = () => {
  const tokenValue = useAppSelector(getToken);
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  )?.sellerId;
  const [fetchUser] = useLazyGetUserQuery();
  const [fetch, response] = useLazyGetAllSchemesQuery();
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const [isFilterSelected, setIsFilterSelected] = useState(false);
  const [selectedFilters, setSelectedFilters] = React.useState<
    Map<string, string[]>
  >(new Map());
  const [filter, setFilter] = useState<string>();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });
  const [isDateRange, setIsDateRange] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const onOpenDrawer = (id: number) => {
    setOpen(true);
    setSelectedId(id);
  };
  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId(0);
  };

  const onFilterSelection = (item: { name: string; value: string[] }) => {
    const temp = new Map();
    temp.set(`${item.name}`, item.value);
    setSelectedFilters(temp);
  };


  const { sharedContext, setSharedContext } = useContext(SharedDataContext);

  useEffect(() => {
    setSharedContext &&
      setSharedContext({
        ...sharedContext,
        route: ROUTES.CREATE_SCHEMES_SCREEN,
      });
  }, []);

  useEffect(() => {
    let temp = '';
    if (selectedFilters.size > 0) {
      temp = Array.from(selectedFilters.values()).join('');
    }
    setFilter(temp);
  }, [selectedFilters]);

  React.useEffect(() => {
    if (tokenValue) {
      fetchUser();
      fetch({
        principalWorkspaceId: sellerWorkspaceId,
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
          promotionType: filter,
        },
      });
    }
  }, [tokenValue, pageNo, pageSize, filter]);

  return (
    <>
      <LinearGradientCard cardStyle={{ width: '100%', height: '100%' }}>
        <Header
          title={Strings.SCHEMES_VIEW}
          allowSearch={false}
          totalRecords={response.data?.totalRecords}
          pageNo={pageNo}
          setPageNo={setPageNo}
          startRecord={response?.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          lastPage={Math.ceil(response?.data?.totalRecords / pageSize)}
          filterList={Filters}
          filterActive={isFilterSelected}
          setFilterActive={setIsFilterSelected}
          onFilterSelection={onFilterSelection}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          dateSelectionRange={dateSelectionRange}
          setDateSelectionRange={setDateSelectionRange}
          isDateRange={isDateRange}
          setIsDateRange={setIsDateRange}
        />
        {response.isFetching ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <SchemesList
            schemes={response?.data?.promotions}
            onOpenDrawer={onOpenDrawer}
          />
        )}
      </LinearGradientCard>
      <SchemesDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        schemeId={selectedId}
      />
    </>
  );
};
