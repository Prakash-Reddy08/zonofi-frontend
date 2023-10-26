import React, { useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import {
  colors,
  globalStyles,
  Strings,
  SchemesListItem,
  HeaderWithSub,
  SalesTag,
  getFormattedAmount,
  HeaderWithInfo,
  ACTUAL_WIDTH,
  PromotionTag,
  ACTUAL_HEIGHT,
  AddToCart,
  SchemeTypes,
  NewTag,
  Toast,
  Tag,
  getSchemeStatusConfig,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import {
  ProductVariants,
  Scheme,
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import _ from 'lodash';
import moment from 'moment';

export const SchemeDetailsScreen: React.FC<
  CartStackNavProps<'SchemeDetailsScreen'>
> = ({ route }) => {
  const schemeId = route?.params?.id;

  const [fetchSchemeDetails, fetchSchemeDetailsResponse] =
    useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsListMutation();
  const [schemeDetails, setSchemeDetails] = useState<Scheme>();
  const [productDetails, setProductDetails] = useState<ProductVariants>();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const {
    status: statusText,
    color: statusColor,
    backgroundColor: statusBackgroundColor,
  } = getSchemeStatusConfig(schemeDetails?.startsAt, schemeDetails?.endsAt);

  useEffect(() => {
    fetchSchemeDetails({
      principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      id: schemeId,
    });
  }, []);

  useEffect(() => {
    if (fetchSchemeDetailsResponse?.isSuccess) {
      fetchSchemeDetailsResponse?.data?.skusX &&
        fetchXSKUs({
          workspaceId: selectedPrincipal.principalWorkspaceId,
          body: {
            skuCode: fetchSchemeDetailsResponse?.data?.skusX[0],
            includeFacets: true,
            includeDivisions: true,
            includeCfas: true,
          },
          params: {
            pageNo: 1,
            pageSize: 10,
            customerId: selectedPrincipal?.inviteId,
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

  const isBuyXGetY = schemeDetails?.promotionType === SchemeTypes.BUYXGETY;

  const cartProduct = {
    id: Number(
      JSON.parse(
        isBuyXGetY
          ? schemeDetails?.variantIdsX ?? '[0]'
          : schemeDetails?.productVariantIds ?? '[0]'
      )[0]
    ),
    baseUom: schemeDetails?.baseUom ? schemeDetails?.baseUom : '-',
    minOrderQty: isBuyXGetY
      ? Number(schemeDetails?.qtyXFrom)
      : schemeDetails?.minimumQty ?? 1,
    maxOrderQty: isBuyXGetY
      ? Number(schemeDetails?.qtyXTo)
      : schemeDetails?.maximumQty ?? 100,
    packSize: schemeDetails?.packSize ?? '1',
  };

  return (
    <SafeAreaView
      style={[
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexColAlCenterJcSpaceBetn,
          { height: ACTUAL_HEIGHT * 0.84 },
        ]}
      >
        <ScrollView style={[{ width: ACTUAL_WIDTH }, globalStyles.pH12]}>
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
                  globalStyles.mT4,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {schemeDetails?.sku}
              </Text>
              <NewTag
                textFontStyle={globalStyles.segoeUIBold8}
                containerStyle={[globalStyles.pV4]}
              />
              <Tag
                containerStyle={[globalStyles.mH4]}
                text={statusText}
                backgroundColor={statusBackgroundColor}
                textColor={statusColor}
                variant="small"
              />
              <PromotionTag
                promotionType={schemeDetails?.promotionType}
                baseQty={Number(schemeDetails?.minimumQty)}
                freeQty={Number(schemeDetails?.qtyY)}
                discount={Number(schemeDetails?.discountPercentage)}
              />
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
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT25,
              ]}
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
                amountColor={colors['lightTheme'].magentaViolet}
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
                globalStyles.pT12,
                globalStyles.pH12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.SCHEMES}
            </Text>
            <View style={[globalStyles.pH12]}>
              {productDetails?.promotions
                ?.filter(
                  (promotion) =>
                    promotion?.promotionCode === schemeDetails.promotionCode
                )
                ?.map((item, index) => (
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
              style={[
                globalStyles.flexRow,
                globalStyles.flex1,
                globalStyles.mT16,
              ]}
            >
              <View
                style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
              >
                <HeaderWithSub
                  header={Strings.UPC}
                  sub={productDetails?.upcCode || '-'}
                  headerFontStyle={globalStyles.poppinMedium10}
                  subFontStyle={globalStyles.poppinRegular14}
                />
                <HeaderWithSub
                  header={Strings.CATEGORY}
                  sub={'-'}
                  headerFontStyle={globalStyles.poppinMedium10}
                  subFontStyle={globalStyles.poppinRegular14}
                />
              </View>
              <View
                style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
              >
                <HeaderWithSub
                  header={Strings.HSN_CODE}
                  sub={productDetails?.hsnCode || '-'}
                  headerFontStyle={globalStyles.poppinMedium10}
                  subFontStyle={globalStyles.poppinRegular14}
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
              <View
                style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
              >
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
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT16,
              ]}
            >
              <HeaderWithSub
                header={Strings.PTR}
                sub={getFormattedAmount(productDetails?.PTR / 100 || 0)}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
                containerStyle={[globalStyles.flex1]}
              />
              <HeaderWithSub
                header={Strings.MRP}
                sub={getFormattedAmount(productDetails?.MRP / 100 || 0)}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
                containerStyle={[globalStyles.flex1]}
              />
              <View style={[globalStyles.flex1]}>
                {/* empty view just to align siblings */}
              </View>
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
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.p12,
              ]}
            >
              <HeaderWithSub
                header={Strings.BASE_UOM}
                sub={productDetails?.baseUom || '-'}
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
              />
              <HeaderWithSub
                header={Strings.PACK_SIZE.replace(':', '')}
                sub={
                  productDetails?.packSize
                    ? Strings.PCS_X.replace(
                        'X',
                        productDetails?.packSize.toString()
                      )
                    : '-'
                }
                headerFontStyle={globalStyles.poppinMedium10}
                subFontStyle={globalStyles.poppinRegular14}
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
              />
            </View>
          </View>
        </ScrollView>
        <View
          style={[
            globalStyles.width100,
            globalStyles.p12,
            globalStyles.topBorderR8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <AddToCart
            selectedOrder={cartProduct}
            isDisabled={
              moment(schemeDetails?.endsAt).isBefore(moment()) ||
              moment(schemeDetails?.startsAt).isAfter(moment())
            }
            variant="details"
          />
        </View>
      </View>
      <Toast />
    </SafeAreaView>
  );
};
