import { View } from 'react-native';
import { LineDiscount } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { Text, TouchableEvent } from '../../common';
import { getCalculatedAmount } from '@zonofi/common';
import { Strings } from '../../locales';
import { i18nService } from '@zonofi/i18n';

type DiscountDetailsProps = {
  discount: LineDiscount;
  isEdit: boolean;
  price: number;
  qnty: number;
  onRemoveDiscount?: () => void;
};

export const LineDiscountDetails: React.FC<DiscountDetailsProps> = ({
  discount,
  qnty,
  price,
  isEdit,
  onRemoveDiscount,
}) => {
  const isPercentDiscount = discount?.discountType === 'percent';

  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.flexWrap,
        globalStyles.gap6,
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].limeGreen },
        ]}
      >
        <Text>{`${!isPercentDiscount ? i18nService.getCurrencySymbol() : ''} ${
          Number(discount?.discount) / (!isPercentDiscount ? 100 : 1)
        }${isPercentDiscount ? '%' : ''} ${Strings.OFFER_APPLIED}`}</Text>
        {isPercentDiscount && (
          <Text>
            <Text style={{ color: colors['lightTheme'].textSecondary }}>
              {` ${Strings.WORTH} `}
            </Text>
            <Text>
              {getCalculatedAmount(
                String((price * Number(discount?.discount)) / 100)
              )}
            </Text>
          </Text>
        )}
      </Text>
      {isEdit && (
        <TouchableEvent
          onPress={() => {
            onRemoveDiscount?.();
          }}
          style={[
            globalStyles.borderRd4,
            globalStyles.mH2,
            globalStyles.pH6,
            globalStyles.pV2,
            globalStyles.mT8,
            globalStyles.borderWidth1,
            { borderColor: colors['lightTheme'].textSecondaryGRey },
          ]}
          hitSlop={globalStyles.hitSlopStyle}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold13,
              { color: colors['lightTheme'].danger },
            ]}
          >
            {Strings.REMOVE}
          </Text>
        </TouchableEvent>
      )}
    </View>
  );
};
