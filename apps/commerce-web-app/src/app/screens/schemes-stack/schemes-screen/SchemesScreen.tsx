import React, { useEffect, useState } from 'react';
import {
  SchemesDetailsDrawer,
  SchemesList,
} from '@zonofi/commerce-schemes-stack';
import {
  checkRouteType,
  colors,
  LinearGradientCard,
  LoadingSpinner,
  SchemeTypes,
  Strings,
} from '@zonofi/shared';
import { Header, SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  getToken,
  useAppSelector,
  useLazyGetAllSchemesQuery,
  useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { FloatingAction } from 'react-native-floating-action';
import { View } from 'react-native';
const Filters = [
  { name: 'Buy X Get Y Free', value: [SchemeTypes.BUYXGETY] },
  { name: 'Product Discount', value: [SchemeTypes.PRODUCTDISCOUNT] },
];

export const SchemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const tokenValue = useAppSelector(getToken);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;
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
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [isDateRange, setIsDateRange] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [openOptions, setOpenOptions] = useState(false);
  const onOpenDrawer = (id: number) => {
    setOpen(true);
    setSelectedId(id);
  };
  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId(0);
  };

  const onFilterSelection = (item: { name: string; value: string[] }) => {
    let temp = new Map(selectedFilters);
    if (temp.get(`${item.name}`)) {
      temp.delete(`${item.name}`);
    } else {
      temp = new Map();
      temp.set(`${item.name}`, item.value);
    }
    setSelectedFilters(temp);
  };

  useEffect(() => {
    let temp = '';
    if (selectedFilters.size > 0) {
      temp = Array.from(selectedFilters.values()).join('');
    }
    setFilter(temp);
    setPageNo(1);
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
          startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
          endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
        },
      });
    }
  }, [tokenValue, pageNo, pageSize, filter, dateSelectionRange]);

  const checkSales = checkRouteType(pricipalWorkspaceDetails?.type) === 'sales';

  return (
    <>
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '98%',
          borderRadius: 10,
          // margin: 10,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: checkSales ? 20 : 10,
        }}
      >
        <View style={{ margin: 10 }}>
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
        </View>
        {response.isFetching ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <SchemesList
            schemes={response?.data?.promotions}
            onOpenDrawer={onOpenDrawer}
          />
        )}
        <FloatingAction
          actions={[
            {
              text: 'New Scheme',
              name: 'newScheme',
              icon: <img src={SVGS.File} />,
              textBackground: colors.darkCharcoal.color,
              textColor: colors.white.color,
              color: colors.darkCharcoal.color,
            },
          ]}
          onPressItem={() => {
            setOpenOptions(!openOptions);
            navigate(ROUTES.CREATE_SCHEMES_SCREEN);
          }}
          onPressMain={() => setOpenOptions(!openOptions)}
          onPressBackdrop={() => setOpenOptions(false)}
          visible={checkSales}
          color={
            openOptions ? colors.charlestonGrey.color : colors.venetianRed.color
          }
          overlayColor={colors.onyx.opacity20}
        />
      </LinearGradientCard>
      <SchemesDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        schemeId={selectedId}
      />
    </>
  );
};
