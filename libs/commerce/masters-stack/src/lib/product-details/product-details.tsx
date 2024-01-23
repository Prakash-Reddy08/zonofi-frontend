/* eslint-disable-next-line */
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Image,
  Switch,
} from 'react-native';
import React, { useContext, useState } from 'react';
import {
  colors,
  ThemeContext,
  titleTruncate,
  DetailsItem,
  getFormattedAmount,
  CustomPopUp,
  Strings,
  WarningModal,
} from '@zonofi/shared';
import ProductDetailsSection from '../product-details-section/product-details-section';
import { ProductDetailsInputData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
export interface ProductDetailsProps {
  productDetails: ProductDetailsInputData;
  enableIcon: boolean;
  lockProduct?: () => void | undefined;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
  enableIcon,
  lockProduct,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [showWarningModal, setShowWarningModal] = useState(false);

  const userType = useGetLoggedInUserType();

  const renderDescription = () =>
    `Are you sure you want to ${
      !productDetails?.isActiveForOrder ? 'Unlock' : 'Lock'
    } this product?`;

  const getTag = (text: string, icon?: string, type?: boolean) => {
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
        {icon && (
          <Image
            source={{ uri: icon }}
            style={{ width: 10, height: 8, marginRight: 5 }}
          />
        )}
        <Text
          style={{
            fontSize: 12,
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
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <DetailsItem
              heading={'Product Title'}
              value={productDetails?.title}
            />
            {userType === 'cfa' && (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Icon
                  name={
                    !productDetails?.isActiveForOrder ? 'locked' : 'unlocked'
                  }
                  type="fontisto"
                  size={16}
                  color="#4E4E4E"
                  style={{ marginRight: 4 }}
                />
                <Text
                  style={{
                    color: theme.text.primary,
                    fontSize: 16,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    marginRight: 4,
                  }}
                >
                  {!productDetails?.isActiveForOrder ? 'Locked' : 'Unlocked'}
                </Text>
                <Switch
                  value={!productDetails?.isActiveForOrder}
                  onValueChange={() => setShowWarningModal(true)}
                  style={[
                    styles.switch,
                    {
                      backgroundColor: !productDetails?.isActiveForOrder
                        ? '#808285'
                        : theme.selectedTab.color,
                    },
                  ]}
                  trackColor={{
                    false: '#808285',
                    true: theme.selectedTab.color,
                  }}
                  thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
                />
              </View>
            )}
          </View>

          <DetailsItem
            heading={'Description'}
            value={productDetails?.description}
          />
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem heading={'UPC'} value={productDetails?.upc} />
            </View>
            <DetailsItem heading={'HSN Code'} value={productDetails?.hsn} />
          </View>
          {!enableIcon && (
            <View style={styles.row}>
              <View style={styles.width}>
                <DetailsItem
                  heading={'Division'}
                  list={
                    productDetails?.division?.length !== 0 ? (
                      <View style={{ flexDirection: 'row' }}>
                        {productDetails?.division?.map((x) =>
                          getTag(x?.name, undefined, true)
                        )}
                      </View>
                    ) : (
                      <Text>-</Text>
                    )
                  }
                />
              </View>
              {/* <ProductDetailsItem heading={'Category'} value={''} /> */}
            </View>
          )}
          <View style={{ width: '100%' }}>
            <DetailsItem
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
              <DetailsItem
                heading={'PTS'}
                value={`₹${productDetails?.price}`}
              />
            </View>
            <DetailsItem
              heading={'PTR'}
              value={
                productDetails.PTR && productDetails.PTR !== 0
                  ? getFormattedAmount(productDetails.PTR / 100)
                  : '-'
              }
            />
          </View>
          <View style={styles.row}>
            <View style={styles.width}>
              <DetailsItem
                heading={'MRP'}
                value={`₹${productDetails?.MRP?.toString() ?? '-'}`}
              />
            </View>
            <DetailsItem
              heading={'Tax Category'}
              value={
                !_.isUndefined(productDetails?.taxCategoryName)
                  ? productDetails?.taxCategoryName.toString()
                  : ''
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
              <DetailsItem
                heading={'Base UoM'}
                value={productDetails?.baseUom}
              />
            </View>
            <DetailsItem
              heading={'Pack Size'}
              value={productDetails?.packSize.toString()}
            />
          </View>
          <DetailsItem
            heading={'Box Qty'}
            value={productDetails?.packingInfo ?? '-'}
          />
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Facets',
      value: productDetails?.facets?.map((item) => (
        <View style={styles.row}>
          <View style={styles.width}>
            <DetailsItem
              heading={item?.name}
              value={
                item?.values?.map((x) =>
                  !_.isUndefined(x?.facetValue) ? x?.facetValue.toString() : ''
                )[0]
              }
            />
          </View>
        </View>
      )),
      divider: true,
    },
    {
      heading: 'ZINS',
      value: (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingLeft: 10,
          }}
        >
          <Text
            style={{
              color: theme.status.danger,
              fontWeight: theme.fontConfig.regular.fontWeight,
            }}
          >
            {productDetails?.ZINS ? 'Applied' : 'Not Applied'}
          </Text>
          <CustomPopUp
            icon={
              <Icon
                type={'material'}
                name={'info'}
                color={colors.steelBlue.color}
                style={{
                  fontSize: 15,
                }}
              />
            }
            iconStyles={{
              width: 100,
            }}
            event="hover"
            arrow={true}
            color={theme.primary}
            content={
              <View
                style={[
                  { backgroundColor: theme.primary },
                  {
                    padding: 16,
                    width: 250,
                    shadowColor: colors.black.color,
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    shadowOffset: { height: 4, width: 0 },
                  },
                ]}
              >
                <Text
                  style={[
                    {
                      ...theme.fontConfig.bold,
                      color: theme.filter.text,
                    },
                    { letterSpacing: 1, fontSize: 10 },
                  ]}
                >
                  ZINS
                </Text>
                {productDetails?.ZINS ? (
                  <>
                    <Text
                      style={{
                        color: theme.status.danger,
                        fontWeight: theme.fontConfig.bold.fontWeight,
                        fontSize: 14,
                        paddingTop: 12,
                      }}
                    >
                      Applied:
                    </Text>
                    <Text
                      style={{
                        ...theme.fontConfig.regular,
                        color: theme.text.primary,
                        fontSize: 16,
                        paddingTop: 5,
                      }}
                    >
                      {Strings.ZINS_APPLIED_VALUE}
                    </Text>
                  </>
                ) : (
                  <>
                    <Text
                      style={{
                        fontWeight: theme.fontConfig.bold.fontWeight,
                        fontSize: 14,
                        paddingTop: 12,
                      }}
                    >
                      Not Applied:
                    </Text>
                    <Text
                      style={{
                        ...theme.fontConfig.regular,
                        color: theme.text.primary,
                        fontSize: 16,
                        paddingTop: 5,
                      }}
                    >
                      {Strings.ZINS_NOT_APPLIED_VALUE}
                    </Text>
                  </>
                )}
              </View>
            }
          />
        </View>
      ),
      divider: false,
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
      <WarningModal
        title={'Warning'}
        description={renderDescription()}
        btnLeftText={'Cancel'}
        btnLeftOnClick={() => {
          setShowWarningModal(false);
        }}
        btnRightText={!productDetails?.isActiveForOrder ? 'Unlock' : 'Lock'}
        btnRightOnClick={() => lockProduct && lockProduct()}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flex: 1,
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
    marginTop: '1%',
    marginBottom: '2%',
    marginHorizontal: '2%',
  },
  switch: { height: 24, borderRadius: 14 },
});
export default ProductDetails;
