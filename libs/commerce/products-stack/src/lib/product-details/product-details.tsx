/* eslint-disable-next-line */
import { View, StyleSheet, ScrollView, Text, Image } from 'react-native';
import React, { useContext, useState } from 'react';
import {
  colors,
  ThemeContext,
  titleTruncate,
  DetailsItem,
  CustomPopUp,
  Strings,
  WarningModal,
  Switch,
  getConfigValue,
  Environment,
  getTagItem,
} from '@zonofi/shared';
import { DetailsSection } from '@zonofi/commerce-common';
import {
  ProductDetailsInputData,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getFormattedAmount } from '@zonofi/common';
import { Hoverable } from 'react-native-web-hover';
import { margin, positions } from '@mui/system';

export interface ProductDetailsProps {
  productDetails: ProductDetailsInputData;
  enableIcon: boolean;
  lockProduct?: () => void | undefined;
  isActiveForOrder: boolean;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  productDetails,
  enableIcon,
  lockProduct,
  isActiveForOrder,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [showWarningModal, setShowWarningModal] = useState(false);

  const userType = useGetLoggedInUserType();
  const isDev = getConfigValue('APP_ENV') === 'DEV';

  const renderDescription = () =>
    `Are you sure you want to ${
      !isActiveForOrder ? 'Unlock' : 'Lock'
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
      heading: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            style={[
              styles.heading,
              {
                fontFamily: theme.fontConfig.bold.fontFamily,
                color: theme.text.primary,
              },
            ]}
          >
            Product Details
          </Text>
          {userType === 'cfa' && (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon
                name={'locked'}
                type="fontisto"
                size={16}
                color="#4E4E4E"
                style={{ marginRight: 5 }}
              />
              <Text
                style={{
                  color: theme.text.primary,
                  fontSize: 16,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  marginRight: 5,
                }}
              >
                Lock For Order
              </Text>
              <Switch
                isEnable={!isActiveForOrder}
                onChange={() => setShowWarningModal(true)}
                switchContainerStyles={{ marginTop: 2.5 }}
              />
            </View>
          )}
        </View>
      ),
      value: (
        <View>
          <DetailsItem
            heading={'Product Title'}
            value={productDetails?.title}
          />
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
          <View style={styles.row}>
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
            <DetailsItem
              heading={'Categories'}
              list={
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      height: 'auto',
                      flexWrap: 'wrap',
                      width: 'auto',
                    }}
                  >
                    {productDetails?.categories
                      ?.slice(0, 2)
                      .map((item) =>
                        getTagItem(
                          item.categoryName,
                          25,
                          theme?.enableEdit,
                          false,
                          () => null
                        )
                      )}
                  </View>
                  {productDetails?.categories?.length > 2 && (
                    <Hoverable>
                      {({ hovered }) => (
                        <CustomPopUp
                          icon={
                            <View
                              style={[
                                {
                                  borderRadius: 4,
                                  marginLeft: 6,
                                  borderWidth: 1,
                                  borderColor: 'transparent',
                                  width: 30,
                                  height: 20,
                                  flexDirection: 'row',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                },
                                hovered && {
                                  ...theme.filterButton.selected,
                                },
                              ]}
                            >
                              <p
                                style={{
                                  fontSize: 14,
                                  color: theme.text.primary,
                                  fontFamily:
                                    theme.fontConfig.regular.fontFamily,
                                  padding: 0,
                                  margin: 0,
                                  marginBottom: 3,
                                  cursor: 'pointer',
                                }}
                              >
                                {`+ ${productDetails?.categories?.length - 2}`}
                              </p>
                            </View>
                          }
                          iconStyles={{
                            width: 100,
                          }}
                          event="hover"
                          arrow={true}
                          color={theme.primary}
                          position={['bottom center', 'bottom left']}
                          content={
                            <View
                              style={[
                                styles.popupContainer,
                                {
                                  width: 200,
                                  height: 100,
                                  flexDirection: 'row',
                                  flexWrap: 'wrap',
                                  overflow: 'scroll',
                                  zIndex: 999995454545,
                                },
                              ]}
                            >
                              {productDetails?.categories
                                ?.slice(2, productDetails?.categories?.length)
                                .map((item) =>
                                  getTagItem(
                                    item.categoryName,
                                    25,
                                    theme?.enableEdit,
                                    false,
                                    () => null
                                  )
                                )}
                            </View>
                          }
                        />
                      )}
                    </Hoverable>
                  )}
                </View>
              }
              // value={productDetails?.categoryName}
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
                heading={isPharmConnect ? 'PTS' : 'Buying Price'}
                value={`₹${productDetails?.price}`}
              />
            </View>
            <DetailsItem
              heading={isPharmConnect ? 'PTR' : 'Selling Price'}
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
    ...(isPharmConnect
      ? [
          {
            heading: 'Facets',
            value: productDetails?.facets?.map((item) => (
              <View style={styles.row}>
                <View style={styles.width}>
                  <DetailsItem
                    heading={item?.name}
                    value={
                      item?.values?.map((x) =>
                        !_.isUndefined(x?.facetValue)
                          ? x?.facetValue.toString()
                          : ''
                      )[0]
                    }
                  />
                </View>
              </View>
            )),
            divider: true,
          },
        ]
      : []),
    ...(isPharmConnect
      ? [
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
        ]
      : []),
  ];
  return (
    <>
      <ScrollView style={styles.container}>
        {data.map((item) => (
          <DetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))}
      </ScrollView>
      <WarningModal
        heading={'Warning'}
        open={showWarningModal}
        onClose={() => {
          setShowWarningModal(false);
        }}
        content={renderDescription()}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setShowWarningModal(false),
        }}
        primaryButton={{
          text: !isActiveForOrder ? 'Unlock' : 'Lock',
          onPress: () => {
            lockProduct && lockProduct();
            setShowWarningModal(false);
          },
        }}
      />
    </>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flex: 1,
  },
  heading: {
    fontSize: 16,
    paddingLeft: 10,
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
  popupContainer: {
    shadowColor: colors.black.color,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { height: 4, width: 0 },
    backgroundColor: colors.white.color,
    borderWidth: 1,
    borderColor: '#C9CCD680',
    borderRadius: 4,
    paddingVertical: 6,
    position: 'absolute',
    minWidth: 100,
    top: 10,
    left: -230,
  },
});
export default ProductDetails;
