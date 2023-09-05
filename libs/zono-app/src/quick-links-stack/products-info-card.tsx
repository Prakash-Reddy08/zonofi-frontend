/* eslint-disable no-extra-boolean-cast */
import { StyleSheet, Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import { Strings } from '../constants';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

const currencyFormat = Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
});
const roundedCurrencyFormat = Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
});

const getFormattedAmount = (amt?: number | null) => {
  if (!_.isUndefined(amt) && !_.isNull(amt) && _.isFinite(amt)) {
    if (!Number.isInteger(amt)) {
      return currencyFormat.format(amt);
    } else {
      return roundedCurrencyFormat.format(amt);
    }
  }
  return '₹ X'.replace('X', '0');
};
interface ProductsInfoCardProps {
  item: ProductVariants;
  onPress: (id: number) => void;
}
export const ProductsInfoCard: React.FC<ProductsInfoCardProps> = ({
  item,
  onPress,
}) => {
  return (
    <ThreeVerticalSectionsCard
      onPress={() => onPress(item?.id)}
      firstSection={
        <View style={[globalStyles.flexColumn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {item.sku}
            </Text>
          </View>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {item.name}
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
              {Strings.C_STOCK}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {item.stock}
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
              {Strings.PACK_SIZE}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {item.packSize}
            </Text>
          </View>
          <Icon name="dot-single" type="entypo" color="black" />
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              name="percent"
              type="feather"
              color={colors['lightTheme'].grey}
            />
            <Text
              style={[
                globalStyles.poppinMedium12,
                globalStyles.mH4,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.MARGIN}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {getFormattedAmount((item?.PTR - item?.price) / 100)}
              <Text style={styles.percentText}>(5%)</Text>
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
              {Strings.PTS}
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
          {Boolean(Math.round(Math.random())) ? (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceAr,
                globalStyles.borderRd4,
                {
                  borderStyle: 'solid',
                  borderWidth: 1,
                  borderColor: colors['lightTheme'].steelBlueOpacity20,
                },
              ]}
            >
              <TouchableOpacity
                style={[
                  globalStyles.padding7,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].red10Opacity,
                  },
                ]}
              >
                <Icon
                  name="trash-outline"
                  type="ionicon"
                  color={colors['lightTheme'].red}
                  size={20}
                />
              </TouchableOpacity>

              <View style={[globalStyles.pV7, globalStyles.pH13]}>
                <Text
                  style={[
                    globalStyles.poppinBold14,
                    {
                      color: colors['lightTheme'].textPrimary,
                    },
                  ]}
                >
                  50
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  globalStyles.padding7,
                  globalStyles.borderRd3,
                  {
                    backgroundColor: colors['lightTheme'].crayolaBlue,
                  },
                ]}
              >
                <Icon
                  name="plus"
                  type="antdesign"
                  color={colors['lightTheme'].white}
                  size={22}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[
                globalStyles.pH12,
                globalStyles.pV6,
                globalStyles.borderRd4,
                { backgroundColor: colors['lightTheme'].crayolaBlue },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                {Strings.ADD_TO_CART}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  percentText: {
    fontSize: 8,
  },
});
