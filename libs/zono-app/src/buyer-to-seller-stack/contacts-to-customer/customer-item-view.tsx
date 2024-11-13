import {
  AllContactsData,
  getSelectedCustomerIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, Divider, Text } from '../../common';
import { SVGS } from '../../assets';

interface CustomerItemView {
  item: AllContactsData;
  index: number;
  datalength?: number;
  onCustomerPress: (id: string) => void;
}

export const CustomerItemView: React.FC<CustomerItemView> = ({
  item,
  index,
  datalength = 0,
  onCustomerPress,
}) => {
  const allSelectedCustomerIds = useAppSelector(getSelectedCustomerIds) ?? [];
  const isSelected = allSelectedCustomerIds?.includes(item?.id);
  const { customerDetails } = item || {};

  return (
    <View style={[globalStyles.mH16]}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pT16,
          globalStyles.pB10,
          index === 0 && globalStyles.borderRdTop12,
          index === datalength - 1 && globalStyles.borderRdBottom12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        onPress={() => onCustomerPress(item?.id)}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <Avatar profileUrl="" title={customerDetails?.name} size={36} />
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {customerDetails?.name}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].smokeGray },
              ]}
            >
              {customerDetails?.telephone?.slice(3)}
            </Text>
          </View>
        </View>
        <View style={[globalStyles.mR10]}>
          {isSelected ? <SVGS.SelectedCheck /> : <SVGS.UnselectedCheck />}
        </View>
      </TouchableOpacity>
      {index !== datalength - 1 && (
        <Divider
          style={[{ backgroundColor: colors['lightTheme'].snowColor }]}
        />
      )}
    </View>
  );
};
