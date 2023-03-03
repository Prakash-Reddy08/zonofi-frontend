import React, { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Modal,
  StyleSheet,
  Image,
} from 'react-native';
import {
  LinearGradientCard,
  colors,
  LoadingSpinner,
  fontConfig,
  Strings,
  Pagination,
  SchemeTypes,
  SchemeActionButtons,
} from '@zonofi/shared';
import ProductsList from '../products-list/products-list';
import ProductSearch from '../product-search/product-search';
import {
  useGetProductsListMutation,
  useAddItemsToOrderMutation,
  addProductsToOrderData,
  useAppSelector,
  getActiveOrder,
  getSelectedScheme,
  getSelectedTab,
  Product,
  CreateSchemeInputs,
  useLazyGetOrderDetailQuery,
  getModifiedProductsList,
  updateModifiedProductsList,
  dispatch,
  ModifiedProducts,
  Divisions,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

interface ProductsModalProps {
  navigate?: () => void;
  openModal: boolean;
  setOpenModal: (val: boolean) => void;
  workspaceId: string;
  inputFormParams?: CreateSchemeInputs;
  setInputFormParams?: (val: CreateSchemeInputs) => void;
  fromSchemes?: boolean;
  setIsRefreshSummary?: (val: boolean) => void;
}

export const ProductsModal: React.FC<ProductsModalProps> = ({
  navigate,
  openModal,
  setOpenModal,
  workspaceId,
  inputFormParams,
  setInputFormParams,
  fromSchemes = false,
  setIsRefreshSummary,
}) => {
  const [fetch, response] = useGetProductsListMutation();
  const [addToOrder, addToOrderResponse] = useAddItemsToOrderMutation();
  const [fetchOrder] = useLazyGetOrderDetailQuery();
  const [searchKey, setSearchKey] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 10;
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [totalRecords, setTotalRecords] = useState(0);
  const [lastPage, setLastPage] = useState(1);
  const order = useAppSelector(getActiveOrder);
  const selectedScheme = useAppSelector(getSelectedScheme);
  const selection = useAppSelector(getSelectedTab);
  const [divisionsData, setDivisionsData] = useState<Divisions[]>();
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);

  const modifiedProducts = useAppSelector(getModifiedProductsList);
  const modifiedIds =
    modifiedProducts?.map((x: ModifiedProducts) =>
      parseInt(x.productVariantId)
    ) ?? [];

  const addItem = (productIds: number[]) => {
    if (inputFormParams && setInputFormParams) {
      let temp: Product[] = [];
      temp =
        response.data?.products?.filter((x) =>
          productIds.includes(x.productVariants[0]?.id)
        ) ?? [];
      if (selectedScheme === SchemeTypes.BUYXGETY) {
        if (selection === SchemeActionButtons.CONDITIONS) {
          setInputFormParams({
            ...inputFormParams,
            SkusX: temp.map((x) => x.parentSku),
          });
        } else if (selection === SchemeActionButtons.ACTIONS) {
          setInputFormParams({
            ...inputFormParams,
            SkusY: temp.map((x) => x.parentSku),
          });
        }
      } else if (selectedScheme === SchemeTypes.PRODUCTDISCOUNT) {
        if (selection === SchemeActionButtons.CONDITIONS) {
          setInputFormParams({
            ...inputFormParams,
            skus: temp.map((x) => x.parentSku),
          });
        }
      }
    }
  };

  const onClose = () => {
    dispatch(updateModifiedProductsList([]));
    setOpenModal(false);
  };

  useEffect(() => {
    const payloadObj = {
      includeFacets: true,
      searchKey: searchKey,
      includeDivisions: true,
      divisionIdFilter: selectedDivisions,
    };
    const params = {
      pageNo: pageNo,
      pageSize: pageSize,
    };
    fetch({
      workspaceId: workspaceId,
      params: params,
      body: payloadObj,
    });
  }, [searchKey, pageNo, selectedDivisions]);

  const addProductsToOrder = async () => {
    await addToOrder({
      body: { orderId: String(order?.id), lines: modifiedProducts },
      workspaceId: workspaceId,
    });
    fetchOrder({
      workspaceId: workspaceId,
      orderId: order?.id ?? 0,
    });
    onClose();
    setIsRefreshSummary && setIsRefreshSummary(true);
    navigate && navigate();
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setStartRecord(response.data?.startRecord ?? 0);
      setEndRecord(response.data?.endRecord ?? 0);
      setTotalRecords(response.data?.total ?? 0);
      setLastPage(Math.ceil(response.data?.total / pageSize) ?? 1);
      setDivisionsData(response.data.divisionSummary);
    }
  }, [response]);

  useEffect(() => {
    setPageNo(1);
  }, [searchKey]);

  const onSelectDivision = (id: string) => {
    selectedDivisions.includes(id)
      ? setSelectedDivisions(selectedDivisions.filter((x) => x !== id))
      : setSelectedDivisions([...selectedDivisions, id]);
  };

  return (
    // <View style={{ height: '100vh' }}>
    <Modal
      animationType="fade"
      transparent
      visible={openModal}
      onDismiss={onClose}
    >
      <View style={styles.blur} />
      <View style={styles.productsModalBackground}>
        <View style={styles.productsListModal}>
          <TouchableOpacity
            style={styles.iconView}
            onPress={() => {
              onClose();
            }}
          >
            <Image
              style={styles.image}
              source={{
                uri: SVGS.CloseIcon,
              }}
            />
          </TouchableOpacity>

          <ProductSearch
            placeholder={Strings.SEARCH_PRODUCTS}
            setSearchKey={setSearchKey}
            divisionsData={divisionsData ?? []}
            selectedDivisions={selectedDivisions}
            onSelectDivision={onSelectDivision}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 10,
              justifyContent:
                searchKey?.length > 0 ? 'space-between' : 'flex-end',
            }}
          >
            {searchKey?.length > 0 && (
              <View style={styles.tableTitleContainer}>
                <Text style={styles.tableTitle}>Search results for the </Text>
                <Text
                  style={[styles.tableTitle, { color: colors.zonoWhite.color }]}
                >
                  {searchKey}
                </Text>
              </View>
            )}
            {totalRecords !== 0 ? (
              <Pagination
                startRecord={startRecord}
                endRecord={endRecord}
                totalRecords={totalRecords}
                pageNo={pageNo}
                lastPage={lastPage}
                setPageNo={setPageNo}
              />
            ) : (
              <View />
            )}
          </View>
          {response?.isLoading ? (
            <LoadingSpinner size={'small'} />
          ) : response?.data?.products?.length === 0 ? (
            <View
              style={[
                styles.tableContainer,
                {
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                },
              ]}
            >
              <Text style={styles.noDataStyle}>
                {Strings.PRODUCTS_DATA_NOT_AVIALABLE}
              </Text>
            </View>
          ) : (
            <View style={styles.tableContainer}>
              <ProductsList
                response={response?.data?.products}
                fromSchemes={fromSchemes}
              />
            </View>
          )}

          <View style={styles.modalButtonContainer}>
            <LinearGradientCard
              colors={
                modifiedProducts?.length > 0
                  ? [
                      colors.blueGreenLinearGradient.firstColor,
                      colors.blueGreenLinearGradient.secondColor,
                    ]
                  : [colors.onyx.color, colors.onyx.color]
              }
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              cardStyle={styles.buttonContainer}
            >
              <TouchableOpacity
                onPress={
                  fromSchemes
                    ? () => {
                        addItem(modifiedIds);
                        onClose();
                      }
                    : () => {
                        addProductsToOrder();
                      }
                }
                style={styles.modalButton}
                disabled={
                  addToOrderResponse?.isLoading ||
                  modifiedProducts?.length === 0
                }
              >
                {addToOrderResponse?.isLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  <Text
                    style={[
                      styles.addOrderButtonLabel,
                      {
                        color:
                          modifiedProducts?.length > 0
                            ? colors.zonoWhite.color
                            : colors.manatee.color,
                      },
                    ]}
                  >
                    {fromSchemes ? Strings.ADD : Strings.ADD_TO_ORDER}
                  </Text>
                )}
              </TouchableOpacity>
            </LinearGradientCard>
          </View>
        </View>
      </View>
    </Modal>
    // </View>
  );
};

