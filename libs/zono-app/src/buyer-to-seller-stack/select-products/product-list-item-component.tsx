import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { InputKeyboardType } from '../../types';
import { colors, globalStyles } from '../../styles';
import { ProductImageCard, TextInput, Text } from '../../common';
import { formatToIndianCurrency } from '../../helpers';
import { ACTUAL_WIDTH } from '../../constants';
import { ProductVariantStateData } from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';
import { i18nService } from '@zonofi/i18n';

interface ProductListItemProps {
  item: ProductVariantStateData;
  index: number;
  onProductSelectedPress?: (id: number) => void;
  onPriceChange?: (productVariantId: number, newPrice: number) => void;
  needSelection?: boolean;
  isSelected: boolean;
  needTextInput?: boolean;
  textContainerStyle?: ViewStyle;
}

export const ProductListItem: React.FC<ProductListItemProps> = ({
  item,
  index,
  onProductSelectedPress,
  onPriceChange,
  needSelection = false,
  isSelected,
  needTextInput = true,
  textContainerStyle,
}) => {
  const handlePriceChange = (newPrice: string) => {
    const price = parseFloat(newPrice);
    if (onPriceChange && !isNaN(price)) {
      onPriceChange(Number(item.productVariantId), price);
    }
  };

  return (
    <View style={[globalStyles.mH16, globalStyles.mB8]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => onProductSelectedPress?.(Number(item?.productVariantId))}
        style={[
          globalStyles.p12,
          globalStyles.borderRd12,
          globalStyles.flexRow,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <ProductImageCard
          isSelected={isSelected}
          iconRequire={needSelection}
          source={item?.assets?.[0]?.redirectUrl}
        />
        <View
          style={[
            textContainerStyle,
            globalStyles.mL12,
            globalStyles.flexColumnJcSpaceBtwn,
          ]}
        >
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].secondaryBlack,
                  maxWidth: ACTUAL_WIDTH * 0.6,
                  opacity: isSelected ? 1 : 0.6,
                },
              ]}
              numberOfLines={2}
            >
              {item?.shortName}
            </Text>

            <View style={[globalStyles.flexRow, globalStyles.mT4]}>
              {[
                `${Strings.TAX}: ${item?.taxCategoryCodes}`,
                ` ${Strings.DOT_SEPERATOR_M} `,
                `${Strings.PACK_SIZE} ${
                  item?.packSize < 9 ? `0${item?.packSize}` : item?.packSize
                }`,
              ].map((text, index) => (
                <Text
                  key={index}
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textSecondary,
                      opacity: isSelected ? 1 : 0.7,
                    },
                  ]}
                >
                  {text}
                </Text>
              ))}
            </View>
          </View>

          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                  opacity: isSelected ? 1 : 0.6,
                },
              ]}
            >
              {Strings.PRICE}
            </Text>

            {needTextInput ? (
              <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    globalStyles.mL8,
                    globalStyles.posAbsolute,
                    {
                      color: colors['lightTheme'].black,
                      opacity: isSelected ? 1 : 0.6,
                    },
                  ]}
                >
                  {i18nService.getCurrencySymbol()}
                </Text>
                <TextInput
                  editable={isSelected}
                  style={[
                    globalStyles.borderWidth1,
                    globalStyles.borderRd8,
                    globalStyles.pV0,
                    globalStyles.pL18,
                    globalStyles.pR12,
                    globalStyles.ttHovesDemiBold16,
                    globalStyles.height35,
                    globalStyles.width110,
                    {
                      borderColor: colors['lightTheme'].textSecondary,
                      color: colors['lightTheme'].black,
                      opacity: isSelected ? 1 : 0.6,
                    },
                  ]}
                  onChangeText={handlePriceChange}
                  value={formatToIndianCurrency(
                    String(item?.productVariantPrice)
                  )}
                  placeholder="000"
                  keyboardType={InputKeyboardType.NUMBER}
                />
              </View>
            ) : (
              <View>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {`${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
                    String(item?.productVariantPrice)
                  )}`}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};
