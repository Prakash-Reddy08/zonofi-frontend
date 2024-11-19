import {
  ISelectedCfaWithDivisions
} from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Divider } from 'react-native-paper';

interface Props {}

export const CfaPreviewSection: React.FC<Props> = () => {
  const { selectedCfaWithMOQ } = useAddProductContext();
  const cfaWithGroupedDivisions = React.useMemo(
    () =>
      selectedCfaWithMOQ.map((item) => ({
        id: item.cfaId,
        supplierName: item.name,
        fulfillmentLocationCode: item.cfaCode,
        division: [
          {
            id: item.divisionId,
            name: item.divisionName,
            code: item.divisionCode,
          },
        ],
      })),
    [selectedCfaWithMOQ]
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
        {Strings.CFAS}
      </Text>
      <View
        style={[
          globalStyles.borderRd12,
          globalStyles.gap16,
          globalStyles.pV24,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {cfaWithGroupedDivisions.map((item, index) => (
          <React.Fragment key={index}>
            <CfaWithDivisionCard key={index} item={item} />
            {index !== 0 && (
              <Divider key={index} style={globalStyles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

const CfaWithDivisionCard: React.FC<{
  item: ISelectedCfaWithDivisions;
}> = ({ item }) => {
  return (
    <View
      style={[
        globalStyles.gap10,
        {
          borderBottomColor: colors['lightTheme'].chineseWhite,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.pH16,
          globalStyles.ttHovesMedium16,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {item?.supplierName}
      </Text>
      {!!item?.division?.length && (
        <View
          style={[
            globalStyles.pH16,
            globalStyles.flexWrap,
            globalStyles.flexRow,
            globalStyles.gap4,
          ]}
        >
          {item?.division
            ?.filter((item) => item.code)
            .map((division, index) => (
              <Text
                key={index}
                style={[
                  globalStyles.borderRd6,
                  globalStyles.pH8,
                  globalStyles.pV6,
                  globalStyles.ttHovesDemiBold10,
                  {
                    backgroundColor: colors['lightTheme'].cloudedPearl,
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {division?.name}
              </Text>
            ))}
        </View>
      )}
    </View>
  );
};
