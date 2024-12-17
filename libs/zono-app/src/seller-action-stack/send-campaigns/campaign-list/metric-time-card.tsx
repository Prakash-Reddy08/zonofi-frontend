import { View } from 'react-native';
import { Divider, Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';

interface MetricTimeCardInterface {
  metricsData: {
    id: number;
    title: string;
    value: string | number;
    icon?: JSX.Element;
  }[];
}

export const MetricTimeCard: React.FC<MetricTimeCardInterface> = ({
  metricsData,
}) => {
  return (
    <View>
      <Divider
        style={[
          globalStyles.mV12,
          {
            backgroundColor: colors['lightTheme'].cloudedPearl,
            height: 1.5,
          },
        ]}
      />
      <View style={{ gap: 12 }}>
        {metricsData?.map((metric, index) => (
          <View key={index} style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              {metric?.icon}
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mL8,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {metric?.title}
              </Text>
            </View>

            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {metric?.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
