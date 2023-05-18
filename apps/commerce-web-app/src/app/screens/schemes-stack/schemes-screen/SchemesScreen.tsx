import React, { useContext, useEffect, useState } from 'react';
import { SchemesDetailsDrawer } from '@zonofi/commerce-schemes-stack';
import { SchemesList } from '@zonofi/commerce-masters-stack';
import {
  checkRouteType,
  colors,
  LinearGradientCard,
  LoadingSpinner,
  SchemeTypes,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import { CustomHeader, Header, SVGS } from '@zonofi/commerce-design-system';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  getPrincipalWorkspaceDetails,
  getToken,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetAllSchemesQuery,
  useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { FloatingAction } from 'react-native-floating-action';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const Filters = [
  { name: 'Buy X Get Y Free', value: [SchemeTypes.BUYXGETY] },
  { name: 'Product Discount', value: [SchemeTypes.PRODUCTDISCOUNT] },
];

export const SchemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const tokenValue = useAppSelector(getToken);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;
  // const [fetchUser] = useLazyGetUserQuery();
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
  const [post, submitResponse] = useGetProductsListMutation();
  const [pageDetails, setPageSize] = useState(20);
  const [editableView, setEditableView] = useState(false);
  const [checkId, setCheckId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const currentTheme = useContext(ThemeContext);
  const [searchTerm, setSearchTerm] = useState('');
  const editIcon = pricipalWorkspaceDetails?.type === 'S';
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const { theme } = currentTheme;
  const onOpenDrawer = (id: number) => {
    setOpen(true);
    setSelectedId(id);
  };
  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId(0);
  };
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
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
    post({
      workspaceId: sellerWorkspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageDetails,
      },
      body: {
        // searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCFAs: true,
        includeCollections: true,
      },
    });
  }, []);

  useEffect(() => {
    checkId !== 0 && setSelectedIds([...selectedIds, checkId]);
  }, [checkId]);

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
      // fetchUser();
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

  useEffect(() => {
    editIcon
      ? productSearch({
          workspaceId: sellerWorkspaceId,
          params: {
            pageNo: pageNo,
            pageSize: pageDetails,
          },
          body: {
            searchKey: searchTerm,
            includeFacets: true,
            includeDivisions: true,
            includeCollections: true,
            includeCFAs: true,
          },
        })
      : productSearch({
          workspaceId: sellerWorkspaceId,
          params: {
            pageNo: pageNo,
            pageSize: pageDetails,
            customerWorksapceId: pricipalWorkspaceDetails?.customerId,
          },
          body: {
            searchKey: searchTerm,
            includeFacets: true,
            includeDivisions: true,
            includeCollections: true,
            includeCFAs: true,
          },
        });
  }, [searchTerm]);

  const checkSales = checkRouteType(pricipalWorkspaceDetails?.type) === 'sales';

  return (
    <>
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        style={{
          flex: 1,
          paddingBottom: '3.8%',
        }}
      >
        {/* <View style={{ margin: 10 }}> */}
        {/* <Header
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
        /> */}
        {/* </View> */}
        <View style={{ marginTop: editIcon ? hp(1) : hp(0), zIndex: 99999 }}>
          <CustomHeader
            heading={'Scheme'}
            includeFilter={true}
            includePagination={true}
            includeSearch={true}
            startRecord={response?.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            totalRecords={response.data?.totalRecords}
            setPageNo={setPageNo}
            pageNo={pageNo}
            lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
            listInputItemOptions={[
              ListInputItemOptions.schemeActiveStatus,
              ListInputItemOptions.schemeType,
            ]}
            stringInputItemOptions={[StringInputItemOptions.skuCode]}
            onSelect={onSelectPage}
            data={productSearchResponse?.data?.products}
            searchText={searchTerm}
            setSearchText={setSearchTerm}
            includeCalendar={true}
            // left={
            //   <View>
            //     <Text>{productSearchResponse?.data?.products}</Text>
            //   </View>
            // }
            // right={
            //   <View>
            //     <Text>View Details</Text>
            //   </View>
            // }
          />
        </View>
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: editIcon ? '96%' : '97%',
            borderRadius: 10,
            marginHorizontal: 10,
            // marginTop: appliedFilters ? 0 : 10,
            position: 'relative',
            zIndex: 0,
          }}
        >
          {response.isFetching ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <SchemesList
              schemes={response?.data?.promotions}
              onOpenDrawer={onOpenDrawer}
              data={response}
              setEditableView={setEditableView}
              setIsOpen={setIsOpen}
              setSelectedId={setSelectedId}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              setCheckId={setCheckId}
              isFilterSelected={isFilterSelected}
              sortDirection={sortDirection}
              setSortBy={setSortBy}
              setSortDirection={setSortDirection}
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
              openOptions
                ? colors.charlestonGrey.color
                : colors.venetianRed.color
            }
            overlayColor={colors.onyx.opacity20}
          />
        </LinearGradientCard>
        <SchemesDetailsDrawer
          open={open}
          onClose={onCloseDrawer}
          schemeId={selectedId}
        />
      </LinearGradient>
    </>
  );
};
