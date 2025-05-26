import { LineDiscount } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '../../common';
import { getCalculatedAmount } from '@zonofi/common';
import { Strings } from '../../constants';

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
        <Text>{`${!isPercentDiscount ? Strings.RUPEE_SIGN : ''} ${
          Number(discount?.discount) / (!isPercentDiscount ? 100 : 1)
        }${isPercentDiscount ? '%' : ''} ${Strings.OFFER_APPLIED}`}</Text>
        {isPercentDiscount && (
          <Text>
            <Text style={{ color: colors['lightTheme'].textSecondary }}>
              {Strings.WORTH}
            </Text>
            <Text>
              {getCalculatedAmount(
                String(((price * qnty) / 100) * Number(discount?.discount))
              )}
            </Text>
          </Text>
        )}
      </Text>
      {isEdit && (
        <TouchableOpacity
          onPress={() => {
            onRemoveDiscount?.();
          }}
          style={[
            globalStyles.borderRd2,
            globalStyles.mH2,
            globalStyles.pH4,
            globalStyles.pV2,
            globalStyles.mT6,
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
        </TouchableOpacity>
      )}
    </View>
  );
};
