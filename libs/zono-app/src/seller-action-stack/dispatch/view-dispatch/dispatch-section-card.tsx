import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import Icon from 'react-native-easy-icon';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface DispatchDetailItem {
  icon?: React.ReactElement<Icon>;
  title: string;
  value: string | number;
}

interface DispatchSectionCardProps {
  sectionTitle: string;
  sectionData: DispatchDetailItem[] | string;
  isLoading?: boolean;
}

export const DispatchSectionCard: React.FC<DispatchSectionCardProps> = ({
  sectionTitle,
  sectionData,
  isLoading = false,
}) => {
  const isList = Array.isArray(sectionData);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd8,
        globalStyles.borderWidth1,
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].snowColor,
        },
      ]}
    >
      <ShimmerView
        visible={!isLoading}
        height={ACTUAL_HEIGHT * 0.022}
        width={ACTUAL_WIDTH * 0.6}
        style={[globalStyles.borderRd6, globalStyles.mB12]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {sectionTitle}
        </Text>
      </ShimmerView>

      {isList ? (
        <View style={globalStyles.gap12}>
          {(sectionData as DispatchDetailItem[]).map((detail, idx) =>
            isLoading ? (
              <ShimmerView
                visible={false}
                height={ACTUAL_HEIGHT * 0.022}
                width={ACTUAL_WIDTH * 0.4}
                style={[globalStyles.borderRd6]}
              />
            ) : (
              <View key={idx} style={globalStyles.flexRow}>
                {detail?.icon}
                <View
                  style={[
                    globalStyles.flexRow,
                    globalStyles.mL8,
                    { marginTop: 1 },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].romanSilver },
                    ]}
                  >{`${detail.title} : `}</Text>

                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      {
                        color: colors['lightTheme'].black,
                        maxWidth: ACTUAL_WIDTH * 0.65,
                      },
                    ]}
                  >
                    {typeof detail.value === 'number'
                      ? detail.value.toString()
                      : detail.value}
                  </Text>
                </View>
              </View>
            ),
          )}
        </View>
      ) : (
        <ShimmerView
          visible={!isLoading}
          height={ACTUAL_HEIGHT * 0.022}
          width={ACTUAL_WIDTH * 0.4}
          style={[globalStyles.borderRd6]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].romanSilver,
                maxWidth: ACTUAL_WIDTH * 0.7,
              },
            ]}
          >
            {sectionData}
          </Text>
        </ShimmerView>
      )}
    </View>
  );
};
