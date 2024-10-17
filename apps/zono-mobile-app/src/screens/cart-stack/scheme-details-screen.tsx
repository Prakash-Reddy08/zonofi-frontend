import React, { useEffect, useState } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { SafeAreaView, ScrollView, View } from 'react-native';
import {
  colors,
  globalStyles,
  Strings,
  SchemesListItem,
  HeaderWithSub,
  SalesTag,
  HeaderWithInfo,
  PromotionTag,
  AddToCart,
  SchemeTypes,
  NewTag,
  getSchemeStatusConfig,
  getSchemeStartEndDates,
  AddToCartVariant,
  AppName,
  Status,
  Text,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import {
  ProductVariants,
  Scheme,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import _ from 'lodash';
import UltimateConfig from 'react-native-ultimate-config';
import { getFormattedAmount } from '@zonofi/common';

export const SchemeDetailsScreen: React.FC<
  QuickLinksStackNavProps<'SchemeDetailsScreen'>
> = ({ route }) => {
  const schemeId = route?.params?.id;
  const isHideAddToCartOrOrder = route?.params?.isHideAddToCartOrOrder;

  const [fetchSchemeDetails, fetchSchemeDetailsResponse] =
    useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsListMutation();
  const [schemeDetails, setSchemeDetails] = useState<Scheme>();
  const [productDetails, setProductDetails] = useState<ProductVariants>();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const {
    status: statusText,
    color: statusColor,
    backgroundColor: statusBackgroundColor,
  } = getSchemeStatusConfig(schemeDetails?.startsAt, schemeDetails?.endsAt);

  useEffect(() => {
    fetchSchemeDetails({
      principalWorkspaceId:
        selectedPrincipal?.principalWorkspaceId || workspaceId,
      id: schemeId,
    });
  }, []);

  useEffect(() => {
    if (fetchSchemeDetailsResponse?.isSuccess) {
      fetchSchemeDetailsResponse?.data?.skusX &&
        fetchXSKUs({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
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

  const division = !_.isEmpty(productDetails?.division)
    ? productDetails?.division[0]?.name
    : '-';

  const { status } = getSchemeStartEndDates(
    schemeDetails?.startsAt,
    schemeDetails?.endsAt
  );

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        globalStyles.flexColJcSpaceBetn,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <ScrollView style={[globalStyles.pH12]}>
        <View
          style={[
            globalStyles.flexColumn,
            globalStyles.pH12,
            globalStyles.pV16,
            globalStyles.borderRd8,
            globalStyles.mT12,
            globalStyles.mH2,
            UltimateConfig.APP === AppName.ZONO_DIGITAL &&
              globalStyles.shadowGreylightEffect,
            {
              backgroundColor: colors['lightTheme'].secondary,
            },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenter, globalStyles.flexWrap]}>
            <Text
              style={[
                globalStyles.mT4,
                globalStyles.textSecondaryGreyHmedium14,
                { fontSize: 12 },
              ]}
            >
              {`${Strings.SKU_X.replace('X', '')}`}
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textPrimaryGrey },
                ]}
              >
                {schemeDetails?.sku?.toString()}
              </Text>
            </Text>
            <NewTag
              textFontStyle={[globalStyles.ttHovesMedium10]}
              containerStyle={[globalStyles.pV2]}
            />
            {statusText === Status.ACTIVE ? (
              <Icon
                type="material-community"
                name="check-decagram"
                size={16}
                style={[
                  { color: colors['lightTheme'].checkGreen },
                  globalStyles.mH4,
                ]}
              />
            ) : (
              <Icon
                type="entypo"
                name="back-in-time"
                size={16}
                style={[
                  { color: colors['lightTheme'].danger },
                  globalStyles.mH4,
                ]}
              />
            )}
            <PromotionTag
              promotionType={schemeDetails?.promotionType}
              baseQty={Number(schemeDetails?.minimumQty)}
              freeQty={Number(schemeDetails?.qtyY)}
              discount={Number(schemeDetails?.discountPercentage)}
              containerStyle={[globalStyles.borderRd4]}
            />
          </View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mV4,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {_.startCase(_.camelCase(schemeDetails?.title))}
          </Text>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT2]}
          >
            <HeaderWithInfo
              amount={Number(schemeDetails?.pts) / 100}
              firstSub={
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? Strings.PTS
                  : Strings.PRICE
              }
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
            globalStyles.mT10,
            globalStyles.mH2,
            { backgroundColor: colors['lightTheme'].secondary },
            UltimateConfig.APP === AppName.ZONO_DIGITAL &&
              globalStyles.shadowGreylightEffect,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.pT12,
              globalStyles.pH12,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {Strings.SCHEMES}
          </Text>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.p8,
              globalStyles.mV12,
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
                globalStyles.ttHovesMedium12,
                globalStyles.mL8,
                { color: colors['lightTheme'].metallicSunburst },
              ]}
            >
              {Strings.SCHEME_AUTO_APPLIED}
            </Text>
          </View>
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
        </View>

        <View
          style={[
            globalStyles.p12,
            globalStyles.borderRd8,
            globalStyles.mT10,
            globalStyles.mH2,
            { backgroundColor: colors['lightTheme'].secondary },
            UltimateConfig.APP === AppName.ZONO_DIGITAL &&
              globalStyles.shadowGreylightEffect,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].primaryTextBlack },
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
              />
              <View>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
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
                header={Strings.HSN_CODE}
                sub={productDetails?.hsnCode || '-'}
              />
            </View>
            <View
              style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
            >
              <HeaderWithSub header={Strings.DIVSN} sub={division} />
            </View>
          </View>
          <Divider style={[globalStyles.divider, globalStyles.mT12]} />
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT16]}
          >
            <HeaderWithSub
              header={Strings.PTR}
              sub={getFormattedAmount(productDetails?.PTR / 100 || 0)}
              containerStyle={[globalStyles.flex1]}
              isAmount={true}
            />
            <HeaderWithSub
              header={Strings.MRP}
              sub={getFormattedAmount(productDetails?.MRP / 100 || 0)}
              containerStyle={[globalStyles.flex1]}
              isAmount={true}
            />
            <View style={[globalStyles.flex1]}>
              {/* empty view just to align siblings */}
            </View>
          </View>
        </View>

        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mT10,
            globalStyles.mB12,
            globalStyles.mH2,
            { backgroundColor: colors['lightTheme'].secondary },
            UltimateConfig.APP === AppName.ZONO_DIGITAL &&
              globalStyles.shadowGreylightEffect,
          ]}
        >
          <Text
            style={[
              globalStyles.p12,
              globalStyles.pB0,
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].primaryTextBlack },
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
            />
            <HeaderWithSub
              header={Strings.BOX_QTY}
              sub={
                productDetails?.packingInfo
                  ? Strings.BOX_X.replace('X', productDetails?.packingInfo)
                  : '-'
              }
            />
          </View>
        </View>
      </ScrollView>
      {!isHideAddToCartOrOrder && (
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
            isDisabled={status !== Strings.ACTIVE}
            variant={AddToCartVariant.DETAILS}
          />
        </View>
      )}
    </SafeAreaView>
  );
};
