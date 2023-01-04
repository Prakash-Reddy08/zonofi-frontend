import React, { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Modal,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { LinearGradientCard, colors, LoadingSpinner } from '@zonofi/shared';
import ProductsList from '../products-list/products-list';
import ProductSearch from '../product-search/product-search';
import { useLocation } from 'react-router-dom';
import {
  useLazyGetProductsListQuery,
  useAddItemsToOrderMutation,
  addItemsToOrderRequest,
  dispatch,
  updateOrderDetails,
  useAppSelector,
  getActiveOrder,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../../../Assets';

interface ProductsModalProps {
  navigate: () => void;
}
export const ProductsModal: React.FC<ProductsModalProps> = ({ navigate }) => {
  const [fetch, response] = useLazyGetProductsListQuery();
  const [addToOrder, addToOrderResponse] = useAddItemsToOrderMutation();
  const [searchKey, setSearchKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const workspaceId = location.state.workspaceId;
  const [addItems, setAddItems] = useState<addItemsToOrderRequest[]>([]);
  const orderDetails = useAppSelector(getActiveOrder);
  const [modalVisible, setModalVisiable] = useState(true);
  const onClose = () => {
    setModalVisiable(false);
  };

  const navigateToEmptyOrder = () => {
    window.history.back();
  };

  useEffect(() => {
    let payloadObj = {
      searchKey: searchKey,
    };
    fetch({ workspaceId: workspaceId, params: payloadObj });
  }, [searchKey]);

  const addProductsToOrder = async () => {
    const requests = addItems?.map((item) => {
      addToOrder({
        body: item,
        workspaceId: workspaceId,
      });
    });
    await Promise.all(requests);
    dispatch(
      updateOrderDetails({
        id: parseInt(addItems[0].orderId),
        sellerWorkspaceId: workspaceId,
        customerWorkspaceId: orderDetails?.customerWorkspaceId,
      })
    );
    setTimeout(() => {
      navigate();
    }, 2000);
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
            <Text style={styles.tableTitle}>Frequently Ordered SKUs</Text>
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
                      addItems={addItems}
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
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: colors.zonoWhite.color,
    textTransform: 'capitalize',
    opacity: 1,
  },
  tableTitle: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'Fira Sans',
    color: colors.lightGrey.color,
    opacity: 1,
    textAlign: 'left',
    fontWeight: 'bold',
    marginTop: 25,
  },
  noDataStyle: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'Fira Sans',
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
