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
} from '@zonofi/shared';
import ProductsList from '../products-list/products-list';
import ProductSearch from '../product-search/product-search';
import { useLocation } from 'react-router-dom';
import {
  useLazyGetProductsListQuery,
  useAddItemsToOrderMutation,
  addProductsToOrderData,
  useAppSelector,
  getActiveOrder,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

interface ProductsModalProps {
  navigate: () => void;
}

export const ProductsModal: React.FC<ProductsModalProps> = ({ navigate }) => {
  const [fetch, response] = useLazyGetProductsListQuery();
  const [addToOrder, addToOrderResponse] = useAddItemsToOrderMutation();
  const [searchKey, setSearchKey] = useState('');
  const location = useLocation();
  const workspaceId = location.state.workspaceId;
  const [addItems, setAddItems] = useState<addProductsToOrderData[]>([]);
  const [modalVisible, setModalVisible] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 10;
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [totalRecords, setTotalRecords] = useState(0);
  const [lastPage, setLastPage] = useState(1);
  const order = useAppSelector(getActiveOrder);

  const onClose = () => {
    setModalVisible(false);
  };

  const navigateToEmptyOrder = () => {
    window.history.back();
  };

  useEffect(() => {
    const payloadObj = {
      pageNo: pageNo,
      pageSize: pageSize,
      searchKey: searchKey,
    };
    fetch({ workspaceId: workspaceId, params: payloadObj });
  }, [searchKey, pageNo]);

  const addProductsToOrder = async () => {
    await addToOrder({
      body: { orderId: String(order?.id), lines: addItems },
      workspaceId: workspaceId,
    });
    navigate();
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setStartRecord(response.data?.startRecord ?? 0);
      setEndRecord(response.data?.endRecord ?? 0);
      setTotalRecords(response.data?.total ?? 0);
      setLastPage(Math.ceil(response.data?.total / pageSize) ?? 1);
    }
  }, [response]);

  useEffect(() => {
    setPageNo(1);
  }, [searchKey]);

  const renderPagination = () => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            fontSize: 14,
            color: colors.white.color,
          }}
        >
          {`${startRecord} - ${endRecord} of ${totalRecords}`}
        </Text>
        <TouchableOpacity
          onPress={() => setPageNo(pageNo - 1)}
          disabled={pageNo === 1}
        >
          <Icon
            type="entypo"
            name="chevron-left"
            color={pageNo === 1 ? colors.quartz.color : colors.manatee.color}
            size={25}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPageNo(pageNo + 1)}
          disabled={pageNo === lastPage}
        >
          <Icon
            type="entypo"
            name="chevron-right"
            color={
              pageNo === lastPage ? colors.quartz.color : colors.manatee.color
            }
            size={25}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ height: '100vh' }}>
      <Modal
        animationType="fade"
        transparent
        visible={modalVisible}
        onDismiss={() => onClose}
      >
        <View style={styles.blur} />
        <View style={styles.productsModalBackground}>
          <View style={styles.productsListModal}>
            <TouchableOpacity
              style={styles.iconView}
              onPress={() => {
                navigateToEmptyOrder();
                onClose();
              }}
            >
              <Image
                style={{
                  alignSelf: 'center',
                  height: 20,
                  width: 20,
                }}
                source={{
                  uri: SVGS.CloseIcon,
                }}
              />
            </TouchableOpacity>

            <ProductSearch
              placeholder="Search By SKU, Product Name..."
              searchKey={searchKey}
              setSearchKey={setSearchKey}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={styles.tableTitle}>Frequently Ordered SKUs</Text>
              {totalRecords !== 0 ? renderPagination() : <View />}
            </View>
            {response?.isFetching ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <>
                {response?.isError ? (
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
                      Products Data Not Available
                    </Text>
                  </View>
                ) : (
                  <View style={styles.tableContainer}>
                    <ProductsList
                      response={response}
                      setAddItems={setAddItems}
                    />
                  </View>
                )}
              </>
            )}
            <View style={styles.modalButtonContainer}>
              <LinearGradientCard
                colors={
                  addItems?.length > 0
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
                  onPress={async () => {
                    await addProductsToOrder();
                  }}
                  style={styles.modalButton}
                  disabled={
                    addToOrderResponse?.isLoading || addItems?.length === 0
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
                            addItems?.length > 0
                              ? colors.zonoWhite.color
                              : colors.manatee.color,
                        },
                      ]}
                    >
                      Add To Order
                    </Text>
                  )}
                </TouchableOpacity>
              </LinearGradientCard>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
    marginTop: 25,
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
});

export default ProductsModal;
