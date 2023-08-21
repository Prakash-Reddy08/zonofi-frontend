import {
  CfaDistributorSelectionModal,
  CreateReturnSearch,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
  ReturnDraftList,
} from '@zonofi/commerce-masters-stack';
import {
  BatchSearchRequest,
  CreateReturnData,
  FetchReturnOrderDetailsResponse,
  ReturnOrderLine,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKeyList,
  getSelectedCfa,
  getSelectedCustomerDetails,
  updateSearchKeyList,
  useAppSelector,
  useBatchSearchMutation,
  useGetProductsListMutation,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  Tag,
  ThemeContext,
  colors,
  LoadingSpinner,
  Strings,
  AllReturnTypes,
  ReturnOrderLineStatusEnum,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import moment from 'moment';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import _, { sum } from 'lodash';

interface ManualReturnScreenProps {
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  returnLines: CreateReturnData[];
  setReturnLines: (val: CreateReturnData[]) => void;
  returnDetails?: Partial<FetchReturnOrderDetailsResponse>;
  updateDetails?: (val: Partial<FetchReturnOrderDetailsResponse>) => void;
  updateLines?: (val: ReturnOrderLine[]) => void;
  goBack: () => void;
}

export const ManualReturnScreen: React.FC<ManualReturnScreenProps> = ({
  isEdit,
  setIsEdit,
  returnLines,
  setReturnLines,
  returnDetails,
  updateDetails,
  updateLines,
  goBack,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const createColumnConfig = UseTableConfigSelector('ManualReturn');
  const submitColumnConfig = UseTableConfigSelector('DraftReturn');

  const searchKeyList = useAppSelector(getSearchKeyList);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [search] = useBatchSearchMutation();
  const [fetchProducts] = useGetProductsListMutation();
  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  // const [openCalender, setOpenCalender] = useState(false);
  // const [dateSelectionRange, setDateSelectionRange] = useState({
  //   startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  //   endDate: new Date(moment().format('YYYY-MM-DD')),
  // });
  const [showSearchCard, setShowSearchCard] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [remainingSearchKeys, setRemainingSearchKeys] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('batch');
  const [searchedData, setSearchedData] = useState<CreateReturnData[]>([]);
  const [openSelectionModal, setOpenSelectionModal] = useState(false);

  const customerId = useMemo(
    () =>
      returnDetails?.customerId ||
      selectedCustomer?.id ||
      selectedPrincipal?.inviteId,
    [returnDetails, selectedCustomer, selectedPrincipal?.inviteId]
  );

  const payload: BatchSearchRequest = {
    sellerWorkspace: selectedPrincipal?.sellerId,
    batchCodes: [],
    productVariantIds: [],
    includeProduct: true,
    includeInvoice: true,
    customerId: customerId,
    doPartialSearch: false,
  };

  const batchSearch = async (pvIds: number[]) => {
    setSearchLoading(true);
    const isSearch = !_.isUndefined(searchKeyList);
    const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
    const allPvIds = returnLines
      .filter((x) => x.batches?.length < 2)
      .map((x) => x.productVariant.id);
    const allValues = new Set();
    const newPvIds: number[] = pvIds.reduce((acc, x) => {
      if (!isSearch || (!allPvIds.includes(x) && !acc.includes(x))) {
        acc.push(x);
      }
      return acc;
    }, []);
    let temp: CreateReturnData[] = returnLines;
    if (newPvIds.length) {
      const response = await search({
        ...payload,
        productVariantIds: newPvIds,
      }).unwrap();

      temp = response.reduce<CreateReturnData[]>((acc, item) => {
        const { productVariantId, batchCode, invoiceLines, category } = item;
        let index = acc.findIndex(
          (x) => x.productVariant.id === productVariantId
        );

        if (index === -1) {
          index = acc.length;
          const newReturnData: CreateReturnData = {
            id: index,
            batches: [],
            selectedBatch: item,
            productVariant: {
              id: productVariantId,
              sku: item.productVariant.sku,
              name: item.productVariant.skuName,
            },
            quantity: 0,
            deleted: false,
            selectedInvoice:
              invoiceLines && !_.isEmpty(invoiceLines)
                ? invoiceLines[0]
                : undefined,
            returnType: AllReturnTypes.NotSold,
            status:
              category === 'expired'
                ? ReturnOrderLineStatusEnum.Accepted
                : ReturnOrderLineStatusEnum.Rejected,
          };

          acc = [newReturnData, ...acc];
        }

        const curr = acc[0];

        if (curr.deleted) {
          curr.deleted = false;
        }
        const existingBatches = new Set(curr.batches?.map((x) => x.id));
        if (!existingBatches.has(item.id)) {
          if (!curr.batches) {
            curr.batches = [];
          }
          curr.batches?.push(item);
          if (
            isSearch &&
            selectedCategory === 'batch' &&
            searchKeys.includes(batchCode.toLowerCase())
          ) {
            curr.selectedBatch = item;
            curr.selectedInvoice =
              invoiceLines && !_.isEmpty(invoiceLines)
                ? invoiceLines[0]
                : undefined;
          }
        }
        acc[0] = curr;
        return acc;
      }, returnLines);

      setReturnLines(temp);
    }

    if (selectedCategory === 'batch') {
      temp.forEach((item) => {
        item.batches?.forEach((batch) => {
          const batchCode = batch?.batchCode?.toLowerCase();
          if (batchCode) {
            allValues.add(batchCode);
          }
        });
      });
    } else if (selectedCategory === 'product') {
      temp.forEach((item) => {
        const sku = item?.productVariant?.sku?.toLowerCase();
        if (sku) {
          allValues.add(sku);
        }
      });
    }

    const remainingKeys = searchKeys?.filter((x) => !allValues.has(x));

    setShowSearchCard(!_.isEmpty(remainingKeys));
    setRemainingSearchKeys(remainingKeys || []);

    dispatch(updateSearchKeyList([]));
    setSearchLoading(false);
  };

  useEffect(() => {
    if (isEdit) {
      if (selectedPrincipal?.isCfa) {
        const temp = returnLines.map((x) => {
          return {
            ...x,
            returnType:
              x.returnType || (x.selectedBatch.category === 'E' ? 'IP' : 'NS'),
            status: ['ACCEPTED', 'REJECTED'].includes(x.status)
              ? x.status
              : x.selectedBatch.category === 'E'
              ? 'ACCEPTED'
              : 'REJECTED',
          };
        });
        setReturnLines(temp);
      }
      const pvIds = returnLines.map(({ productVariant }) => productVariant.id);
      batchSearch(pvIds);
    }
  }, [isEdit]);

  useEffect(() => {
    if (!selectedCfa?.id && returnDetails?.id === 0) {
      setOpenSelectionModal(true);
    }
  }, [selectedCfa, returnDetails]);

  const handleSearchEnter = async () => {
    if (isEdit && !_.isEmpty(searchKeyList)) {
      let pvIds: number[] = [];

      if (selectedCategory === 'batch') {
        const response = await search({
          ...payload,
          batchCodes: searchKeyList,
        }).unwrap();
        pvIds = response.map(({ productVariantId }) => productVariantId);
      } else if (selectedCategory === 'product') {
        const productPromises = searchKeyList.map(async (searchKey) => {
          const product = await fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: { customerId: customerId },
            body: { skuCode: searchKey },
          }).unwrap();
          if (product.products.length)
            return product.products[0].productVariants[0].id;
        });
        pvIds = await Promise.all(productPromises);
      }

      batchSearch(pvIds);
    } else {
      let temp: CreateReturnData[] = [];
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());

      if (selectedCategory === 'batch') {
        temp = returnLines.filter(({ selectedBatch }) =>
          searchKeys.includes(selectedBatch.batchCode.toLowerCase())
        );
      } else if (selectedCategory === 'product') {
        temp = returnLines.filter(({ productVariant }) =>
          searchKeys.includes(productVariant.sku)
        );
      }

      setSearchedData(temp);
    }
  };

  const renderSearchCard = () => {
    return (
      <View
        style={[
          {
            backgroundColor: theme.table.linearGradient.primary,
          },
          styles.searchCard,
        ]}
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

  return (
    <View style={styles.container}>
      <ReturnDetailsHeader
        id={returnDetails?.id}
        status={returnDetails?.status || 'DRAFT'}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        goBack={goBack}
        cfaId={returnDetails?.cfaId || selectedCfa?.id}
        returnLines={returnLines}
        refNumber={returnDetails?.refOrderNumber}
        customerId={returnDetails?.customerId}
        updateDetails={updateDetails}
        updateLines={updateLines}
      />
      <ReturnDetailsSummary
        status={returnDetails?.status || 'DRAFT'}
        createdByName={returnDetails?.createdByName || 'You'}
        createdAt={
          returnDetails?.createdAt
            ? moment(returnDetails?.createdAt).format('DD/MM/YYYY, hh:mm A')
            : moment().format('DD/MM/YYYY, hh:mm A')
        }
        source={'manual'}
        returnAmt={sum(
          returnLines
            ?.filter((currLine) => !currLine?.deleted && !currLine.isParent)
            ?.map(
              (x) =>
                x?.selectedInvoice?.listPrice ||
                Number(x?.selectedBatch?.listPrice) * x.quantity
            )
        )}
        skuCount={
          returnLines?.filter((x) => !x.deleted)?.length !== 0
            ? returnLines?.filter((x) => !x.deleted)?.length.toString()
            : '-'
        }
        cfaName={
          selectedPrincipal?.isCfa ? selectedCustomer?.name : selectedCfa?.name
        }
      />
      <LinearGradientCard cardStyle={styles.cardContainer}>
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
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.batchCategory,
                ListInputItemOptions.returnType,
                ListInputItemOptions.returnLineStatus,
              ],
            }}
            // calendar={{
            //   open: openCalender,
            //   setOpen: setOpenCalender,
            //   dateSelectionRange: dateSelectionRange,
            //   setDateSelectionRange: setDateSelectionRange,
            // }}
          />
        </View>
        <View style={{ zIndex: -1, flex: 1 }}>
          <View style={styles.banner}>
            <Text style={[theme.fontConfig.regular, styles.bannerText]}>
              {Strings.DRAFT_RETURN_INFO}
            </Text>
          </View>
          {_.isEmpty(returnLines) && searchLoading ? (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <LoadingSpinner size={'large'} />
            </View>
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
      {!selectedPrincipal?.isCfa && (
        <CfaDistributorSelectionModal
          open={openSelectionModal}
          onClose={() => setOpenSelectionModal(false)}
          onSubmit={() => {
            setOpenSelectionModal(false);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: 10, flex: 1, paddingBottom: 10 },
  cardContainer: {
    paddingVertical: 10,
    flex: 1,
    borderRadius: 4,
  },
  banner: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.antiqueWhite.opacity40,
    height: 24,
  },
  bannerText: {
    fontSize: 12,
    color: colors.milkChocolate.color,
    textAlign: 'center',
  },
  searchCard: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
