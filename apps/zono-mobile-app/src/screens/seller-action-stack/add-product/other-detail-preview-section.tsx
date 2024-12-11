import {
  IAddProduct,
  colors,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {
  isShowLoader: boolean;
}

export const OtherDetailPreviewSection: React.FC<Props> = ({
  isShowLoader,
}) => {
  const { product, selectedDivisionId, divisionList } = useAddProductContext();
  const selectedDivision = divisionList.find(
    (div) => div?.id === selectedDivisionId
  );
  const otherDetailsItem = React.useMemo(
    () => [
      [
        {
          key: 'division',
          name: 'Head Division (Division)',
        },
      ],
      [
        {
          key: 'minOrderQty',
          name: 'Min Order Qty',
        },
        {
          key: 'maxOrderQty',
          name: 'Max Order Qty',
        },
      ],
      [
        {
          key: 'packSize',
          name: 'Pack Size',
        },
        {
          key: 'qtyMultiplier',
          name: 'Qty Multiplier',
        },
      ],
      //   [
      //     {
      //       key: 'currentStock',
      //       name: 'Current Stock',
      //     },
      //     {
      //       key: 'expiryDate',
      //       name: 'InventoryDays',
      //     },
      //   ],
    ],
    []
  );

  return (
    <View style={[globalStyles.gap16]}>
      <Text
        style={[
          globalStyles.pH16,
          globalStyles.ttHovesDemiBold10,
          {
            color: colors['lightTheme'].primaryTextBlack,
            letterSpacing: 1.2,
          },
        ]}
      >
        {Strings.OTHER_DETAILS.toUpperCase()}
      </Text>
      <View
        style={[
          globalStyles.borderRd12,
          globalStyles.gap16,
          globalStyles.pV24,
          globalStyles.pH16,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {otherDetailsItem.map((itemArray, index) => (
          <View key={index} style={[globalStyles.flexRow]}>
            {itemArray.map((item) => (
              <View style={[globalStyles.flex1, globalStyles.gap6]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    {
                      color: colors['lightTheme'].textSecondary,
                    },
                  ]}
                >
                  {item.name}
                </Text>
                <ShimmerView
                  visible={!isShowLoader}
                  height={ACTUAL_HEIGHT * 0.02}
                  width={ACTUAL_WIDTH * 0.3}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      {
                        color: colors['lightTheme'].primaryTextBlack,
                      },
                    ]}
                  >
                    {item.key === 'division'
                      ? selectedDivision?.name ||
                        selectedDivision?.division?.name ||
                        'N/A'
                      : product?.[
                          item.key as keyof Omit<IAddProduct, 'category'>
                        ] || '-'}
                  </Text>
                </ShimmerView>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};
