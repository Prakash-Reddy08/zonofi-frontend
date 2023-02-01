import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import { fontConfig } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { Divider } from 'react-native-paper';
import ProductDetailsHeader from '../product-details-header/product-details-header';
import ProductDetailsItemInfo from '../product-details-info-item/product-details-info-item';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductFeaturesItem from '../product-features-item/product-features-item';
/* eslint-disable-next-line */

export const emptyState = {
  title: '',
  shortTitle: '',
  description: '',
  sku: '',
  upc: '',
  hsn: '',
  price: '',
  msrp: 0,
  sortOrder: 0,
  minOrderQty: 0,
  maxOrderQty: 0,
  qtyMultiplier: 0,
  warranty: '',
  condition: '',
  baseUom: '',
  packSize: 0,
  grossWeight: 0,
  netWeight: 0,
  volume: 0,
  taxCategory: 0,
  facets: [],
  taxCategoryName: '',
};
export interface ProductDetailsDrawerProps {
  data: any;
  open: boolean;
  closeDrawer: () => void;
}

export const ProductDetailsDrawer: React.FC<ProductDetailsDrawerProps> = ({
  data,
  open,
  closeDrawer,
}) => {
  const [selected, setSelected] = useState('Details');
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);

  useEffect(() => {
    if (
      data &&
      data[0] &&
      data[0]?.productVariants &&
      data[0]?.productVariants[0]
    ) {
      setProductDetails({
        title: data[0]?.productVariants[0]?.name ?? '-',
        shortTitle: data[0]?.productVariants[0]?.shortName ?? '-',
        description: data[0]?.productVariants[0]?.shortDescription ?? '-',
        sku: data[0]?.productVariants[0]?.sku ?? '-',
        upc: data[0]?.productVariants[0]?.ean ?? '-',
        hsn: data[0]?.productVariants[0]?.hsnCode ?? '-',
        price: (data[0]?.productVariants[0]?.price / 100).toFixed(2) ?? '-',
        // msrp: 0,
        sortOrder: data[0]?.productVariants[0]?.sortOrder ?? '-',
        minOrderQty: data[0]?.productVariants[0]?.minOrderQty ?? '-',
        maxOrderQty: data[0]?.productVariants[0]?.maxOrderQty ?? '-',
        qtyMultiplier: data[0]?.productVariants[0]?.qtyMultiplier ?? '-',
        warranty: data[0]?.productVariants[0]?.warrentyInformation ?? '-',
        condition: data[0]?.productVariants[0]?.condition ?? '-',
        baseUom: data[0]?.productVariants[0]?.baseUom ?? '-',
        packSize: data[0]?.productVariants[0]?.packSize ?? '-',
        grossWeight: data[0]?.productVariants[0]?.grossWeight ?? '-',
        netWeight: data[0]?.productVariants[0]?.netWeight ?? '-',
        volume: data[0]?.productVariants[0]?.volume ?? '-',
        taxCategory: data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
        taxCategoryName: data[0]?.productVariants[0]?.taxCategory?.name ?? 0,
        facets: data[0]?.productVariants[0]?.facets ?? [],
      });
    }
  }, [data]);

  const viewData = [
    {
      heading: 'Description',
      content: <Text style={styles.text}>{productDetails?.description}</Text>,
    },
    {
      heading: 'Identifiers',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            alignItems: 'center',
            paddingVertical: '3%',
          }}
        >
          <ProductDetailsItemInfo
            title={'SKU CODE'}
            value={productDetails?.sku}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'HSN CODE'}
            value={productDetails?.hsn}
          />
        </View>
      ),
    },
    {
      heading: 'Pricing',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            alignItems: 'center',
            paddingVertical: '3%',
          }}
        >
          <ProductDetailsItemInfo
            title={'PRICE'}
            value={`₹${productDetails?.price}`}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'Tax Code'}
            value={productDetails?.taxCategoryName}
          />
        </View>
      ),
    },
    {
      heading: 'Features',
      content: (
        <View>
          {
            // productDetails?.facets?.length > 0 ? (
            productDetails?.facets?.map((item) => {
              return (
                <ProductFeaturesItem
                  domain={item?.name}
                  domainValue={item?.values
                    .map((x: { facetValueCode: any }) => x.facetValueCode)
                    .join(', ')}
                />
              );
            })
            // ) : (
            // <ProductFeaturesItem domain={'-'} domainValue={'-'} />
            // )
          }
        </View>
      ),
    },
  ];

  const viewListing = [
    {
      heading: 'Product Attributes',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            paddingVertical: '3%',
          }}
        >
          <View
            style={{
              justifyContent: 'space-between',
            }}
          >
            <View style={{ marginBottom: 20 }}>
              <ProductDetailsItemInfo
                title={'Sort Order'}
                value={productDetails?.sortOrder}
              />
            </View>
            <ProductDetailsItemInfo
              title={'Min Order Qty'}
              value={productDetails?.minOrderQty}
            />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo
              title={'Max Order Qty'}
              value={productDetails?.maxOrderQty}
            />
            <ProductDetailsItemInfo
              title={'Qty Multiplier'}
              value={productDetails?.qtyMultiplier}
            />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo
              title={'Warranty'}
              value={productDetails?.warranty}
            />
            <ProductDetailsItemInfo
              title={'Condition'}
              value={productDetails?.condition}
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Base Unit And Pack Size',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            alignItems: 'center',
            paddingVertical: '3%',
            paddingRight: '10%',
          }}
        >
          <ProductDetailsItemInfo
            title={'Base UOM'}
            value={productDetails?.baseUom}
          />
          <ProductDetailsItemInfo
            title={'Pack Size'}
            value={productDetails?.packSize}
          />
          <ProductDetailsItemInfo title={''} value={''} />
        </View>
      ),
    },
    {
      heading: 'Shipping & Sizing',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            alignItems: 'center',
            paddingVertical: '3%',
          }}
        >
          <ProductDetailsItemInfo
            title={'Gross Weight'}
            value={productDetails?.grossWeight}
          />
          <ProductDetailsItemInfo
            title={'Net Weight'}
            value={productDetails?.netWeight}
          />
          <ProductDetailsItemInfo
            title={'Volume'}
            value={productDetails?.volume}
          />
        </View>
      ),
    },
  ];
  const toggleSwitch = (screen: string) => {
    switch (screen) {
      case 'Details':
        return (
          <>
            {/* {editableView ? (
                <View>
                  {dummyData.map((item, key) => (
                    <ProductDetailsItem
                      key={key}
                      heading={item.heading}
                      content={item.content}
                    />
                  ))}
                </View>
              ) : ( */}
            <View>
              {viewData.map((item, key) => (
                <ProductDetailsItem
                  key={key}
                  heading={item.heading}
                  content={item.content}
                />
              ))}
            </View>
            {/* )} */}
          </>
        );
      case 'Listing & Inventory':
        return (
          <>
            {/* {editableView ? (
                <View>
                  {listingData.map((item, key) => (
                    <ProductDetailsItem
                      key={key}
                      heading={item.heading}
                      content={item.content}
                    />
                  ))}
                </View>
              ) : ( */}
            <View>
              {viewListing.map((item, key) => (
                <ProductDetailsItem
                  key={key}
                  heading={item.heading}
                  content={item.content}
                />
              ))}
            </View>
            {/* )} */}
          </>
        );
      case 'Facets':
        return (
          <>
            {/* {editableView ? (
                <View>
                  {FacetData.map((item, key) => (
                    <ProductDetailsItem
                      key={key}
                      heading={item.heading}
                      content={item.content}
                    />
                  ))}
                </View>
              ) : ( */}
            <View />
            {/* )} */}
          </>
        );

      default:
        return (
          <View>
            {viewData.map((item, key) => (
              <ProductDetailsItem
                key={key}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </View>
        );
    }
  };
  return (
    <Drawer
      open={open}
      onClose={closeDrawer}
      direction="right"
      className="bla bla bla"
      style={styles.drawer}
      overlayOpacity={0.2}
    >
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.closeDrawer}
          onPress={() => {
            closeDrawer();
            // setFacetEdit(false);
          }}
        >
          {/* <Image source={{ uri: SVGS.CloseDrawer }} style={styles.arrowIcon} /> */}
        </TouchableOpacity>
        <View style={{ flex: 2 }}>
          {/* {editableView ? (
            <CreateProductHeader
              enable={enableIcon}
              create={isCreate}
              createProduct={productCreation}
              setProductData={setProductData}
              setFacetEdit={setFacetEdit}
              isValid={isValid}
            />
          ) : ( */}
          <ProductDetailsHeader
            closeDrawer={closeDrawer}
            // setFacetEdit={setFacetEdit}
          />
          {/* )} */}
          <Divider style={styles.divider} />
          {/* {!enableIcon ? ( */}
          <View style={styles.productName}>
            <Text style={styles.regular}>{productDetails?.title}</Text>
          </View>
          {/* ) : (
            <View style={styles.productName}>
              <Text style={styles.regular}></Text>
            </View>
          )} */}
          <View style={styles.tabView}>
            <TouchableOpacity
              onPress={() => {
                setSelected('Details');
              }}
            >
              <Text
                style={
                  selected === 'Details' ? styles.highlight : styles.medium
                }
              >
                Details
              </Text>
              {selected === 'Details' && (
                <View style={[styles.underline, { width: 43 }]}></View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelected('Listing & Inventory');
              }}
            >
              <Text
                style={
                  selected === 'Listing & Inventory'
                    ? styles.highlight
                    : styles.medium
                }
              >
                Listing & Inventory
              </Text>
              {selected === 'Listing & Inventory' && (
                <View style={[styles.underline, { width: 120 }]}></View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelected('Facets');
              }}
            >
              <Text
                style={selected === 'Facets' ? styles.highlight : styles.medium}
              >
                Facets
              </Text>
              {selected === 'Facets' && (
                <View style={[styles.underline, { width: 40 }]}></View>
              )}
            </TouchableOpacity>
          </View>
          <div
            style={{
              overflowY: 'scroll',
              overflowX: 'hidden',
              height: '88vh',
            }}
          >
            <View style={{ paddingBottom: 265, height: 'auto' }}>
              {toggleSwitch(selected)}
            </View>
          </div>
        </View>
      </View>
    </Drawer>
  );
};

const styles = StyleSheet.create({
  medium: {
    fontsize: 12,
    ...fontConfig.default.medium,
    color: '#FFFFFF',
  },
  highlight: {
    fontsize: 12,
    ...fontConfig.default.medium,
    color: '#64E6BA',
  },
  underline: {
    height: 2,
    backgroundColor: '#64E6BA',
    marginTop: '1%',
    borderRadius: 6,
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 13,
    color: '#9295A5',
    lineHeight: 18,
  },
  container: {
    diplay: 'flex',
    flexDirection: 'row',
    minHeight: '100vh',
  },
  drawer: {
    width: '35%',
    backgroundColor: '#21222B',
    zIndex: 999999,
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
  },
  tabView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: '7%',
    marginRight: '6%',
  },
  regular: {
    fontSize: 20,
    ...fontConfig.default.regular,
    color: '#FFFFFF',
  },
  closeDrawer: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 60,
    marginLeft: -36,
  },
  arrowIcon: {
    width: 36,
    height: 121,
  },
  divider: {
    height: 2,
    backgroundColor: '#9295A533',
    marginHorizontal: '3.5%',
  },
});
export default ProductDetailsDrawer;
