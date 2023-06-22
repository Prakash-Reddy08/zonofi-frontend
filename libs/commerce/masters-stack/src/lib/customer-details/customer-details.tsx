/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import React, { useContext } from 'react';
import { Button, colors, ThemeContext, titleTruncate } from '@zonofi/shared';
import DetailsItem from '../details-item/details-item';
import ProductDetailsSection from '../product-details-section/product-details-section';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SVGS } from '@zonofi/commerce-design-system';
export interface CustomerDetailsProps {
  productDetails: ProductDetailsInputData;
  enableIcon: boolean;
}

export const CustomerDetails: React.FC<CustomerDetailsProps> = ({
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
      heading: 'Customer Details',
      value: (
        <View>
          
         
          
          <View style={styles.row}>
            <View style={styles.width}>
            <DetailsItem heading={'Customer Code'} value={productDetails?.hsn} />

            </View>
            <DetailsItem heading={'Phone Number'} value={productDetails?.upc} />

          </View>
          <DetailsItem
            heading={'Email Id'}
            value={productDetails?.description}
          />
         
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Address Details',
      value: (
        <View>
          <DetailsItem
            heading={'Address'}
            value={productDetails?.description}
          />
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'Pincode'}
                value={`₹${productDetails?.price}`}
              />
            </View>
            <DetailsItem
              heading={'City'}
              value={`₹${productDetails?.PTR?.toString() ?? '-'}`}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'State'}
                value={`₹${productDetails?.MRP?.toString() ?? '-'}`}
              />
            </View>
            <DetailsItem
              heading={'Telephone Number'}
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
      heading: 'Other Details',
      value: (
        <View>
          
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'GST Number'}
                value={`₹${productDetails?.price}`}
              />
            </View>
            <DetailsItem
              heading={'CST Number'}
              value={`₹${productDetails?.PTR?.toString() ?? '-'}`}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'DL Number'}
                value={`₹${productDetails?.MRP?.toString() ?? '-'}`}
              />
            </View>
            <DetailsItem
              heading={'DL Expiry Date'}
              value={
                !_.isUndefined(productDetails?.taxCategoryName) &&
                productDetails?.taxCategoryName.toString()
              }
            />
          </View>
          <DetailsItem
            heading={'Group '}
            value={productDetails?.description}
          />
        </View>
      ),
      divider: true,
    },
   
  ];
  return (
    <>
      <ScrollView style={styles.container}>
        {data.map((item) => (
          <ProductDetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))}
      </ScrollView>
      {/* {!enableIcon && (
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
      )} */}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '85vh',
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
export default CustomerDetails;
