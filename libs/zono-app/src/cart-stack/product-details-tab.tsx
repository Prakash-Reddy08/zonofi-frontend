import { ScrollView, View, Animated as RNAnimated } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { HeaderWithInfo } from './header-with-info';
import { Strings } from '../constants';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { SalesTag } from './sales-tag';
import { Divider } from 'react-native-paper';
import {
  ProductVariants,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import _ from 'lodash';
import { SchemesListItem } from './schemes-list-item';
import { PromotionTag } from './promotion-tag';
import { DetailsAccordian } from './details-accordian';
import { ExpandableText, NewTag } from '../common';
import { AppName } from '../types';
import UltimateConfig from 'react-native-ultimate-config';
import { SVGS } from '../assets';

interface ProductDetailsTabProps {
  productDetails?: ProductVariants;
  absoluteHeaderHeight?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
}

export const ProductDetailsTab: React.FC<ProductDetailsTabProps> = ({
  productDetails,
  absoluteHeaderHeight = 0,
  headerTransparentOnScroll,
}) => {
  const facet = productDetails?.facets?.length
    ? productDetails?.facets[0]
    : undefined;
  const cfaId = productDetails?.cfas ? productDetails?.cfas[0]?.cfaId : '';
  const isActiveForOrder = productDetails?.isActiveForOrderCfaIds
    ? productDetails?.isActiveForOrderCfaIds?.includes(cfaId)
    : true;
  const isCfa = useGetLoggedInUserType() == 'cfa';

  return (
    <RNAnimated.ScrollView
      style={[
        globalStyles.mH12,
        {
          overflow: 'visible',
          backgroundColor: colors['lightTheme'].background,
        },
        globalStyles.mT10,
      ]}
      contentContainerStyle={{ paddingTop: absoluteHeaderHeight }}
      showsVerticalScrollIndicator={false}
      onScroll={RNAnimated.event(
        [
          {
            nativeEvent: {
              contentOffset: {
                y: headerTransparentOnScroll,
              },
            },
          },
        ],
        {
          useNativeDriver: true,
        }
      )}
    >
      <View
        style={[
          globalStyles.flexColumn,
          globalStyles.pH12,
          globalStyles.pV8,
          globalStyles.borderRd8,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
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
              {productDetails?.sku?.toString()}
            </Text>
          </Text>
          {productDetails?.collections?.includes(Strings.NEW.toLowerCase()) && (
            <NewTag />
          )}
          {productDetails?.promotions?.map((item) => (
            <PromotionTag
              promotionType={item?.promotionType}
              baseQty={item?.minQtyASC}
              freeQty={item?.freeQtyASC}
              discount={Number(item?.discount)}
              containerStyle={[globalStyles.mL4]}
            />
          ))}
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.lineHeight14,
              globalStyles.mV2,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {_.startCase(_.camelCase(productDetails?.name))}
          </Text>
          {isCfa && !isActiveForOrder && <SVGS.LockIcon />}
        </View>
        {!_.isEmpty(productDetails?.shortDescription) && (
          <ExpandableText text={productDetails?.shortDescription} />
        )}
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pR20,
            globalStyles.mT4,
          ]}
        >
          <HeaderWithInfo
            amount={productDetails?.price / 100}
            firstSub={Strings.PRICE}
            secondSub={Strings.X_GST_APPLICABLE.replace(
              'X',
              productDetails?.taxCategory.name?.includes('-')
                ? `${productDetails?.taxCategory.name.split('-')[1]}%`
                : ''
            )}
          />
          <HeaderWithInfo
            amount={
              productDetails?.PTR
                ? (productDetails?.PTR - productDetails?.price) / 100
                : 0
            }
            firstSub={Strings.YOUR_MARGIN}
            secondSub={Strings.X_PERCENT.replace('X', productDetails?.margin)}
            amountColor={colors['lightTheme'].magentaViolet}
          />
          <HeaderWithInfo
            amount={productDetails?.stock}
            firstSub={Strings.CRR_STOCK}
            secondSub={Strings.PACK_SIZE_X.replace(
              'X',
              productDetails?.packSize?.toString()
            )}
            stock={true}
          />
        </View>
      </View>
      <View
        style={[
          globalStyles.p12,
          globalStyles.borderRd8,
          globalStyles.mT6,
          { backgroundColor: colors['lightTheme'].secondary },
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
          style={[globalStyles.flexRow, globalStyles.flex1, globalStyles.mV16]}
        >
          <View
            style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
          >
            <HeaderWithSub
              header={Strings.UPC}
              sub={productDetails?.upcCode || '-'}
              headerFontStyle={globalStyles.ttHovesMedium12}
              subFontStyle={globalStyles.ttHovesMedium14}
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
            <HeaderWithSub
              header={Strings.DIVSN}
              sub={
                !_.isEmpty(productDetails?.division)
                  ? productDetails?.division[0]?.name
                  : '-'
              }
            />
          </View>
        </View>
        <Divider style={[globalStyles.divider, globalStyles.mT12]} />
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap24,
            globalStyles.mT16,
          ]}
        >
          <View
            style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
          >
            <HeaderWithSub
              header={Strings.PTR}
              sub={getFormattedAmount(productDetails?.PTR / 100 || 0)}
              isAmount={true}
            />
          </View>
          <View
            style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
          >
            <HeaderWithSub
              header={Strings.MRP}
              sub={getFormattedAmount(productDetails?.MRP / 100 || 0)}
              containerStyle={[]}
              isAmount={true}
            />
          </View>
          <View
            style={[globalStyles.flexColumnAlFlexStart, globalStyles.flex1]}
          >
            {/* empty view just added  for  alignment of other sibling items */}
          </View>
        </View>
      </View>
      {!_.isEmpty(productDetails?.promotions) && (
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mT6,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.p12,
              globalStyles.pB4,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.SCHEMES}
          </Text>
          <View style={[globalStyles.p12]}>
            {productDetails?.promotions?.map((item, index) => (
              <SchemesListItem
                item={item}
                dataLength={productDetails?.promotions.length}
                index={index}
              />
            ))}
          </View>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.p8,
              globalStyles.mB10,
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
        </View>
      )}

      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.mT6,
          { backgroundColor: colors['lightTheme'].secondary },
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
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.PACK_SIZE.replace(':', '')}
            sub={Strings.PCS_X.replace(
              'X',
              productDetails?.packSize?.toString()
            )}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.BOX_QTY}
            sub={
              productDetails?.packingInfo
                ? Strings.BOX_X.replace('X', productDetails?.packingInfo)
                : '-'
            }
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
        </View>
      </View>
      {facet && (
        <DetailsAccordian
          title={Strings.FACETS}
          info={[
            {
              header: facet?.name,
              value: facet?.values?.length
                ? facet?.values[0]?.facetValue || ''
                : '',
            },
          ]}
        />
      )}
    </RNAnimated.ScrollView>
  );
};
