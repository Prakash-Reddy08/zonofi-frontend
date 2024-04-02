import { StyleSheet, Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import UltimateConfig from 'react-native-ultimate-config';
import { AddToCart, NewTag } from '../common';
import { PromotionTag } from '../cart-stack';
import { getFormattedAmount } from '../helpers';
import React from 'react';
import { AddToCartVariant, AppName } from '../types';
import _ from 'lodash';

interface ProductsInfoCardProps {
  item: ProductVariants;
  onPress: (id: number) => void;
}
const ProductsInfoCardView: React.FC<ProductsInfoCardProps> = ({
  item,
  onPress,
}) => {
  return (
    <ThreeVerticalSectionsCard
      border={true}
      onPress={() => onPress(item?.id)}
      containerStyles={[globalStyles.pV12, globalStyles.mV4]}
      firstSection={
        <View style={[globalStyles.flexColumn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                globalStyles.pT4,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {`${Strings.SKU_X.replace('X', item?.sku?.toString())}`}
            </Text>
            {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
              <NewTag
                containerStyle={globalStyles.mL12}
                textFontStyle={globalStyles.segoeUIBold8}
              />
            )}
            {item?.promotions?.map((item) => (
              <PromotionTag
                promotionType={item?.promotionType}
                baseQty={item?.minQtyASC}
                freeQty={item?.freeQtyASC}
                discount={Number(item?.discount)}
                containerStyle={[globalStyles.mL4]}
              />
            ))}
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {_.startCase(_.camelCase(item.name))}
          </Text>
        </View>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceAr, globalStyles.mT10]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <SVGS.Stock />
            <Text
              style={[
                globalStyles.poppinMedium12,
                globalStyles.mH4,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.PTR}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {getFormattedAmount(item?.PTR / 100)}
            </Text>
          </View>
          <Icon name="dot-single" type="entypo" color="black" />
          <View style={[globalStyles.flexRowAlCenter]}>
            <SVGS.Pack />
            <Text
              style={[
                globalStyles.poppinMedium12,
                globalStyles.mH4,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.PACK_SIZE
                : Strings.MOQ}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item.packSize}
            </Text>
          </View>
          <Icon name="dot-single" type="entypo" color="black" />
          <View style={[globalStyles.flexRowAlCenter]}>
            <SVGS.MarginPercent />
            <Text
              style={[
                globalStyles.poppinMedium12,
                globalStyles.mH4,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.MARGIN
                : Strings.TAX_CATEGORY}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].lightPurple },
              ]}
            >
              {getFormattedAmount((item?.PTR - item?.price) / 100)}
              <Text style={styles.percentText}>{`(${item?.margin})`}</Text>
            </Text>
          </View>
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.PTS
                : Strings.PRICE}
            </Text>
            <Text
              style={[
                globalStyles.poppinSemiBold16,
                globalStyles.mL4,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {getFormattedAmount((item.price ?? 0) / 100)}
            </Text>
          </View>
          <AddToCart selectedOrder={item} variant={AddToCartVariant.LIST} />
        </View>
      }
    />
  );
};

export const ProductsInfoCard = React.memo(ProductsInfoCardView);

const styles = StyleSheet.create({
  percentText: {
    fontSize: 8,
  },
});
