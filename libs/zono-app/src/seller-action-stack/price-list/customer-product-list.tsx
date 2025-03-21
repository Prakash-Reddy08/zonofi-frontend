import { TouchableOpacity, View } from 'react-native';
import {
  PriceProductListItem,
  getSavedProductIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { isUndefined } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { ProductImageCard, Text, TextInput } from '../../common';
import { Strings } from '../../constants';
import { InputKeyboardType } from '../../types';
import { formatToIndianCurrency } from '../../helpers';

interface CustomerProductListProps {
  item: PriceProductListItem;
  index: number;
  isDisabled?: boolean;
  onItemPress?: (item: PriceProductListItem) => void;
  requireCheckBox?: boolean;
  priceEditable?: boolean;
  onChangeText?: (item: PriceProductListItem, text: string) => void;
  requireClose?: boolean;
  onClosePress?: () => void;
}

export const CustomerProductList: React.FC<CustomerProductListProps> = ({
  item,
  index,
  isDisabled = false,
  onItemPress,
  requireCheckBox = true,
  priceEditable = false,
  onChangeText,
  requireClose = false,
  onClosePress,
}) => {
  const savedProductIds = useAppSelector(getSavedProductIds);
  const isSelected = savedProductIds.includes(item?.productVariantId);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        globalStyles.mT10,
        globalStyles.p14,
        globalStyles.borderRd12,
        globalStyles.flexRow,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      onPress={() => onItemPress?.(item)}
      disabled={isDisabled}
    >
      <ProductImageCard
        isSelected={isSelected}
        iconRequire={requireCheckBox}
        source={item?.assets?.[0]?.redirectUrl}
      />
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.flex1,
          globalStyles.justifyContentSpcbtwn,
        ]}
      >
        <View style={[globalStyles.mL15, globalStyles.justifyContentCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].secondaryBlack,
                opacity: isSelected ? 1 : 0.7,
              },
            ]}
          >
            {item?.name}
          </Text>
          {!priceEditable ? (
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].textSecondary,
                    opacity: isSelected ? 1 : 0.7,
                  },
                ]}
              >
                {`${Strings.PRICE}: `}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                    opacity: isSelected ? 1 : 0.6,
                  },
                ]}
              >{`${Strings.RUPEE_SIGN}${formatToIndianCurrency(
                item?.pts
              )}`}</Text>
            </View>
          ) : (
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mT8]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.PRICE}
              </Text>

              <View style={[globalStyles.flexRowAlCenter, globalStyles.mL8]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    globalStyles.mL8,
                    { color: colors['lightTheme'].black, position: 'absolute' },
                  ]}
                >
                  {Strings.RUPEE_SIGN}
                </Text>
                <TextInput
                  style={[
                    globalStyles.borderWidth1,
                    globalStyles.borderRd6,
                    globalStyles.pV0,
                    globalStyles.pL18,
                    globalStyles.pR12,
                    globalStyles.ttHovesDemiBold16,
                    {
                      height: 33,
                      width: 80,
                      borderColor: colors['lightTheme'].textSecondary,
                      color: colors['lightTheme'].black,
                    },
                  ]}
                  onChangeText={(text) => {
                    if (!isUndefined(onChangeText)) {
                      onChangeText(item, text);
                    }
                  }}
                  value={formatToIndianCurrency(String(item?.pts))}
                  placeholder="000"
                  keyboardType={InputKeyboardType.PHONE}
                />
              </View>
              {item?.pts !== item?.oldPts && (
                <View style={[globalStyles.mL8]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].textSecondary,
                        textDecorationLine: 'line-through',
                      },
                    ]}
                  >
                    {`${Strings.RUPEE_SIGN}${item?.oldPts}`}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
        {requireClose && (
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
            onPress={onClosePress}
          >
            <Icon
              type={'antdesign'}
              name={'close'}
              color={colors['lightTheme'].grey}
              size={20}
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};
