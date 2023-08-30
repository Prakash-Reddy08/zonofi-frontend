import React, { useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ACTUAL_WIDTH,
  ScrollCarousel,
  SectionSlider,
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  Strings,
  SchemesListItem,
  HeaderWithSub,
  SalesTag,
  getFormattedAmount,
} from '@zonofi/zono-app';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import { HeaderWithInfo } from 'libs/zono-app/src/cart-stack/header-with-info';
import {
  GetScheme,
  ProductVariants,
  Promotion,
  Scheme,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import _ from 'lodash';

export const SchemeDetailsScreen: React.FC<
  CartStackNavProps<'SchemeDetailsScreen'>
> = ({ navigation, route }) => {
  const schemeId = route?.params?.id;

  const [fetchSchemeDetails, fetchSchemeDetailsResponse] =
    useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsListMutation();
  const [schemeDetails, setSchemeDetails] = useState<Scheme>();
  const [productDetails, setProductDetails] = useState<ProductVariants>();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  useEffect(() => {
    fetchSchemeDetails({
      principalWorkspaceId: selectedPrincipal?.sellerId,
      id: schemeId,
    });
  }, []);

  useEffect(() => {
    if (fetchSchemeDetailsResponse?.isSuccess) {
      fetchSchemeDetailsResponse?.data?.skusX &&
        fetchXSKUs({
          workspaceId: selectedPrincipal.sellerId,
          body: {
            skuCode: fetchSchemeDetailsResponse?.data?.skusX[0],
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
          },
          params: {
            pageNo: 1,
            pageSize: 10,
            customerId: selectedPrincipal?.customerId,
          },
        });
    }
  }, [fetchSchemeDetailsResponse]);

  useEffect(() => {
    if (fetchSchemeDetailsResponse?.data && responseXSKUs?.data?.products) {
      const scheme = fetchSchemeDetailsResponse?.data;
      const product = responseXSKUs?.data?.products[0]?.productVariants[0];
      setProductDetails(product);
      setSchemeDetails(scheme);
    }
  }, [fetchSchemeDetailsResponse, responseXSKUs]);

  return (
    <>
      {fetchSchemeDetailsResponse?.isLoading || responseXSKUs?.isLoading ? (
        <ActivityIndicator
          color={colors?.lightTheme?.grey75Opacity}
          size={'large'}
          style={[
            globalStyles.flexColumnAlCenter,
            globalStyles.posAbsolute,
            globalStyles.posTop0,
            globalStyles.posBottom0,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.transparentBG,
            {
              zIndex: 9999,
            },
          ]}
        />
      ) : null}
      <ScrollView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].brightGray },
        ]}
      >
        <View
          style={[
            globalStyles.flexColumn,
            globalStyles.pH12,
            globalStyles.pV16,
            globalStyles.borderRd8,
            globalStyles.mT12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {schemeDetails?.sku}
            </Text>
            <View
              style={[
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.p4,
                globalStyles.borderRd4,
                globalStyles.mL10,
                {
                  backgroundColor: colors['lightTheme'].magentaViolet10Opacity,
                },
              ]}
            >
              <Icon name="pricetag-outline" type="ionicon" size={8} />
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  globalStyles.mL4,
                  { color: colors['lightTheme'].magentaViolet },
                ]}
              >
                NEW
              </Text>
            </View>
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              globalStyles.mV5,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {schemeDetails?.name}
          </Text>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT25]}
          >
            <HeaderWithInfo
              amount={Number(schemeDetails?.pts) / 100}
              firstSub={Strings.PTS}
              secondSub={'18% GST is applicable'}
            />
            <HeaderWithInfo
              amount={10}
              firstSub={Strings.YOUR_MARGIN}
              secondSub={Strings.X_PERCENT.replace('X', '12')}
            />
            <HeaderWithInfo
              amount={productDetails?.stock}
              firstSub={Strings.CRR_STOCK}
              secondSub={Strings.PACK_SIZE_X.replace(
                'X',
                productDetails?.packSize.toString()
              )}
              stock={true}
            />
          </View>
        </View>

        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mT12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              globalStyles.p12,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.SCHEMES}
          </Text>
          <View style={[globalStyles.p12]}>
            {productDetails?.promotions?.map((item, index) => (
              <SchemesListItem
                item={item}
                dataLength={productDetails?.promotions?.length}
                index={index}
              />
            ))}
          </View>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.p8,
              { backgroundColor: colors['lightTheme'].lightGoldernRod },
            ]}
          >
            <Icon
              type="foundation"
              name="info"
              color={colors['lightTheme'].metallicSunburst}
              size={14}
            />
            <Text
              style={[
                globalStyles.poppinMedium10,
                globalStyles.mL8,
                { color: colors['lightTheme'].metallicSunburst },
              ]}
            >
              {Strings.SCHEME_AUTO_APPLIED}
            </Text>
          </View>
        </View>

        <View
          style={[
            globalStyles.p12,
            globalStyles.borderRd8,
            globalStyles.mT12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.PROD_IDF_PRICN}
          </Text>
          <View
            style={[globalStyles.flexRowAlStartJcSpaceBetn, globalStyles.mT16]}
          >
            <View style={[globalStyles.flexColumnAlFlexStart]}>
              <HeaderWithSub
                header={Strings.UPC}
                sub={productDetails?.upcCode || '-'}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
                subPositionEnd={false}
              />
              <HeaderWithSub
                header={Strings.CATEGORY}
                sub={'-'}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
                subPositionEnd={false}
              />
            </View>
            <View style={[globalStyles.flexColumnAlFlexStart]}>
              <HeaderWithSub
                header={Strings.HSN_CODE}
                sub={productDetails?.hsnCode || '-'}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
                subPositionEnd={false}
              />
              <View>
                <Text
                  style={[
                    globalStyles.poppinMedium10,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  {Strings.COLL}
                </Text>
                <View style={[globalStyles.flexRowAlCenter]}>
                  {productDetails?.collections?.map((x) => (
                    <SalesTag text={x} />
                  ))}
                </View>
              </View>
            </View>
            <View style={[globalStyles.flexColumnAlFlexStart]}>
              <HeaderWithSub
                header={Strings.DIVSN}
                sub={
                  !_.isEmpty(productDetails?.division)
                    ? productDetails?.division[0]?.name
                    : '-'
                }
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
              />
            </View>
          </View>
          <Divider style={[globalStyles.divider, globalStyles.mT12]} />
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
            <HeaderWithSub
              header={Strings.PTR}
              sub={getFormattedAmount(productDetails?.PTR / 100 || 0)}
              headerFontStyle={globalStyles.poppinMedium10}
              subFontStyle={globalStyles.poppinRegular14}
            />
            <HeaderWithSub
              header={Strings.MRP}
              sub={getFormattedAmount(productDetails?.MRP / 100 || 0)}
              headerFontStyle={globalStyles.poppinMedium10}
              subFontStyle={globalStyles.poppinRegular14}
              subPositionEnd={false}
              containerStyle={[globalStyles.mL40]}
            />
          </View>
        </View>

        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mT12,
            globalStyles.mB12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              globalStyles.p12,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.BASE_UNIT_PACK_SIZE}
          </Text>

          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.p12]}
          >
            <HeaderWithSub
              header={Strings.BASE_UOM}
              sub={productDetails?.baseUom || '-'}
              headerFontStyle={globalStyles.poppinMedium10}
              subFontStyle={globalStyles.poppinRegular14}
              subPositionEnd={false}
            />
            <HeaderWithSub
              header={Strings.PACK_SIZE.replace(':', '')}
              sub={Strings.PCS_X.replace(
                'X',
                productDetails?.packSize?.toString()
              )}
              headerFontStyle={globalStyles.poppinMedium10}
              subFontStyle={globalStyles.poppinRegular14}
              subPositionEnd={false}
            />
            <HeaderWithSub
              header={Strings.BOX_QTY}
              sub={
                productDetails?.packingInfo
                  ? Strings.BOX_X.replace('X', productDetails?.packingInfo)
                  : '-'
              }
              headerFontStyle={globalStyles.poppinMedium10}
              subFontStyle={globalStyles.poppinRegular14}
              subPositionEnd={false}
            />
          </View>
        </View>
      </ScrollView>
    </>
  );
};
