import { View } from 'react-native';
import { Divider, Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';

interface MetricRowCardInterface {
  metricsData: { id: number; title: string; value: string | number }[];
}

export const MetricRowCard: React.FC<MetricRowCardInterface> = ({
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
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        {metricsData?.map((metric, index) => {
          return (
            <>
              <View key={index} style={[globalStyles.flexRow]}>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >{`${metric.title}: `}</Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >
                  {metric.value}
                </Text>
              </View>
              {index < metricsData.length - 1 && (
                <Text style={{ color: colors['lightTheme'].dimGray }}>
                  {Strings.DOT_SEPERATOR_M}
                </Text>
              )}
            </>
          );
        })}
      </View>
    </View>
  );
};
