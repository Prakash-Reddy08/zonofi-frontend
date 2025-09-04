import { View, Animated as RNAnimated } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../locales';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { ZinsTooltipContent } from './zins-tooltip-content';
import moment from 'moment';
import { Text } from '../common';

interface ProductOtherDetailsTabProps {
  productDetails?: ProductVariants;
  absoluteHeaderHeight?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
}

export const ProductOtherDetailsTab: React.FC<ProductOtherDetailsTabProps> = ({
  productDetails,
  absoluteHeaderHeight = 0,
  headerTransparentOnScroll,
}) => {
  return (
    <RNAnimated.ScrollView
      style={[
        globalStyles.mH12,
        globalStyles.overflowVisible,
        {
          backgroundColor: colors['lightTheme'].background,
        },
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
        },
      )}
    >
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
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {Strings.STOCK_SALES}
        </Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.CRR_STOCK}
            sub={productDetails?.stock?.toString() || '-'}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            subColor={colors['lightTheme'].cashyGreen}
          />
          <HeaderWithSub
            header={Strings.SALES_30_DAYS}
            sub={productDetails?.sales?.toString() || '-'}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.INV_DAYS}
            sub={'-'}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
        </View>
        <View style={[globalStyles.mT12]}>
          <HeaderWithSub
            header={Strings.CFA_STOCK}
            sub={'-'}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            subColor={colors['lightTheme'].cashyGreen}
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
          {Strings.PROD_ATTR}
        </Text>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.SRT_ORDR}
            sub={(productDetails?.sortOrder || 0).toString()}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.MIN_ORDR_QTY}
            sub={Strings.PCS_X.replace(
              'X',
              (productDetails?.minOrderQty || 0).toString(),
            )}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.MAX_ORDR_QTY}
            sub={Strings.PCS_X.replace(
              'X',
              (productDetails?.maxOrderQty || 0).toString(),
            )}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT20]}>
          <HeaderWithSub
            header={Strings.QTY_MULTI}
            sub={(productDetails?.qtyMultiplier || 0).toString()}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.PROD_EXP}
            sub={
              productDetails?.expiryDate
                ? moment(productDetails?.expiryDate).format('DD/MM/YYYY')
                : '-'
            }
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.ZINS}
            sub={productDetails?.ZINS ? Strings.APPLIED : Strings.NOT_APPLIED}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            subColor={colors['lightTheme'].cherryRed}
            containerStyle={[globalStyles.flex1]}
            isToolTip={true}
            toolTipContent={<ZinsTooltipContent zins={productDetails?.ZINS} />}
            toolTipIcon={
              <Icon
                type="antdesign"
                name="infocirlce"
                size={20}
                color={colors['lightTheme'].grey50Opacity}
              />
            }
          />
        </View>
        <HeaderWithSub
          header={Strings.COND}
          sub={Strings.NONE}
          headerFontStyle={globalStyles.ttHovesMedium12}
          subFontStyle={globalStyles.ttHovesMedium14}
          containerStyle={[globalStyles.flex1, globalStyles.mT16]}
        />
      </View>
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
            globalStyles.pB2,
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {Strings.SHIPPING_AND_SIZE}
        </Text>

        <View style={[globalStyles.flexRowAlCenterJcSpaceAr, globalStyles.p12]}>
          <HeaderWithSub
            header={Strings.GROSS_WGHT}
            sub={Strings.X_KG.replace(
              'X',
              (productDetails?.grossWeight || 0)?.toString(),
            )}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.NET_WGHT}
            sub={Strings.X_KG.replace(
              'X',
              (productDetails?.netWeight || 0)?.toString(),
            )}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.VOL}
            sub={(productDetails?.volume || 0)?.toString()}
            headerFontStyle={globalStyles.ttHovesMedium12}
            subFontStyle={globalStyles.ttHovesMedium14}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
      </View>
    </RNAnimated.ScrollView>
  );
};

export default ProductOtherDetailsTab;
