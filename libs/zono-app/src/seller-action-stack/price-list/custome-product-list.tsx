import { TouchableOpacity, View } from 'react-native';
import {
  Cfa,
  getSavedProductIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles, Strings, Text } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';

export interface PriceListItem {
  productId: number;
  productVariantId: number;
  name: string;
  ptr: number;
  pts: number;
  cfas: Cfa[];
  sku: string;
}

export const CustomerProductList: React.FC<{
  item: PriceListItem;
  index: number;
  onItemPress: (item: PriceListItem) => void;
}> = ({ item, index, onItemPress }) => {
  const savedProductIds = useAppSelector(getSavedProductIds);
  const isSelected = savedProductIds.includes(item.productId);
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        globalStyles.mT10,
        globalStyles.p14,
        globalStyles.borderRd12,
        globalStyles.flexRowAlCenter,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      onPress={() => onItemPress(item)}
    >
      <Icon
        type={'material'}
        name={isSelected ? 'check-box' : 'check-box-outline-blank'}
        size={18}
        color={
          isSelected
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].textSecondaryGRey
        }
        style={[globalStyles.mR12]}
      />
      <View>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {item?.name}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {`${Strings.PRICE}: ${Strings.RUPEE_SIGN}${item?.ptr}`}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
