import { TextInput, TouchableOpacity, View, Image } from 'react-native';
import { ProductVariantStateData } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { PNGS, SVGS } from '../../assets';
import { Text } from '../../common';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { InputKeyboardType } from '../../types';
import { Grayscale } from 'react-native-color-matrix-image-filters';

interface ProductListItemProps {
  item: ProductVariantStateData;
  index: number;
  onProductSelectedPress?: (id: number) => void;
  onPriceChange?: (productVariantId: number, newPrice: number) => void;
  needSelection?: boolean;
  needGrayscale?: boolean;
  isSelected: boolean;
}

export const ProductListItem: React.FC<ProductListItemProps> = ({
  item,
  index,
  onProductSelectedPress,
  onPriceChange,
  needSelection = false,
  needGrayscale = false,
  isSelected,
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
        {/* <View
          style={[globalStyles.pH22,
            globalStyles.pV31,
            globalStyles.borderRd12, {
            backgroundColor: '#F5F5F5',
          }]}
        >
          {needSelection && (
            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.width92,
              ]}
            >
              {isSelected ? (
                <View style={[globalStyles.posTopMinus2]}>
                  <SVGS.SquareSelected />
                </View>
              ) : (
                <View style={[globalStyles.posTopMinus2]}>
                  <SVGS.SquareUnselected />
                </View>
              )}
              <SVGS.UploadBlack width={24} height={23} style={globalStyles.posRight4} />
            </View>
          )}

          <SVGS.PackageDelivery />
        </View> */}
        <View
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.borderRd12,
            globalStyles.width92,
            globalStyles.height110,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {needGrayscale ? (
            isSelected ? (
              <Image
                //@ts-ignore
                source={PNGS.Masala}
                style={[globalStyles.width92, globalStyles.height94]}
              />
            ) : (
              <Grayscale>
                <Image
                  //@ts-ignore
                  source={PNGS.Masala}
                  style={[globalStyles.width92, globalStyles.height94]}
                />
              </Grayscale>
            )
          ) : (
            <Image
              //@ts-ignore
              source={PNGS.Masala}
              style={[globalStyles.width92, globalStyles.height94]}
            />
          )}

          {needSelection && (
            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.posLeft0,
                globalStyles.posTop0,
              ]}
            >
              {isSelected ? (
                <SVGS.SquareSelected
                  //@ts-ignore
                  style={[globalStyles.posTop1]}
                />
              ) : (
                <SVGS.SquareUnselected
                  //@ts-ignore
                  style={[globalStyles.posTop1]}
                />
              )}
            </View>
          )}
        </View>
        <View style={[globalStyles.mL12, globalStyles.flexColumnJcSpaceBtwn]}>
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].secondaryBlack,
                  maxWidth: ACTUAL_WIDTH * 0.6,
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
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {text}
                </Text>
              ))}
            </View>
          </View>

          <View style={[globalStyles.mB4]}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {Strings.PRICE}
            </Text>

            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.mL8,
                  globalStyles.posAbsolute,
                  {
                    color: isSelected
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].textFive,
                  },
                ]}
              >
                {Strings.RUPEE_SIGN}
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
                    color: isSelected
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].textFive,
                  },
                ]}
                onChangeText={handlePriceChange}
                value={String(item?.productVariantPrice)}
                placeholder="000"
                keyboardType={InputKeyboardType.NUMBER}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};
