import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import { Strings } from '../constants';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { ZinsTooltipContent } from './zins-tooltip-content';

interface ProductOtherDetailsTabProps {
  productDetails?: ProductVariants;
}

export const ProductOtherDetailsTab: React.FC<ProductOtherDetailsTabProps> = ({
  productDetails,
}) => {
  return (
    <ScrollView style={[globalStyles.mH12]}>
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
          {Strings.STOCK_SALES}
        </Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT16]}
        >
          <HeaderWithSub
            header={Strings.CRR_STOCK}
            subPositionEnd={'flex-start'}
            sub={productDetails?.stock?.toString() || '-'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subColor={colors['lightTheme'].cashyGreen}
          />
          <HeaderWithSub
            subPositionEnd={'flex-start'}
            header={Strings.SALES_30_DAYS}
            sub={productDetails?.sales?.toString() ?? '-'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
          />
          <HeaderWithSub
            header={Strings.INV_DAYS}
            sub={'-'}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
          />
        </View>
        <View style={[globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.CFA_STOCK}
            sub={'-'}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subColor={colors['lightTheme'].cashyGreen}
          />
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
          {Strings.PROD_ATTR}
        </Text>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            subPositionEnd={'flex-start'}
            header={Strings.SRT_ORDR}
            sub={productDetails?.sortOrder.toString()}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.MIN_ORDR_QTY}
            sub={Strings.PCS_X.replace(
              'X',
              productDetails?.minOrderQty.toString()
            )}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.MAX_ORDR_QTY}
            sub={Strings.PCS_X.replace(
              'X',
              productDetails?.maxOrderQty.toString()
            )}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.QTY_MULTI}
            subPositionEnd={'flex-start'}
            sub={productDetails?.qtyMultiplier.toString()}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.PROD_EXP}
            sub={'-'}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.ZINS}
            subPositionEnd={'flex-start'}
            sub={productDetails?.ZINS ? Strings.APPLIED : Strings.NOT_APPLIED}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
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
          sub={'None'}
          subPositionEnd={'flex-start'}
          headerFontStyle={globalStyles.poppinMedium10}
          subFontStyle={globalStyles.poppinRegular14}
          containerStyle={[globalStyles.flex1, globalStyles.mT16]}
        />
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
          {Strings.SHIPPING_AND_SIZE}
        </Text>

        <View style={[globalStyles.flexRowAlCenterJcSpaceAr, globalStyles.p12]}>
          <HeaderWithSub
            header={Strings.GROSS_WGHT}
            sub={Strings.X_KG.replace(
              'X',
              productDetails?.grossWeight?.toString()
            )}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.NET_WGHT}
            sub={Strings.X_KG.replace(
              'X',
              productDetails?.netWeight?.toString()
            )}
            subPositionEnd={'flex-start'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.VOL}
            subPositionEnd={'flex-start'}
            sub={productDetails?.volume?.toString()}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
      </View>
    </ScrollView>
  );
};
