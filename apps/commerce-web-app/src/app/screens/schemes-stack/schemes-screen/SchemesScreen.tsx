import React, { useContext, useEffect, useState } from 'react';
// import { SchemesList, SchemesDetailsDrawer } from '@zonofi/commerce-schemes-stack';
import { SchemesList, SchemeDetailsDrawer } from '@zonofi/commerce-masters-stack';
import {
  Button,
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
  ErrorVariants,
  ListInputItemOptions,
  ProductDetails,
  StringInputItemOptions,
  dispatch,
  getPrincipalWorkspaceDetails,
  getToken,
  showToast,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetAllSchemesQuery,
  useLazyGetUserQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { FloatingAction } from 'react-native-floating-action';
import { View, StyleSheet, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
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
  const [schemeStatus, setSchemeStatus] = useState('')
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [openOptions, setOpenOptions] = useState(false);
  const [post, submitResponse] = useGetProductsListMutation();
  const [pageDetails, setPageSize] = useState(20);
  const [editableView, setEditableView] = useState(false);
  const [checkId, setCheckId] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const currentTheme = useContext(ThemeContext);
  const [searchTerm, setSearchTerm] = useState('');
  const editIcon = pricipalWorkspaceDetails?.type === 'S';
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [toast, setToast] = useState(false);
  const [postActiveOrder, postActiveOrderResponse] =
    useUpdateActiveOrderItemMutation();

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
    _.isEmpty(checkId) &&
      checkId.forEach((productId) =>
        setSelectedIds([...selectedIds, productId])
      );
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

  const addItemsToCart = () => {
    !postActiveOrderResponse.isLoading &&
      selectedIds.length > 0 &&
      postActiveOrder({
        sellerWorkspaceId: pricipalWorkspaceDetails?.sellerId,
        body: {
          customerId: pricipalWorkspaceDetails?.inviteId,
          sellerWorkspaceId: pricipalWorkspaceDetails?.sellerId,
          lines: selectedIds.map((id) => {
            const quantity = response?.data?.promotions.find((promotion) =>
              promotion.variantIdsX.includes(id)
            ).minimumQty;
            return { productVariantId: Number(id), quantity: Number(quantity) };
          }),
        },
      });
  };

  useEffect(() => {
    selectedIds.length > 0 ? setToast(true) : setToast(false);
  }, [selectedIds]);

  useEffect(() => {
    //TODO: Error handing and dispatch better do it in API
    if (
      postActiveOrderResponse?.isSuccess &&
      !_.isEmpty(postActiveOrderResponse?.data?.errors)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${postActiveOrderResponse?.data?.errors[0]?.msg}${postActiveOrderResponse?.data?.errors[0]?.productVariantId}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (postActiveOrderResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(postActiveOrderResponse?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [postActiveOrderResponse]);

  const checkSales = checkRouteType(pricipalWorkspaceDetails?.type) === 'sales';

  return (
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
            setDateSelectionRange={setDateSelectionRange}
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
          {toast && (
            <View
              style={{
                zIndex: 9999,
                width: wp(91),
                height: hp(7),
                borderRadius: 6,
                backgroundColor: theme.feed.background,
                marginHorizontal: wp(1),
                justifyContent: 'space-between',
                paddingHorizontal: wp(2),
                position: 'absolute',
                bottom: 20,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >{`${selectedIds.length} Products Selected`}</Text>
              {/* <View style={styles.button}> */}
              <Button
                variant={'gradient'}
                text={'Add to Cart'}
                onPress={() => {
                  addItemsToCart();
                }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  { fontFamily: theme.fontConfig.semiBold.fontFamily },
                ]}
                style={{
                  paddingVertical: 18,
                  borderRadius: 10,
                  paddingHorizontal: 13,
                }}
              />
              {/* </View> */}
            </View>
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
        <SchemeDetailsDrawer
          open={open}
          onClose={onCloseDrawer}
          schemeId={selectedId}
          enableIcon={true}
        />
      </LinearGradient>
  );
};

const styles = StyleSheet.create({
  buttonText: {
    // ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: { paddingHorizontal: '2%', paddingVertical: '1%' },
});