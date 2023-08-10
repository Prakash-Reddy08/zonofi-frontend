import {
  CreateReturnSearch,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
  ReturnDraftList,
} from '@zonofi/commerce-masters-stack';
import {
  BatchSearchRequest,
  CreateReturnData,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKeyList,
  getSelectedCfa,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  updateSearchActive,
  updateSearchKeyList,
  useAppSelector,
  useBatchSearchMutation,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  Tag,
  ThemeContext,
  colors,
  LoadingSpinner,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Text, View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import moment from 'moment';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import _, { sum } from 'lodash';

export const ManualReturnScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();

  const createColumnConfig = UseTableConfigSelector('ManualReturn');
  const submitColumnConfig = UseTableConfigSelector('DraftReturn');

  const searchKeyList = useAppSelector(getSearchKeyList);
  const [search, searchResults] = useBatchSearchMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchProducts, product] = useGetProductsListMutation();
  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipalName = selectedPrincipal?.spaceName;

  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [showSearchCard, setShowSearchCard] = useState(false);

  const [data, setData] = useState<CreateReturnData[]>([]);
  const [remainingSearchKeys, setRemainingSearchKeys] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('batch');
  const [isEditMode, setIsEditMode] = useState(true);
  const [searchedData, setSearchedData] = useState<CreateReturnData[]>([]);

  let payload: BatchSearchRequest = {
    sellerWorkspace: selectedPrincipal?.sellerId,
    batchCodes: [],
    productVariantIds: [],
    includeProduct: true,
    includeInvoice: true,
    customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
    doPartialSearch: false,
  };

  const handleSearchEnter = () => {
    if (isEditMode) {
      if (selectedCategory === 'batch') {
        payload = { ...payload, batchCodes: searchKeyList };
        search(payload);
      } else if (selectedCategory === 'product') {
        const pvIds: number[] = [];
        searchKeyList.map(async (searchKey) => {
          const product = await fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: { customerId: selectedPrincipal?.inviteId },
            body: { skuCode: searchKey },
          }).unwrap();
          pvIds.push(product.products[0].productVariants[0].id);
        });
        payload = { ...payload, productVariantIds: pvIds };
        search(payload);
      }
    } else {
      let temp: CreateReturnData[] = [];
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
      if (selectedCategory === 'batch') {
        temp = data.filter((x) =>
          searchKeys.includes(x.selectedBatch.batchCode.toLowerCase())
        );
      } else if (selectedCategory === 'product') {
        temp = data.filter((x) => searchKeys.includes(x.productVariant.sku));
      }
      setSearchedData(temp);
    }
  };

  useEffect(() => {
    if (searchResults.isSuccess && searchResults.data) {
      const allIds = data.map((x) => x.id);
      const temp: CreateReturnData[] = searchResults.data
        .filter((item) => !allIds.includes(item.id))
        .map((x) => {
          let obj: CreateReturnData = {
            id: x.id,
            batches: [x],
            selectedBatch: x,
            productVariant: {
              id: x.productVariantId,
              sku: x.productVariant.sku,
              name: x.productVariant.skuName,
            },
            quantity: 0,
            deleted: false,
          };
          if (x.invoiceLines && !_.isEmpty(x.invoiceLines)) {
            obj = { ...obj, selectedInvoice: x.invoiceLines[0] };
          }
          return obj;
        });
      setData([...data, ...temp]);
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
      let allValues: string[] = [];
      if (selectedCategory === 'batch') {
        allValues = searchResults?.data.map((x) => x?.batchCode?.toLowerCase());
      } else if (selectedCategory === 'product') {
        allValues = searchResults?.data.map((x) =>
          x?.productVariant?.sku?.toLowerCase()
        );
      }
      const remainingKeys = searchKeys?.filter((x) => !allValues?.includes(x));
      if (_.isEmpty(remainingKeys)) {
        setShowSearchCard(false);
        setRemainingSearchKeys([]);
      } else {
        setShowSearchCard(true);
        setRemainingSearchKeys(remainingKeys);
      }
      dispatch(updateSearchKeyList([]));
    }
  }, [searchResults]);

  const renderSearchCard = () => {
    return (
      <View
        style={{
          backgroundColor: theme.table.linearGradient.primary,
          paddingHorizontal: 12,
          paddingVertical: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              color: theme.status.danger,
            }}
          >
            {`These ${
              selectedCategory === 'batch' ? 'batches' : 'products'
            } are not found:`}
          </Text>
          {remainingSearchKeys?.map((item: string) => (
            <Tag style={theme.searchKeyTags} label={item} />
          ))}
        </View>
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 12,
            color: theme.status.success,
          }}
          onPress={() => setShowSearchCard(false)}
        >
          Clear Results
        </Text>
      </View>
    );
  };

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    if (!selectedPrincipal?.isCfa) {
      selectedPrincipalName &&
        navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            ALL_ROUTES.RETURNS_LIST
        );
    } else {
      navigate(ALL_ROUTES.RETURNS_LIST, {
        state: { parentPath: location.pathname },
      });
    }
    dispatch(updateSearchKeyList([]));
    dispatch(updateSearchActive(false));
  };

  return (
    <View style={{ paddingHorizontal: 10, flex: 1, paddingBottom: 10 }}>
      <ReturnDetailsHeader
        status={'DRAFT'}
        isNew={true}
        isEmpty={
          _.isEmpty(data) ||
          data.some((x) => _.isUndefined(x.quantity) || x.quantity === 0)
        }
        isEdit={isEditMode}
        setIsEdit={setIsEditMode}
        goBack={goBack}
        cfaId={selectedCfa?.id}
      />
      <ReturnDetailsSummary
        status={'DRAFT'}
        createdByName={'You'}
        createdAt={moment().format('DD/MM/YYYY, hh:mm A')}
        source={'manual'}
        returnAmt={sum(
          data.map(
            (x) =>
              x?.selectedInvoice?.listPrice ||
              Number(x?.selectedBatch?.listPrice)
          )
        )}
        skuCount={data.length !== 0 ? data.length.toString() : '-'}
        cfaName={
          selectedPrincipal?.isCfa ? selectedCustomer?.name : selectedCfa?.name
        }
      />
      <LinearGradientCard
        cardStyle={{
          paddingVertical: 10,
          flex: 1,
          borderRadius: 4,
        }}
      >
        <View style={{ paddingHorizontal: 20, zIndex: -1 }}>
          <CustomHeader
            left={['search']}
            right={['filter', 'calendar']}
            search={{
              custom: (
                <CreateReturnSearch
                  handleSearch={handleSearchEnter}
                  renderSearchCard={renderSearchCard}
                  showSearchCard={showSearchCard}
                  selectedCategory={selectedCategory}
                  onSelectCategory={(options, id) =>
                    setSelectedCategory(
                      options
                        .find((x) => x.id === id)
                        ?.mainText?.toLocaleLowerCase() ?? ''
                    )
                  }
                />
              ),
            }}
            filter={{ listInputItemOptions: [] }}
            calendar={{
              open: openCalender,
              setOpen: setOpenCalender,
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
            }}
          />
        </View>
        <View style={{ zIndex: -1 }}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.antiqueWhite.opacity40,
              height: 24,
            }}
          >
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 12,
                color: colors.milkChocolate.color,
                textAlign: 'center',
              }}
            >
              PTS and Values shown here are subject to change based on GST
              exemption, actual selling price and principal discretion. All
              values are exclusive of tax.
            </Text>
          </View>
          {_.isEmpty(data) && searchResults?.isLoading ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <ReturnDraftList
              columnConfig={
                isEditMode ? createColumnConfig : submitColumnConfig
              }
              data={
                !isEditMode && !_.isEmpty(searchKeyList) ? searchedData : data
              }
              setData={setData}
              isEdit={isEditMode}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
