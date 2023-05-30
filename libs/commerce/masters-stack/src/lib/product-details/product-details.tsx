/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import React, { useContext } from 'react';
import { Button, colors, ThemeContext, titleTruncate } from '@zonofi/shared';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductDetailsSection from '../product-details-section/product-details-section';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SVGS } from '@zonofi/commerce-design-system';
export interface ProductDetailsProps {
  productDetails: ProductDetailsInputData;
  enableIcon: boolean;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
  enableIcon,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(productDetails?.MRP, 'productDetailsDivision');
  const getTag = (text: any, icon?: string, type?: boolean) => {
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          borderRadius: 4,
          maxWidth: 80,
          marginRight: 15,
          marginBottom: 8,
          backgroundColor: type ? '#EFFBDA' : 'transparent',
        }}
      >
        {icon && <img src={icon} style={{ padding: 3 }} />}
        <Text
          style={{
            fontSize: 10,
            color: type ? '#7AA049' : theme.text.primary,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {titleTruncate(text ?? '-', 10)}
        </Text>
      </View>
    );
  };
  const data = [
    {
      heading: 'Product Details',
      value: (
        <View>
          <ProductDetailsItem
            heading={'Product Title'}
            value={productDetails?.title}
          />
          <ProductDetailsItem
            heading={'Description'}
            value={productDetails?.description}
          />
          <View style={styles.row}>
            <View style={styles.width}>
              <ProductDetailsItem heading={'UPC'} value={productDetails?.upc} />
            </View>
            <ProductDetailsItem
              heading={'HSN Code'}
              value={productDetails?.hsn}
            />
          </View>
          {!enableIcon && (
            <>
              <View style={styles.row}>
                <View style={styles.width}>
                  <ProductDetailsItem
                    heading={'Division'}
                    list={
                      <View style={{ flexDirection: 'row' }}>
                        {productDetails?.division?.map((x) =>
                          getTag(x?.name, undefined, true)
                        )}
                      </View>
                    }
                  />
                </View>
                {/* <ProductDetailsItem heading={'Category'} value={''} /> */}
              </View>
            </>
          )}
          <View style={{ width: '100%' }}>
            <ProductDetailsItem
              heading={'Collections'}
              list={
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {productDetails?.collections?.map((x) =>
                    x === 'New' ? getTag(x, SVGS.New) : getTag(x, SVGS.Folder)
                  )}
                </View>
              }
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Pricing & Tax',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <ProductDetailsItem
                heading={'PTS'}
                value={`₹${productDetails?.price}`}
              />
            </View>
            <ProductDetailsItem
              heading={'PTR'}
              value={`₹${productDetails?.PTR?.toString() ?? '-'}`}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <ProductDetailsItem
                heading={'MRP'}
                value={`₹${productDetails?.MRP?.toString() ?? '-'}`}
              />
            </View>
            <ProductDetailsItem
              heading={'Tax Category'}
              value={
                !_.isUndefined(productDetails?.taxCategoryName) &&
                productDetails?.taxCategoryName.toString()
              }
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Base Unit & Pack Size',
      value: (
        <View>
          <View style={styles.row}>
            <View style={styles.width}>
              <ProductDetailsItem
                heading={'Base UoM'}
                value={productDetails?.baseUom}
              />
            </View>
            <ProductDetailsItem
              heading={'Pack Size'}
              value={productDetails?.packSize.toString()}
            />
          </View>
          <ProductDetailsItem
            heading={'Box Qty'}
            value={productDetails?.packingInfo ?? '-'}
          />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Facets',
      value: (
        <>
          {productDetails?.facets?.map((item) => (
            <View style={styles.row}>
              {item?.values?.map((x) => (
                <>
                  <View style={styles.width}>
                    <ProductDetailsItem
                      heading={'Brand Name'}
                      value={
                        !_.isUndefined(x?.facetValue) &&
                        x?.facetValue.toString()
                      }
                    />
                  </View>
                  <ProductDetailsItem
                    heading={'Brand Code'}
                    value={
                      !_.isUndefined(x?.facetValueCode) &&
                      x?.facetValueCode.toString()
                    }
                  />
                </>
              ))}
            </View>
          ))}
        </>
      ),
      divider: false,
    },
  ];
  return (
    <>
      <ScrollView
        style={styles.container}
        // contentContainerStyle={{ height: '80vh' }}
      >
        {data.map((item) => (
          <ProductDetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))}
      </ScrollView>
      {!enableIcon && (
        <View style={styles.button}>
          <Button
            variant={'gradient'}
            text={'Add to Cart'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              { fontFamily: theme.fontConfig.semiBold.fontFamily },
            ]}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginHorizontal: 25,
    paddingHorizontal: 20,
    // height: '80vh',
    height: '77vh',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: {
    width: '50%',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '2%',
    paddingTop: '1%',
    paddingBottom: '2%',
  },
});
export default ProductDetails;
