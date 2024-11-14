import {
  ProductVariantStateData,
  getBuyerSelectedIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TextInput, TouchableOpacity, View, Image } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { PNGS, SVGS } from '../../assets';
import { Text } from '../../common';
import { Strings } from '../../constants';
import { InputKeyboardType } from '../../types';

interface ProductListItemProps {
  item: ProductVariantStateData;
  index: number;
  onProductSelectedPress: (id: number) => void;
}

export const ProductListItem: React.FC<ProductListItemProps> = ({
  item,
  index,
  onProductSelectedPress,
}) => {
  const allSelectedProductIds = useAppSelector(getBuyerSelectedIds);
  const isSelected = allSelectedProductIds?.includes(item?.productVariantId);

  return (
    <View style={[globalStyles.mH16, globalStyles.mB8]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => onProductSelectedPress(item?.productVariantId)}
        style={[
          globalStyles.p12,
          globalStyles.borderRd12,
          globalStyles.flexRow,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View
          style={{
            paddingHorizontal: 22,
            paddingVertical: 31,
            borderRadius: 12,
            backgroundColor: '#F5F5F5',
          }}
        >
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.flexRowAlCenterJcSpaceBetn,
              { width: 92 },
            ]}
          >
            {isSelected ? (
              <View style={{ top: -2 }}>
                <SVGS.SquareSelected />
              </View>
            ) : (
              <View style={{ top: -2 }}>
                <SVGS.SquareUnselected />
              </View>
            )}
            <SVGS.UploadBlack width={24} height={23} style={{ right: 4 }} />
          </View>
          <SVGS.PackageDelivery />
        </View>
        {/* <View
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.borderRd12,
            {
              width: 92,
              height: 110,
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <Image source={PNGS.PhoneBook} style={{ width: 92, height: 94 }} />
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posLeft0,
              globalStyles.posTop0,
            ]}
          >
            {isSelected ? <SVGS.SquareSelected style={{ top: 1 }}/> : <SVGS.SquareUnselected style={{ top: 1 }} />}
          </View>
        </View> */}
        <View
          style={[
            globalStyles.mL12,
            {
              flexDirection: 'column',
              justifyContent: 'space-between',
            },
          ]}
        >
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item?.shortDescription}
            </Text>

            <View style={[globalStyles.flexRow, globalStyles.mT4]}>
              {[
                `${Strings.TAX}: ${item?.taxCategory?.code}`,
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
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.RUPEE_SIGN}
              </Text>
              <TextInput
                style={[
                  globalStyles.borderWidth1,
                  globalStyles.borderRd8,
                  globalStyles.pV0,
                  globalStyles.pL18,
                  globalStyles.pR12,
                  globalStyles.ttHovesDemiBold16,
                  {
                    height: 35,
                    width: 110,
                    borderColor: colors['lightTheme'].textSecondary,
                    color: colors['lightTheme'].black,
                  },
                ]}
                onChangeText={(text) => {}}
                value={String(item?.productVariantPrices[0]?.price / 100)}
                placeholder="000"
                keyboardType={InputKeyboardType.PHONE}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};
