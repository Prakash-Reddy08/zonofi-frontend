import React, { useContext, useEffect, useState } from 'react';
import {
  SchemesList,
  SchemeDetailsDrawer,
  schemeStatus,
  ProductSearchCard,
  SchemesSearchCard,
} from '@zonofi/commerce-masters-stack';
import {
  Button,
  checkRouteType,
  colors,
  highlight,
  LinearGradientCard,
  LoadingSpinner,
  SchemeTypes,
  ThemeContext,
} from '@zonofi/shared';
import {
  CustomHeader,
  EmptyView,
  Header,
  SVGS,
} from '@zonofi/commerce-design-system';
import {
  ErrorVariants,
  ListInputItemOptions,
  StringInputItemOptions,
  dispatch,
  getPrincipalWorkspaceDetails,
  getToken,
  showToast,
  useAppSelector,
  useGetAllSchemesMutation,
  useUpdateActiveOrderItemMutation,
  getSearchKey,
  getAppliedFilters,
  getFiltersActive,
  updatePaginationKey,
  useGetSchemeFilterMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { View, StyleSheet, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _, { min } from 'lodash';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
interface DateSelect {
  startDate: string | Date;
  endDate: string | Date;
}

export const SchemesScreen: React.FC = () => {
  // State Hooks
  const [pageNo, setPageNo] = useState(1);
  const [isFilterSelected, setIsFilterSelected] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  const [open, setOpen] = useState(false);
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [pageDetails, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [skuCode, setSkuCode] = useState('');
  const [isSearched, setIsSearched] = useState(false);

  // Redux Selector
  const tokenValue = useAppSelector(getToken);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;
  const isFiltersActive = useAppSelector(getFiltersActive);

  // Custom Hooks
  const [fetch, response] = useGetAllSchemesMutation();
  const [fetchFilter, filterResponse] = useGetSchemeFilterMutation();

  const [fetchSearchSchemes, searchSchemesResponse] =
    useGetAllSchemesMutation();
  const [fetchSearchEnter, searchEnterResponse] = useGetAllSchemesMutation();
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [postActiveOrder, postActiveOrderResponse] =
    useUpdateActiveOrderItemMutation();
  const searchKey = useAppSelector(getSearchKey);

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  // Other Variables
  const currentTheme = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const editIcon = pricipalWorkspaceDetails?.type === 'S';
  const { theme } = currentTheme;
  const hasPromotions = response?.data?.promotions.length > 0;
  const [isOpen, setIsOpen] = React.useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);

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

  useEffect(() => {
    fetchFilter({
      principalWorkspaceId: sellerWorkspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageDetails,
        skuCode: skuCode,
        sortDirection: sortBy ? sortDirection : '',
        sortBy: sortBy,
        dispatchFilters: true,
        body: {
          cfaFilter: [],
          divisionFilter: [],
        },
      },
    });
  }, []);

  const getData = (
    filter: {
      promotionType: string;
      status: string;
    },
    divisionFilter: string[],
    cfaFilter: string[],
    dispatchFilters?: boolean,
    startDate?: Date,
    endDate?: Date
  ) => {
    if (sortBy === 'freeQty') {
      filter.promotionType = 'buy_x_get_y_free';
    } else if (sortBy === 'discount') {
      filter.promotionType = 'product_discount';
    }
    fetch({
      principalWorkspaceId: sellerWorkspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageDetails,
        skuCode: skuCode,
        sortDirection: sortBy ? sortDirection : '',
        sortBy: sortBy,
        dispatchFilters: dispatchFilters,
        body: {
          cfaFilter: cfaFilter,
          divisionFilter: divisionFilter,
        },
        ...filter,
        startDate: moment(
          startDate ? startDate : dateSelectionRange.startDate,
          'DD/MM/YYYY'
        ).format('YYYY-MM-DD'),
        endDate: moment(
          endDate ? endDate : dateSelectionRange.endDate,
          'DD/MM/YYYY'
        ).format('YYYY-MM-DD'),
      },
    });
  };

  useEffect(() => {
    if (_.isEmpty(searchTerm)) {
      const selectedFilters =
        appliedFilters?.listInputItem &&
        Object.entries(appliedFilters?.listInputItem);

      const selectedDateFilters = appliedFilters?.calendarInputItem
        ? Object.entries(appliedFilters.calendarInputItem).flat(1)
        : [''];
      const startDate =
        selectedDateFilters[0].length === 0
          ? new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
          : dateSelectionRange?.startDate;
      const endDate =
        selectedDateFilters[0].length === 0
          ? new Date(moment().format('YYYY-MM-DD'))
          : dateSelectionRange?.endDate;

      if (selectedFilters) {
        const selectedDivisions = appliedFilters?.listInputItem[
          ListInputItemOptions.divisions
        ]?.filter((x) => x.selected);
        const selectedCFAs =
          appliedFilters?.listInputItem[ListInputItemOptions.cfa];
        const selectedStatus =
          appliedFilters?.listInputItem[
            ListInputItemOptions.schemeActiveStatus
          ];
        const selectedSchemeType = appliedFilters?.listInputItem[
          ListInputItemOptions.schemeType
        ]?.find((x) => x?.selected === true)?.id;
        const filterResult = {
          status: selectedStatus?.find((x) => x?.selected === true)?.id,
          promotionType: selectedSchemeType,
        };

        getData(
          filterResult,
          selectedDivisions?.filter((x) => x?.selected)?.map((x) => x?.id) ??
            [],
          selectedCFAs?.filter((x) => x?.selected).map((x) => x?.id) ?? [],
          true,
          startDate,
          endDate
        );
        setIsFilterSelected(true);
      } else {
        if (!appliedFilters?.stringInputItem && !appliedFilters['SKU Code']) {
          getData(
            { status: '', promotionType: '' },
            [],
            [],
            true,
            startDate,
            endDate
          );
        } else {
          getData(
            { status: '', promotionType: '' },
            [],
            [],
            true,
            startDate,
            endDate
          );
        }
      }
      if (appliedFilters) {
        const skuCode = appliedFilters?.stringInputItem
          ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
          : '';
        setSkuCode(skuCode);
      } else {
        handleSearch('searchTerm');
      }
    }
  }, [
    pricipalWorkspaceDetails,
    isSearched,
    pageNo,
    appliedFilters,
    pageDetails,
    skuCode,
    sortBy,
    sortDirection,
    editIcon,
    tokenValue,
    dateSelectionRange,
  ]);

  React.useEffect(() => {
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)
      : [''];
    if (selectedDateFilters[0].length === 0) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const handleSearch = (eventType: string) => {
    const params = {
      principalWorkspaceId: sellerWorkspaceId,
      params: {
        pageNo: 1,
        pageSize: pageDetails,
        searchKey: searchTerm,
      },
    };
    if (eventType === 'searchTerm') {
      fetchSearchSchemes(params);
    } else {
      const res = fetchSearchEnter(params);
      res.then((x) => {
        //@ts-ignore
        x?.data?.promotions && setIsSearchShow(true);
      });
    }
  };

  useEffect(() => {
    setShowSearchCard(true);
    handleSearch('searchTerm');
    // handleKeyDown()
  }, [searchTerm]);

  useEffect(() => {
    if (searchEnterResponse?.data?.promotions) {
      setIsSearchShow(true);
    }
  }, [searchEnterResponse]);

  const addItemsToCart = () => {
    !postActiveOrderResponse.isLoading &&
      selectedIds.length > 0 &&
      postActiveOrder({
        sellerWorkspaceId: pricipalWorkspaceDetails?.sellerId,
        body: {
          customerId: pricipalWorkspaceDetails?.inviteId,
          sellerWorkspaceId: pricipalWorkspaceDetails?.sellerId,
          lines: selectedIds.map((id) => {
            const scheme = response?.data?.promotions?.find(
              (promotion) => promotion.id === id
            );
            return scheme.promotionType === 'products_percentage_discount' ||
              scheme.promotionType === 'product_discount'
              ? {
                  productVariantId: Number(
                    JSON.parse(scheme.productVariantIds)[0]
                  ),
                  quantity: scheme.minimumQty ?? 1,
                }
              : {
                  productVariantId: Number(JSON.parse(scheme.variantIdsX)[0]),
                  quantity: scheme.qtyXFrom ?? 1,
                };
          }),
        },
      });
  };

  useEffect(() => {
    setPageNo(1);
  }, [isSearched, appliedFilters]);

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

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <SchemesSearchCard
        name={highlight(item?.name, searchKey)}
        sku={highlight(item?.sku[0], searchKey)}
        item={item}
        pts={item?.pts}
        minQty={item?.minimumQty}
        maxQty={item?.maximumQty}
        enableDivider={false}
      />
    );
  };
  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
  };

  return (
    <LinearGradientCard
      cardStyle={{
        margin: 8,
        marginTop: 0,
        borderRadius: 4,
        flex: 1,
      }}
    >
      <View style={{ paddingVertical: 10 }}>
        <CustomHeader
          heading={'Schemes'}
          includeFilter={true}
          includePagination={true}
          includeSearch={true}
          startRecord={response?.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          totalRecords={response.data?.totalRecords ?? 0}
          setPageNo={setPageNo}
          pageNo={pageNo}
          lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
          listInputItemOptions={[
            ListInputItemOptions.schemeActiveStatus,
            ListInputItemOptions.schemeType,
            ListInputItemOptions.divisions,
            ListInputItemOptions.cfa,
          ]}
          stringInputItemOptions={[StringInputItemOptions.skuCode]}
          onSelect={onSelectPage}
          searchText={searchTerm}
          setSearchText={setSearchTerm}
          includeCalendar={true}
          setIsSearched={setIsSearched}
          dateSelectionRange={dateSelectionRange}
          setDateSelectionRange={setDateSelectionRange}
          isOpen={openCalender}
          setIsOpen={setOpenCalender}
          pageDetails={pageDetails}
          isSearched={isSearched}
          data={searchSchemesResponse?.data?.promotions}
          handleKeyEnter={handleKeyEnter}
          renderSearchCard={showSearchCard && renderSearchCard}
          isShowSearchCard={true}
        />
        {isFilterSelected && <AppliedSmartFilterView />}
      </View>
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          zIndex: -1,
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
            ></View>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            {hasPromotions ? (
              <SchemesList
                schemes={
                  isSearchShow
                    ? searchEnterResponse?.data?.promotions
                    : response?.data?.promotions
                }
                onOpenDrawer={onOpenDrawer}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                isFilterSelected={isFilterSelected}
                sortDirection={sortDirection}
                setSortBy={setSortBy}
                setSortDirection={setSortDirection}
              />
            ) : (
              <EmptyView
                image={SVGS.NoSchemeIcon}
                header={'No schemes available.'}
                subHeader={''}
              />
            )}
          </>
        )}
        {selectedIds?.length > 0 && (
          <View
            style={{
              zIndex: 9999,
              width: wp(91),
              height: hp(7),
              borderRadius: 6,
              backgroundColor: theme.feed.background,
              marginHorizontal: wp(1),
              justifyContent: 'space-between',
              paddingHorizontal: wp(0.5),
              position: 'absolute',
              bottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
              borderColor: '#2B355F1A',
              borderWidth: 1,
              shadowColor: '#000000',
              shadowOffset: {
                width: 0,
                height: -2,
              },
              shadowOpacity: 0.2,
              shadowRadius: 2,
              elevation: 2,
            }}
          >
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >{`${selectedIds.length} Products Selected`}</Text>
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
                paddingVertical: 10,
                borderRadius: 10,
                paddingHorizontal: 15,
              }}
              icon={
                <Icon
                  type={'font-awesome'}
                  name={'arrow-circle-right'}
                  color={'white'}
                  size={16}
                  style={{ marginLeft: 8, marginTop: 3 }}
                />
              }
            />
          </View>
        )}
      </LinearGradientCard>
      <SchemeDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        schemeId={selectedId}
      />
    </LinearGradientCard>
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
