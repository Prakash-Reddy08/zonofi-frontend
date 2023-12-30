/* eslint-disable-next-line */
import { SVGS, EmptyView } from '@zonofi/commerce-design-system';
import {
  getWorkspaceId,
  useAppSelector,
  getConfigByTableKey,
  useGetProductsListMutation,
  getSelectedCustomerDetails,
  useUpdateGlobalMappingMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  FloatingTextInput,
  fontConfig,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect } from 'react';
import Drawer from 'react-modern-drawer';
import {
  StyleSheet,
  View,
  Text,
  Modal,
  TouchableOpacity,
} from 'react-native';
import _ from 'lodash';
import {
  ProductEditMappingList,
  SeletedData,
} from '../product-edit-mapping-list/product-edit-mapping-list';
import LinearGradient from 'react-native-linear-gradient';

export interface ProductEditMappingDrawer {
  open: boolean;
  closeDrawer: () => void;
  onOpenDrawer: (id: number) => void;
}

const initialState = {
  id: '',
  productName: '',
  productcode: '',
  productVariantId: 0,
};

export const ProductEditMappingDrawer: React.FC<ProductEditMappingDrawer> = ({
  open,
  closeDrawer,
  onOpenDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isHovered, setIsHovered] = useState(false);
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  
  const [oldProductSearch, oldProductSearchResponse] =
    useGetProductsListMutation();
  const [newProductSearch, newProductSearchResponse] =
    useGetProductsListMutation();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [oldSelectedId, setOldSelectedId] = useState<SeletedData[]>([
    initialState,
  ]);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchGlobalMapping, response] = useUpdateGlobalMappingMutation();

  const [newSelectedId, setNewSelectedId] = useState<SeletedData[]>([
    initialState,
  ]);

  const [productCode, setProductCode] = useState({
    oldProductCode: '',
    newProductCode: '',
  });

  const getProductSearch = (searchTerm: string, productsSearch: any) => {
    let params: any = {
      workspaceId,
      params: {
        pageSize: 20,
        customerId: selectedCustomer?.id,
      },
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
      },
      dispatchFilter: true,
    };
    if (searchTerm?.length > 2) {
      params = { ...params, body: { ...params.body, searchKey: searchTerm } };
    }
    productsSearch(params);
  };

  useEffect(() => {
    if (
      productCode?.newProductCode?.length > 2 ||
      (!_.isUndefined(newProductSearchResponse?.data?.products) &&
        productCode?.newProductCode?.length < 3)
    ) {
      getProductSearch(productCode?.newProductCode, newProductSearch);
    }
  }, [productCode?.newProductCode]);

  useEffect(() => {
    if (
      productCode?.oldProductCode?.length > 2 ||
      (!_.isUndefined(oldProductSearchResponse?.data?.products) &&
        productCode?.oldProductCode?.length < 3)
    ) {
      getProductSearch(productCode?.oldProductCode, oldProductSearch);
    }
  }, [productCode?.oldProductCode]);

  useEffect(() => {
    getProductSearch('', productSearch);
  }, []);

  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const columnConfig = useAppSelector(
    getConfigByTableKey('productEditMapping')
  );

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const renderButton = () => {
    const gradientColor = open ? ['#4481B4', '#22415A'] : ['#999', '#999'];
    const selectedData = {
      oldProductName: oldSelectedId[0].productName,
      newProductName: newSelectedId[0].productName,
      oldProductcode: oldSelectedId[0].productcode,
      newProductCode: newSelectedId[0].productcode,
      oldProductVariantId: oldSelectedId[0].productVariantId,
      newProductVariantId: newSelectedId[0].productVariantId,
    };
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <TouchableOpacity
          style={[styles.button]}
          disabled={false}
          onPress={() =>
            fetchGlobalMapping({
              customerId: selectedCustomer?.id,
              body: {
                workspaceId,
                POLines: [selectedData],
              },
            })
          }
        >
          <Text
            style={{
              color: colors.white.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            Map SKU
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          closeDrawer();
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '70%',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.4}
      >
        {productSearchResponse?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ height: '100vh' }}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 32,
                marginTop: 33,
                height: 245,
              }}
            >
              <View style={{ flexDirection: 'column' }}>
                <Text
                  style={{
                    fontSize: 20,
                    color: theme.enableEdit ? '#9295A5' : theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  }}
                >
                  Global Mapping
                </Text>
                <Text
                  style={[
                    {
                      color: '#808285',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 16,
                      display: 'flex',
                      flexDirection: 'row',
                    },
                  ]}
                >
                  Find a product you’d like to add. This will be added at the
                  bottom of the list.
                </Text>
              </View>

              {isHovered ? (
                <img
                  src={SVGS.HoverActive}
                  onMouseLeave={handlePressOut}
                  onClick={() => closeDrawer()}
                  style={{ height: 25.3, width: 25.3, marginTop: 15 }}
                  alt=""
                />
              ) : (
                <img
                  src={SVGS.Default}
                  onMouseEnter={handlePressIn}
                  onClick={() => closeDrawer()}
                  style={{ height: 25.3, width: 25.3, marginTop: 15 }}
                  alt=""
                />
              )}
            </View>
            <View
              style={{
                flexDirection: 'column',
                marginHorizontal: 32,
              }}
            >
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: 90,
                  height: 'auto',
                }}
              >
                <FloatingTextInput
                  containerStyle={[
                    styles.inputContainerStyle,
                    {
                      borderColor: theme.input.border,
                      marginBottom: 15,
                    },
                  ]}
                  placeholderTextstyle={[{ color: theme.input.placeHolder }]}
                  textInputStyles={[
                    styles.textInputStyle,
                    fontConfig.default.segoeRegular,
                    { color: theme.text.primary },
                  ]}
                  title="Old Product Code"
                  value={productCode.oldProductCode}
                  disabled={false}
                  onChangeText={(v) => {
                    setProductCode({ ...productCode, oldProductCode: v });
                  }}
                />
                <View style={{ maxHeight: 240 }}>
                  {oldProductSearchResponse?.isLoading ||
                  productSearchResponse?.isLoading ? (
                    <View style={{ height: 240 }}>
                      <LoadingSpinner size={'large'} />
                    </View>
                  ) : !_.isUndefined(oldProductSearchResponse?.data) &&
                    oldProductSearchResponse?.data?.products?.length === 0 ? (
                    <View style={{ height: 240 }}>
                      <EmptyView
                        image={SVGS.NoSearchResults}
                        header={'No Search Results Found.'}
                        subHeader={' '}
                      />
                    </View>
                  ) : (
                    <ProductEditMappingList
                      data={
                        oldProductSearchResponse?.data?.products ??
                        productSearchResponse?.data?.products ??
                        []
                      }
                      //@ts-ignore
                      columnConfig={columnConfig}
                      setSortDirection={setSortDirection}
                      setSortBy={setSortBy}
                      sortDirection={sortDirection}
                      setSelectedId={setOldSelectedId}
                      selectedId={oldSelectedId}
                      onOpenDrawer={onOpenDrawer}
                    />
                  )}
                </View>
              </View>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  marginTop: oldProductSearchResponse?.data?.products
                    ? oldProductSearchResponse?.data?.products?.length > 1 ||
                      _.isEmpty(oldProductSearchResponse?.data?.products)
                      ? 170
                      : 110
                    : 170,
                  height: 'auto',
                }}
              >
                <FloatingTextInput
                  containerStyle={[
                    styles.inputContainerStyle,
                    {
                      borderColor: theme.input.border,
                      marginBottom: 15,
                    },
                  ]}
                  placeholderTextstyle={[{ color: theme.input.placeHolder }]}
                  textInputStyles={[
                    styles.textInputStyle,
                    fontConfig.default.segoeRegular,
                    { color: theme.text.primary },
                  ]}
                  title="New Product Code"
                  value={productCode.newProductCode}
                  disabled={false}
                  onChangeText={(v) => {
                    setProductCode({ ...productCode, newProductCode: v });
                  }}
                />
                <View style={{ maxHeight: 240 }}>
                  {newProductSearchResponse?.isLoading ||
                  productSearchResponse?.isLoading ? (
                    <View style={{ height: 240 }}>
                      <LoadingSpinner size={'large'} />
                    </View>
                  ) : !_.isUndefined(newProductSearchResponse?.data) &&
                    newProductSearchResponse?.data?.products?.length === 0 ? (
                    <View style={{ height: 240 }}>
                      <EmptyView
                        image={SVGS.NoSearchResults}
                        header={'No Search Results Found.'}
                        subHeader={' '}
                      />
                    </View>
                  ) : (
                    <ProductEditMappingList
                      data={
                        newProductSearchResponse?.data?.products ??
                        productSearchResponse?.data?.products ??
                        []
                      }
                      //@ts-ignore
                      columnConfig={columnConfig}
                      setSortDirection={setSortDirection}
                      setSortBy={setSortBy}
                      sortDirection={sortDirection}
                      setSelectedId={setNewSelectedId}
                      selectedId={newSelectedId}
                      onOpenDrawer={onOpenDrawer}
                    />
                  )}
                </View>
              </View>
            </View>
            {renderButton()}
          </View>
        )}
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    height: '84%',
    width: '100%',
  },
  drawer: {
    width: '35%',
    zIndex: 999999,
    paddingHorizontal: '3%',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regular: {
    fontSize: 20,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    color: colors.white.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    borderRadius: 8,
    width: '15vw',
    height: 'auto',
    minHeight: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  borderStyle2: {
    borderRadius: 8,
    minWidth: '15vw',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
  },
  facetValue: {
    width: 'auto',
    maxWidth: '100%',
    height: 19,
    borderRadius: 3,
    backgroundColor: colors.tealBlue.color,
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  dropDown: { marginTop: '1%', width: '15vw' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  subContainer: { justifyContent: 'space-between', marginLeft: 10 },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: 6,
    marginBottom: 25,
    marginTop: '-10rem',
    width: 298,
    marginRight: 15,
    zIndex: 0,
  },
  textInputStyle: {
    fontSize: 16,
  },
  linearGradient: {
    borderRadius: 5,
    marginVertical: '30rem',
    justifyContent: 'center',
    zIndex: 4200,
    alignItems: 'center',
    minHeight: 56,
    maxHeight: 56,
    width: 328,
    marginLeft: 32,
    marginTop: 32,
  },
  button: {
    height: 56,
    width: 328,
    alignItems: 'center',
    borderRadius: 6,
    justifyContent: 'center',
  },
});
export default ProductEditMappingDrawer;
