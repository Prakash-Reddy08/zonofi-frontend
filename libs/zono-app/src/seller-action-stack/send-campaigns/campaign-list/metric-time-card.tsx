import { TouchableOpacity, View } from 'react-native';
import { Divider, Text, TouchableEvent } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { TrackEventType } from '@zonofi/seller-rtk-store';

interface MetricTimeCardInterface {
  metricsData: {
    onPress: (() => void) | undefined;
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
          <TouchableEvent
            activeOpacity={0.7}
            key={index}
            style={[globalStyles.flexRowAlCenterJcSpaceBetn]}
            hitSlop={globalStyles.hitSlopStyle}
            onPress={metric.onPress}
            disabled={metric?.value === '00'}
            eventType={`view_${metric?.title}_customer_metric` as TrackEventType}
          >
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
          </TouchableEvent>
        ))}
      </View>
    </View>
  );
};
