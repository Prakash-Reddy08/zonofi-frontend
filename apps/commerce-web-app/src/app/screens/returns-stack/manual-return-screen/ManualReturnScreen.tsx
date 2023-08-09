import {
  CreateReturnSearch,
  ProductDetailsDrawer,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
  SuccessModal,
} from '@zonofi/commerce-masters-stack';
import {
  BatchSearchRequest,
  BatchSearchResponse,
  dispatch,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKeyList,
  getSelectedCfa,
  getSelectedCustomerDetails,
  getSelectedPrincipalAccount,
  updateHeaderVisible,
  updateSearchActive,
  updateSearchKeyList,
  useAppSelector,
  useBatchSearchMutation,
  useCreateReturnMutation,
  useGetProductsListMutation,
  useSubmitReturnByCustomerMutation,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  LinearGradientCard,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  Tag,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import moment from 'moment';
import {
  UseTableConfigSelector,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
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
  const [createReturn, createResponse] = useCreateReturnMutation();
  const [fetchProducts, product] = useGetProductsListMutation();
  const selectedCfa = useAppSelector(getSelectedCfa);
  const [submitReturn, submitResponse] = useSubmitReturnByCustomerMutation();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [showSearchCard, setShowSearchCard] = useState(false);

  const [data, setData] = useState<BatchSearchResponse[]>([]);
  const [remainingSearchKeys, setRemainingSearchKeys] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('batch');
  const [isEditMode, setIsEditMode] = useState(true);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [productId, setProductId] = useState(0);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [searchedData, setSearchedData] = useState<BatchSearchResponse[]>([]);

  const columns = useReactTableCell(
    isEditMode ? createColumnConfig : submitColumnConfig,
    null,
    '',
    null,
    '',
    null
  );

  let payload: BatchSearchRequest = {
    sellerWorkspace: selectedPrincipal?.sellerId,
    batchCodes: [],
    productVariantIds: [],
    includeProduct: true,
    includeInvoice: true,
    customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
  };

  const handleSearchEnter = () => {
    if (isEditMode) {
      if (selectedCategory === 'batch') {
        payload = { ...payload, batchCodes: searchKeyList };
        search(payload);
      } else if (selectedCategory === 'product') {
        searchKeyList.map((searchKey) =>
          fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: { customerId: selectedPrincipal?.inviteId },
            body: { skuCode: searchKey },
          })
        );
      }
    } else {
      let temp: BatchSearchResponse[] = [];
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
      if (selectedCategory === 'batch') {
        temp = data.filter((x) =>
          searchKeys.includes(x.batchCode.toLowerCase())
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
      const temp = searchResults.data
        .filter((item) => !allIds.includes(item.id))
        .map((x) => {
          return !_.isEmpty(x.invoiceLines)
            ? {
              ...x,
              selectedInvoice: x.invoiceLines[0],
              pts: Number(x.invoiceLines[0].listPrice),
              deleted: false,
            }
            : { ...x, pts: Number(x.listPrice) };
        });
      setData([...data, ...temp]);
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
      let allValues: string[] = [];
      if (selectedCategory === 'batch') {
        allValues = searchResults?.data?.map((x) =>
          x?.batchCode?.toLowerCase()
        );
      } else if (selectedCategory === 'product') {
        allValues = searchResults?.data?.map((x) =>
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

  const handleChange = (txt: string, id: string, field: string) => {
    const temp = data.map((x) => {
      return x.id === id
        ? field === 'returnQty'
          ? { ...x, returnQty: !_.isNaN(Number(txt)) ? Number(txt) : 0 }
          : field === 'invoice'
            ? {
              ...x,
              selectedInvoice: { ...x.selectedInvoice, invoiceNumber: txt },
            }
            : x
        : x;
    });
    setData(temp);
  };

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
            {`These ${selectedCategory === 'batch' ? 'batches' : 'products'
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

  const handleSelect = (id: string, invoiceId: string) => {
    const temp = data.map((x) => {
      return x.id === id
        ? {
          ...x,
          selectedInvoice: x.invoiceLines.find(
            (invoice) => invoice.invoiceId === invoiceId
          ),
          pts: Number(
            x.invoiceLines.find((invoice) => invoice.invoiceId === invoiceId)
              ?.listPrice ?? x.listPrice
          ),
        }
        : x;
    });
    setData(temp);
  };

  useEffect(() => {
    if (createResponse.isSuccess) {
      setIsEditMode(false);
    }
  }, [createResponse]);

  const getRowDataMap = (data: BatchSearchResponse[]) => {
    return data
      .filter((x) => !x.deleted)
      .map((item) => {
        console.log("item", item)
        return {
          id: item?.id,
          batchNumber: isEditMode
            ? { list: [{ id: item?.id, mainText: item?.batchCode }] }
            : item?.batchCode,
          title: [
            item?.productVariant?.skuName,
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: colors.steelBlue.color,
                textDecorationLine: 'underline',
                fontSize: 12,
              }}
              onPress={() => {
                setProductId(item?.productVariantId);
                setOpenDrawer(true);
              }}
            >
              {item?.productVariant?.sku}
            </Text>,
          ],
          expiryDate: moment(item?.expiryDate).format('DD/MM/YYYY'),
          pts: getFormattedAmount(item?.pts),
          invoiceNumber: isEditMode
            ? _.isEmpty(item.invoiceLines)
              ? {
                default: item?.selectedInvoice?.invoiceNumber,
                handleChange: (text, id) => handleChange(text, id, 'invoice'),
                placeHolder: 'Enter invoice no.',
              }
              : {
                list: item.invoiceLines.map((x) => {
                  return { id: x.invoiceId, mainText: x.invoiceNumber };
                }),
                selectedValue: {
                  id: item.selectedInvoice.invoiceId,
                  mainText: item.selectedInvoice.invoiceNumber,
                },
                onSelect: handleSelect,
              }
            : item?.selectedInvoice?.invoiceNumber,
          category:
            item?.category === 'expired' ? (
              <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
            ) : (
              'Not Expired'
            ),
          quantity: isEditMode
            ? {
              default: item?.returnQty ?? 0,
              handleChange: (text, id) => handleChange(text, id, 'returnQty'),
            }
            : item?.returnQty ?? 0,
          delete: (
            <TouchableOpacity
              onPress={() =>
                setData(
                  data.map((x) => {
                    return x.id === item.id
                      ? { ...x, deleted: true, returnQty: 0 }
                      : x;
                  })
                )
              }
            >
              <Image source={{ uri: SVGS.DeleteIcon, height: 24, width: 24 }} />
            </TouchableOpacity>
          ),
        };
      });
  };

  const onCreate = () => {
    createReturn({
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal?.inviteId,
      cfaId: selectedCfa.id,
      importSource: 'manual',
      orderPlacedAt: moment().format('YYYY/MM/DD'),
      lines: data?.map((item) => {
        return {
          productVariantId: item?.productVariantId,
          invoiceId: item?.selectedInvoice?.invoiceId,
          batchId: item?.id,
          quantity: item?.returnQty ?? 0,
          invoiceNumber: item?.selectedInvoice?.invoiceNumber,
          category: item?.category === 'expired' ? 'E' : 'NE',
        };
      }),
    });
  };

  const onSubmit = () => {
    if (createResponse?.data?.id) {
      submitReturn({
        sellerWorkspace: selectedPrincipal.sellerId,
        returnOrderId: createResponse?.data?.id,
        status: 'SUBMITTED',
        customerId: selectedPrincipal?.inviteId,
      });
    }
  };

  const headerAction = () => {
    if (!createResponse.isSuccess || isEditMode) {
      onCreate();
    } else {
      onSubmit();
    }
  };

  useEffect(() => {
    if (submitResponse.isSuccess && submitResponse.data) {
      setOpenSuccessModal(true);
    }
  }, [submitResponse]);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;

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
    dispatch(updateSearchKeyList([]))
    dispatch(updateSearchActive(false));
  };

  return (
    <View style={{ paddingHorizontal: 10, flex: 1, paddingBottom: 10 }}>
      <ReturnDetailsHeader
        status={'DRAFT'}
        isNew={!createResponse.isSuccess}
        isEmpty={
          _.isEmpty(data) ||
          data.some((x) => _.isUndefined(x.returnQty) || x.returnQty === 0)
        }
        isEdit={isEditMode}
        setIsEdit={setIsEditMode}
        goBack={goBack}
        onAction={headerAction}
        isLoading={
          !createResponse.isSuccess || isEditMode
            ? createResponse.isLoading
            : submitResponse?.isLoading
        }
      />
      <ReturnDetailsSummary
        status={'DRAFT'}
        createdByName={'You'}
        createdAt={moment().format('DD/MM/YYYY, hh:mm A')}
        source={'manual'}
        returnAmt={sum(data.map((x) => x.pts))}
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
          <View style={{ flex: 1 }}>
            <AllInclusiveTable
              columns={columns}
              data={getRowDataMap(
                !isEditMode && !_.isEmpty(searchKeyList) ? searchedData : data
              )}
            />
            {_.isEmpty(data) ? (
              <EmptyView
                image={SVGS.SearchView}
                header={'Search with batch number and add to Return'}
                subHeader={' '}
              />
            ) : null}
          </View>
        </View>
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={openDrawer}
        closeDrawer={() => {
          setOpenDrawer(false);
          setProductId(0);
        }}
        selectedId={productId}
      />
      <SuccessModal
        open={openSuccessModal}
        onClose={() => setOpenSuccessModal(false)}
        buttonText="Go to Returns"
        onButtonPress={() => {
          setOpenSuccessModal(false);
          goBack();
        }}
        successMessage={
          <>
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: theme.text.primary,
                paddingBottom: 5,
              }}
            >
              Return has been created and submitted successfully.
            </Text>
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: theme.text.primary,
                paddingTop: 5,
              }}
            >
              Return Order ID{' '}
              <Text
                style={{
                  color: colors.steelBlue.color,
                  textDecorationLine: 'underline',
                }}
              >
                #{submitResponse?.data?.refOrderNumber}
              </Text>
            </Text>
          </>
        }
      />
    </View>
  );
};
