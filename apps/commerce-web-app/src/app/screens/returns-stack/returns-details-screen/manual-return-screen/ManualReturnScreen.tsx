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

interface ManualReturnScreenProps {
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  returnLines: CreateReturnData[];
  setReturnLines: (val: CreateReturnData[]) => void;
  returnDetails?: {
    id: number;
    refNumber: string;
    cfaId: string;
    cfaName: string;
    createdBy: string;
    createdAt: string;
  };
}

export const ManualReturnScreen: React.FC<ManualReturnScreenProps> = ({
  isEdit,
  setIsEdit,
  returnLines,
  setReturnLines,
  returnDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();

  const createColumnConfig = UseTableConfigSelector('ManualReturn');
  const submitColumnConfig = UseTableConfigSelector('DraftReturn');

  const searchKeyList = useAppSelector(getSearchKeyList);
  const [search, searchResults] = useBatchSearchMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchProducts] = useGetProductsListMutation();
  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipalName = selectedPrincipal?.spaceName;

  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [showSearchCard, setShowSearchCard] = useState(false);

  const [remainingSearchKeys, setRemainingSearchKeys] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('batch');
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

  const handleSearchEnter = async () => {
    if (isEdit && !_.isEmpty(searchKeyList)) {
      if (selectedCategory === 'batch') {
        payload = { ...payload, batchCodes: searchKeyList };
      } else if (selectedCategory === 'product') {
        const pvIds: number[] = [];
        await Promise.all(
          searchKeyList.map(async (searchKey) => {
            const product = await fetchProducts({
              workspaceId: selectedPrincipal?.sellerId,
              params: { customerId: selectedPrincipal?.inviteId },
              body: { skuCode: searchKey },
            }).unwrap();
            pvIds.push(product.products[0].productVariants[0].id);
          })
        );
        payload = { ...payload, productVariantIds: pvIds };
      }
      search(payload);
    } else {
      let temp: CreateReturnData[] = [];
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
      if (selectedCategory === 'batch') {
        temp = returnLines.filter((x) =>
          searchKeys.includes(x.selectedBatch.batchCode.toLowerCase())
        );
      } else if (selectedCategory === 'product') {
        temp = returnLines.filter((x) =>
          searchKeys.includes(x.productVariant.sku)
        );
      }
      setSearchedData(temp);
    }
  };

  useEffect(() => {
    if (searchResults.isSuccess && searchResults.data) {
      const temp = searchResults?.data?.reduce<CreateReturnData[]>((acc, x) => {
        const index = acc.findIndex(
          (item) => item.productVariant.id === x.productVariantId
        );
        if (index !== -1) {
          let curr = acc[index];
          curr = {
            ...curr,
            batches: !curr?.batches?.map((batch) => batch.id)?.includes(x.id)
              ? [...(curr?.batches || []), x]
              : curr?.batches,
          };
          if (selectedCategory === 'batch') {
            curr = {
              ...curr,
              selectedBatch: x,
              id: x.id,
              selectedInvoice:
                x.invoiceLines && !_.isEmpty(x.invoiceLines)
                  ? x.invoiceLines[0]
                  : undefined,
            };
          }
          acc[index] = curr;
        } else {
          acc.push({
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
            selectedInvoice:
              x.invoiceLines && !_.isEmpty(x.invoiceLines)
                ? x.invoiceLines[0]
                : undefined,
          });
        }
        return acc;
      }, returnLines);
      setReturnLines(temp);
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
        id={returnDetails?.id}
        status={'DRAFT'}
        isNew={_.isUndefined(returnDetails)}
        isEmpty={
          _.isEmpty(returnLines) ||
          returnLines?.some(
            (x) => _.isUndefined(x.quantity) || x.quantity === 0
          )
        }
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        goBack={goBack}
        cfaId={returnDetails?.cfaId || selectedCfa?.id}
        returnLines={returnLines}
        refNumber={returnDetails?.refNumber}
      />
      <ReturnDetailsSummary
        status={'DRAFT'}
        createdByName={returnDetails?.createdBy || 'You'}
        createdAt={
          returnDetails?.createdAt
            ? moment(returnDetails?.createdAt).format('DD/MM/YYYY, hh:mm A')
            : moment().format('DD/MM/YYYY, hh:mm A')
        }
        source={'manual'}
        returnAmt={sum(
          returnLines?.map(
            (x) =>
              x?.selectedInvoice?.listPrice ||
              Number(x?.selectedBatch?.listPrice)
          )
        )}
        skuCount={
          returnLines?.length !== 0 ? returnLines?.length.toString() : '-'
        }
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
        <View style={{ paddingHorizontal: 20 }}>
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
                  onSelectCategory={(options, id) => {
                    setSelectedCategory(
                      options
                        .find((x) => x.id === id)
                        ?.mainText?.toLocaleLowerCase() ?? ''
                    );
                    dispatch(updateSearchKeyList([]));
                    setShowSearchCard(false);
                  }}
                />
              ),
            }}
            // filter={{ listInputItemOptions: [] }}
            // calendar={{
            //   open: openCalender,
            //   setOpen: setOpenCalender,
            //   dateSelectionRange: dateSelectionRange,
            //   setDateSelectionRange: setDateSelectionRange,
            // }}
          />
        </View>
        <View style={{ zIndex: -1, flex: 1 }}>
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
          {_.isEmpty(returnLines) && searchResults?.isLoading ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <ReturnDraftList
              columnConfig={isEdit ? createColumnConfig : submitColumnConfig}
              data={
                !isEdit && !_.isEmpty(searchKeyList)
                  ? searchedData
                  : returnLines
              }
              setData={setReturnLines}
              isEdit={isEdit}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
