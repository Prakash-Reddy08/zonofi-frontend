import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import {
  colors,
  DropDownOptions,
  fontConfig,
  SelectDropDown,
  ThemeContext,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState } from 'react';
import { ThemeConsumer } from 'react-bootstrap/esm/ThemeProvider';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { TextInput } from 'react-native-paper';
import ProductDetailsInputItem from '../product-details-input-item/product-details-input-item';
import ProductDetailsItem from '../product-details-item/product-details-item';

/* eslint-disable-next-line */
export interface ProductEditDetailsProps {
  setProductData: (emptyState: ProductDetailsInputData) => void;
  productData: ProductDetailsInputData;
  taxResponse: DropDownOptions[];
  selectedId: number;
}

export const ProductEditDetails: React.FC<ProductEditDetailsProps> = ({
  setProductData,
  productData,
  taxResponse,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [focus, setFocus] = useState(false);
  const inputColor = focus
    ? colors.linkColor.color
    : colors.containerColor.color;
  const onSelectTaxCategory = (id: string) => {
    const tax = taxResponse?.find((x) => x.id == id)?.mainText;
    setProductData({
      ...productData,
      taxCategory: Number(id),
      taxCategoryName: tax,
    });
  };

  const productEditDetails = [
    {
      heading: 'Product Identity',
      content: (
        <View>
          <ProductDetailsInputItem
            label={'Title'}
            initialValue={productData?.title ?? '-'}
            onChangeText={(text) =>
              setProductData({ ...productData, title: text })
            }
            validation={[valueRequired]}
            width={true}
          />
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Short Title'}
              initialValue={productData?.shortTitle ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, shortTitle: text })
              }
            />
            <ProductDetailsInputItem
              label={'SKU'}
              initialValue={productData?.sku ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sku: text })
              }
              disabled={selectedId !== 0}
              validation={[valueRequired]}
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'UPC'}
              initialValue={productData?.upc ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, upc: text })
              }
            />
            <ProductDetailsInputItem
              label={'HSN Code'}
              initialValue={productData?.hsn ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, hsn: text })
              }
            />
          </View>
          <View style={styles.MainContainer}>
            <TextInput
              style={[
                styles.TextInputStyleClass,
                {
                  borderColor: inputColor,
                },
              ]}
              onFocus={() => setFocus(true)}
              underlineColorAndroid="transparent"
              label={
                <Text
                  style={[
                    styles.labelStyle,
                    {
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.bold.fontFamily,
                    },
                  ]}
                >
                  Enter Description
                </Text>
              }
              selectionColor={theme.text.primary}
              numberOfLines={10}
              maxLength={310}
              multiline={true}
              value={productData?.description ?? '-'}
              onChangeText={(text: any) =>
                setProductData({ ...productData, description: text })
              }
              underlineColor="transparent"
              theme={{
                colors: {
                  primary: 'transparent',
                  text: theme.text.primary,
                  accent: 'transparent',
                  background: 'transparent',
                  placeholder: theme.text.primary,
                },

                fonts: {
                  regular: styles.inputFontStyle,
                },
              }}
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Tax',
      content: (
        <View>
          <View style={styles.dropDown}>
            <SelectDropDown
              title={'TAX Code'}
              optionList={taxResponse}
              multiSelect={false}
              initialValue={taxResponse?.filter(
                (x) => x?.id === productData?.taxCategory.toString()
              )}
              onSelect={onSelectTaxCategory}
            />
          </View>
          {/* <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'UPC'}
              initialValue={productData?.upc ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, upc: text })
              }
            />
            <ProductDetailsInputItem
              label={'HSN Code'}
              initialValue={productData?.hsn ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, hsn: text })
              }
            />
          </View> */}
        </View>
      ),
    },
    {
      heading: 'Pricing',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Price'}
              initialValue={productData?.price ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, price: text })
              }
            />
            <ProductDetailsInputItem
              label={'MSRP'}
              initialValue={productData?.msrp?.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, msrp: text })
              }
            />
          </View>
        </View>
      ),
    },
  ];

  return (
    <ScrollView
      scrollEnabled
      style={styles.scrollView}
      contentContainerStyle={{
        alignItems: 'flex-start',
        marginLeft: '-5%',
        marginTop: '2%',
      }}
    >
      {productEditDetails.map((item, key) => (
        <ProductDetailsItem
          key={key}
          heading={item.heading}
          content={item.content}
          number={key + 1}
        />
      ))}
    </ScrollView>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  dropDown: { width: '31vw' },
  inputFontStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    color: colors.zonoWhite.color,
  },
  MainContainer: {
    justifyContent: 'flex-start',
    marginVertical: 10,
    borderRadius: 10,
  },
  TextInputStyleClass: {
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: 'transparent',
    height: 152,
    width: '31vw',
  },
  labelStyle: {
    // color: colors.labelColor.grey,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  scrollView: {
    height: '75vh',
    // width: '120%',
  },
});
export default ProductEditDetails;