const styles = StyleSheet.create({
  productsListModal: {
    width: '80%',
    height: '75%',
    minHeight: 550,
    borderRadius: 22,
    paddingVertical: 30,
    paddingHorizontal: 40,
    backgroundColor: colors.darkGunmetal.color,
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
  },
  buttonContainer: {
    borderRadius: 6,
    width: '30%',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: 56,
    alignItems: 'center',
  },
  productsModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addOrderButtonLabel: {
    fontSize: 16,
    ...fontConfig.default.semiBold,
    letterSpacing: 0,
    color: colors.zonoWhite.color,
    textTransform: 'capitalize',
    opacity: 1,
  },
  tableTitle: {
    fontSize: 16,
    lineHeight: 19,
    ...fontConfig.default.bold,
    color: colors.lightGrey.color,
    opacity: 1,
    textAlign: 'left',
  },
  tableTitleContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  noDataStyle: {
    fontSize: 16,
    lineHeight: 19,
    ...fontConfig.default.regular,
    color: colors.zonoWhite.color,
    opacity: 1,
    textAlign: 'center',
  },
  searchContainer: {
    width: '100%',
    height: '10%',
    minHeight: 45,
    backgroundColor: colors.black.color,
  },
  tableContainer: {
    width: '100%',
    height: '65%',
    minHeight: 300,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(1px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  iconView: {
    width: 32,
    height: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  image: {
    alignSelf: 'center',
    height: 20,
    width: 20,
  },
});

export default ProductsModal;
