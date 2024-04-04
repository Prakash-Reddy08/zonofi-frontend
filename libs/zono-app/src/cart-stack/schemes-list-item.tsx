import { ScrollView, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { Promotion } from '@zonofi/seller-rtk-store';
import { SchemeTypes } from '../types';
import { getPromotionDetails, getSchemeStartEndDates } from '../helpers';

interface SchemesListItemProps {
  item: Promotion;
  index: number;
  dataLength: number;
}

export const SchemesListItem: React.FC<SchemesListItemProps> = ({ item }) => {
  const offer =
    item?.promotionType === SchemeTypes.BUYXGETY
      ? item?.freeQtyASC
      : Number(item?.discount);
  const { text, description } = getPromotionDetails(
    item?.promotionType,
    item?.minQtyASC,
    offer
  );

  const { dates, color, status } = getSchemeStartEndDates(
    item?.startsAt,
    item?.endsAt
  );

  return (
    <View style={globalStyles.pB4}>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            globalStyles.mR8,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {text}
        </Text>
        <Icon
          type="material-community"
          name="sale"
          color={colors['lightTheme'].burntUmber}
          size={15}
        />
      </View>
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.mV5,
          globalStyles.flexWrap,
        ]}
      >
        <Text
          style={[
            globalStyles.mB3,
            globalStyles.ttHovesDemiBold10,
            { color: color },
          ]}
        >
          {status}
        </Text>
        <Icon
          name="dot-single"
          type="entypo"
          color={colors['lightTheme'].textPrimary}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {dates}
        </Text>
        <Icon
          name="dot-single"
          type="entypo"
          color={colors['lightTheme'].textPrimary}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {`${Strings.SCHEME_CODE} ${item?.id}`}
        </Text>
      </View>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.pB8,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {description}
      </Text>
    </View>
  );
};
