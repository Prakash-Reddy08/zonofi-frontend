import {
  CreateReturnSearch,
  HeadDivisionDropDown,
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
  getSelectedHeadDivision,
  showToast,
  getSelectedCategory,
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
  ErrorVariants,
  Modal,
  Button,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  UseTableConfigSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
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
  getReturnDetails: () => void;
  lrError?: boolean;
  setLRError?: (value: boolean) => void;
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
  getReturnDetails,
  lrError,
  setLRError,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const createColumnConfig = UseTableConfigSelector('ManualReturn');
  const submitColumnConfig = UseTableConfigSelector('DraftReturn');

  const searchKeyList = useAppSelector(getSearchKeyList);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [search, searchResponse] = useBatchSearchMutation();
  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedHeadDivison = useAppSelector(getSelectedHeadDivision);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedReturnCategory = useAppSelector(getSelectedCategory);
  const [showSearchCard, setShowSearchCard] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [remainingSearchKeys, setRemainingSearchKeys] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('batch');
  const [searchedData, setSearchedData] = useState<CreateReturnData[]>([]);
  const [isSelected, setIsSelected] = useState({
    selected: false,
    category: '',
  });

  const [openHeadDivisionModal, setOpenHeadDivisionModal] = useState(false);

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
    headDivisionId: returnDetails?.headDivisionId || selectedHeadDivison?.id,
    category: selectedReturnCategory.id,
  };

  const loggedInUserType = useGetLoggedInUserType();

  const createReturnLine = async (newPvIds: number[]) => {
    const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
    const allValues = new Set();

    newPvIds = newPvIds?.filter((pvId) => pvId !== null);

    if (newPvIds.length) {
      const res = await search({
        ...payload,
        productVariantIds: newPvIds,
        sendErrMsg: false,
      });
      // @ts-ignore
      const response = res?.data;
      // @ts-ignore
      if (!res?.error || !_.isEmpty(response?.errorMsg)) {
        setShowSearchCard(!_.isEmpty(searchKeys));
        setRemainingSearchKeys(searchKeys || []);
        dispatch(updateSearchKeyList([]));
        dispatch(
          showToast({
            canDisplay: true,
            message: response?.errorMsg?.join(),
            responseStatus: 'WARNING',
            type: ErrorVariants.WARNING,
          })
        );
      }

      const newLines: CreateReturnData[] = [];
      let count = 0;

      response?.response.forEach((item) => {
        const {
          productVariantId,
          batchCode,
          invoiceLines,
          category,
          returnType,
          status,
        } = item;
        if (
          newLines.some((line) => line.productVariant.id === productVariantId)
        ) {
          const line = newLines?.find(
            (line) => line.productVariant.id === productVariantId
          );

          line.batches.push(item);

          if (searchKeys?.includes(batchCode.toLowerCase())) {
            line.selectedBatch = item;
            if (
              !line.selectedInvoice &&
              invoiceLines &&
              !_.isEmpty(invoiceLines)
            )
              line.selectedInvoice = invoiceLines[0];
            if (!line.returnType) {
              if (returnType) {
                line.returnType = returnType;
              } else {
                line.returnType = AllReturnTypes.NotSold;
              }
            }
            if (!line.status) {
              if (status) {
                line.status = status;
              } else {
                line.status =
                  category === 'expired'
                    ? ReturnOrderLineStatusEnum.Accepted
                    : ReturnOrderLineStatusEnum.Rejected;
              }
            }
          }
        } else {
          const newReturnLine: CreateReturnData = {
            id: returnLines.length + count++,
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
            edited: true,
          };

          if (searchKeys?.includes(batchCode.toLowerCase())) {
            newReturnLine.batches.push(item);
            if (!newReturnLine.returnType) {
              if (returnType) {
                newReturnLine.returnType = returnType;
              } else {
                newReturnLine.returnType = AllReturnTypes.NotSold;
              }
            }
            if (!newReturnLine.status) {
              if (status) {
                newReturnLine.status = status;
              } else {
                newReturnLine.status =
                  category === 'expired'
                    ? ReturnOrderLineStatusEnum.Accepted
                    : ReturnOrderLineStatusEnum.Rejected;
              }
            }
          }
          newLines.push(newReturnLine);
        }
      });
      const filteredSelectedLines = newLines?.filter(
        (item) => item?.selectedBatch?.category === selectedReturnCategory.id
      );
      if (filteredSelectedLines?.length !== newLines?.length) {
        setIsSelected({
          selected: true,
          category:
            selectedReturnCategory.id === 'notExpired'
              ? 'Expired'
              : 'Not Expired',
        });
        setShowSearchCard(true);
      }
      const filteredLines = filteredSelectedLines?.map((item) => ({
        ...item,
        batches: item?.batches?.filter(
          (x) => x.category === selectedReturnCategory.id
        ),
      }));
      setReturnLines([...filteredLines, ...returnLines]);

      if (selectedCategory === 'batch') {
        filteredLines.forEach((item) => {
          item.batches?.forEach((batch) => {
            const batchCode = batch?.batchCode?.toLowerCase();
            if (batchCode) {
              allValues.add(batchCode);
            }
          });
        });
      } else if (selectedCategory === 'product') {
        filteredLines.forEach((item) => {
          allValues.add(item.productVariant?.sku);
        });
      }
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
            returnType: x.returnType || AllReturnTypes.NotSold,
            status: (
              Object.values(ReturnOrderLineStatusEnum) as string[]
            ).includes(x.status)
              ? x.status
              : ReturnOrderLineStatusEnum.Rejected,
          };
        });
        setReturnLines(temp);
      }
    }
  }, [isEdit]);

  const handleSearchEnter = async () => {
    const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
    if (isEdit && !_.isEmpty(searchKeyList)) {
      let pvIds: number[] = [];
      setIsSelected({
        selected: false,
        category: '',
      });
      if (selectedCategory === 'batch') {
        setSearchLoading(true);
        const res = await search({
          ...payload,
          batchCodes: searchKeyList,
        });
        // @ts-ignore
        const response = res?.data;
        // @ts-ignore
        if (!res?.error || !_.isEmpty(response?.errorMsg)) {
          setShowSearchCard(!_.isEmpty(searchKeys));
          setRemainingSearchKeys(searchKeys || []);
          dispatch(updateSearchKeyList([]));
          dispatch(
            showToast({
              canDisplay: true,
              message: response?.errorMsg?.join() || 'Batch search failed',
              responseStatus: 'WARNING',
              type: ErrorVariants.WARNING,
            })
          );
        }
        pvIds = response?.response?.map(
          ({ productVariantId }) => productVariantId
        );
      } else if (selectedCategory === 'product') {
        const invalidSkus: string[] = [];
        setSearchLoading(true);
        const productPromises = searchKeyList.map(async (searchKey) => {
          const product = await fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: { customerId: customerId },
            body: { skuCode: searchKey },
          }).unwrap();
          if (product.products.length !== 0) {
            return product.products[0].productVariants[0].id;
          } else {
            invalidSkus.push(searchKey);
          }
        });
        pvIds = await Promise.all(productPromises);
      }
      if (pvIds) {
        createReturnLine(pvIds);
      } else {
        setSearchLoading(false);
      }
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
        {searchResponse?.isLoading || productsResponse?.isLoading ? (
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              color: theme.text.primary,
            }}
          >
            Loading...
          </Text>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 12,
                color: isSelected?.selected
                  ? theme.text.primary
                  : theme.status.danger,
              }}
            >
              {isSelected?.selected && 'Category: '}
              {isSelected?.selected ? (
                <Text
                  style={{
                    ...theme.fontConfig.regular,
                    fontSize: 12,
                    color: theme.status.danger,
                  }}
                >
                  {`${
                  selectedCategory === 'batch'
                    ? remainingSearchKeys?.length > 1
                      ? 'Batches are '
                      : 'Batch is '
                    : remainingSearchKeys?.length > 1
                    ? 'Products are '
                    : 'Product is '
                }${isSelected.category}` }
                </Text>
              ) : (
                `${
                  selectedCategory === 'batch'
                    ? remainingSearchKeys?.length > 1
                      ? 'Batches are '
                      : 'Batch is '
                    : remainingSearchKeys?.length > 1
                    ? 'Products are '
                    : 'Product is '
                }not found`
              )}
            </Text>
            {remainingSearchKeys?.map((item: string) => (
              <Tag style={theme.searchKeyTags} label={item} />
            ))}
          </View>
        )}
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

  const headDivisionCard = () => {
    return (
      <View>
        <View style={{ alignItems: 'center' }}>
          <Text
            style={{
              ...theme.fontConfig.bold,
              color: theme.text.primary,
              fontSize: 22,
              lineHeight: 25,
              textAlign: 'center',
            }}
          >
            {'Header Division Selection'}
          </Text>
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              fontSize: 16,
              lineHeight: 19,
              marginTop: 10,
              textAlign: 'center',
            }}
          >
            {'Please select Header Division to continue'}
          </Text>
        </View>
        <View style={{ marginVertical: 50 }}>
          <HeadDivisionDropDown />
        </View>
        <Button
          disabled={_.isEmpty(selectedHeadDivison.id)}
          variant={!_.isEmpty(selectedHeadDivison.id) ? 'gradient' : 'plain'}
          plainColor={theme.disabledButton.background}
          gradientColors={Object.values(theme.gradientFilter)}
          text={'Continue'}
          textStyle={{
            ...theme.fontConfig.bold,
            fontSize: 16,
            color: !_.isEmpty(selectedHeadDivison.id)
              ? colors.white.color
              : theme.disabledButton.text,
          }}
          outerStyle={{}}
          onPress={() => setOpenHeadDivisionModal(false)}
        />
      </View>
    );
  };

  useEffect(() => {
    if (isEdit && _.isNull(returnDetails?.headDivisionId)) {
      setOpenHeadDivisionModal(true);
    }
  }, [returnDetails]);

  return (
    <View style={styles.container}>
      <ReturnDetailsHeader
        skuCount={returnDetails?.skucount}
        id={returnDetails?.id}
        status={returnDetails?.status || 'DRAFT'}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        goBack={goBack}
        cfaId={returnDetails?.cfaId || selectedCfa?.id}
        headDivisionId={
          returnDetails?.headDivisionId || selectedHeadDivison?.id
        }
        category={returnDetails?.category || selectedReturnCategory?.id}
        importSource={returnDetails?.importSource || 'manual'}
        returnLines={returnLines}
        refNumber={returnDetails?.refOrderNumber}
        customerId={returnDetails?.customerId}
        updateDetails={updateDetails}
        updateLines={updateLines}
        userType={returnDetails?.userType}
        getReturnDetails={getReturnDetails}
        lrDate={returnDetails?.lrDate}
        lrNumber={returnDetails?.lrNumber}
        noOfBoxes={returnDetails?.noOfBoxes}
        vehicleDetails={returnDetails?.vehicleDetails}
        goodsReceivedDate={returnDetails?.goodsReceivedDate}
        setLRError={setLRError}
      />
      <ReturnDetailsSummary
        debitNote={returnDetails?.customerRefInvoiceNumber}
        isEdit={isEdit}
        status={returnDetails?.status || 'DRAFT'}
        createdByName={returnDetails?.createdByName || 'You'}
        createdAt={returnDetails?.createdAt ?? ''}
        documentDate={returnDetails?.documentDate}
        source={returnDetails?.importSource ?? 'manual'}
        returnAmt={sum(
          returnLines
            ?.filter((currLine) => !currLine?.deleted)
            ?.map(
              (x) =>
                (x?.selectedInvoice?.listPrice ||
                  Number(x?.selectedBatch?.listPrice)) * x.quantity
            )
        )}
        skuCount={
          returnDetails?.skucount ??
          new Set(
            returnLines
              ?.filter((x) => !x.deleted)
              ?.map((product) => product.selectedBatch?.batchCode)
          ).size !== 0
            ? new Set(
                returnLines
                  ?.filter((x) => !x.deleted)
                  ?.map((product) => product.selectedBatch?.batchCode)
              ).size.toString()
            : '-'
        }
        cfaName={returnDetails?.cfaName || selectedCfa?.name || '-'}
        customerName={
          returnDetails?.customerName || selectedCustomer?.name || '-'
        }
        headDivisionName={
          returnDetails?.headDivisionName || selectedHeadDivison?.name || '-'
        }
        category={
          returnDetails?.category || selectedReturnCategory?.name || '-'
        }
        lrDetails={{
          lrNumber: returnDetails?.lrNumber,
          lrDate: returnDetails?.lrDate,
          noOfBoxes: returnDetails?.noOfBoxes,
          vehicleDetails: returnDetails?.vehicleDetails,
          goodsReceivedDate: returnDetails?.goodsReceivedDate,
        }}
        lrError={lrError}
        setLRError={setLRError}
        updateDetails={updateDetails}
      />
      <LinearGradientCard cardStyle={styles.cardContainer}>
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            left={['search']}
            right={[]}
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
              customerId={customerId}
              headDivisionId={
                returnDetails?.headDivisionId || selectedHeadDivison?.id
              }
              loggedInUserType={loggedInUserType}
              category={returnDetails?.category || selectedReturnCategory?.id}
              status={returnDetails?.status || 'DRAFT'}
            />
          )}
        </View>
      </LinearGradientCard>
      <Modal
        open={openHeadDivisionModal}
        onClickClose={() => {
          setIsEdit(false);
        }}
        modalContent={headDivisionCard()}
        customModalStyle={{
          paddingHorizontal: '4rem',
          paddingVertical: '3rem',
          minWidth: '30%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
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
