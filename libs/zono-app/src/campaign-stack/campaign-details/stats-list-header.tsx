import React, { forwardRef } from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../locales';

interface Stat {
  key: number;
  icon: React.ReactNode;
  label: string;
}

interface StatsListHeaderProps {
  statsHeader: Stat[];
  onScroll: (x: number) => void;
}

export const StatsListHeader = forwardRef<ScrollView, StatsListHeaderProps>(
  ({ statsHeader, onScroll }, ref) => {
    return (
      <View style={[globalStyles.mB16, globalStyles.flexRowAlCenter]}>
        {/* Left side title */}
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            {
              color: colors['lightTheme'].black,
              width: ACTUAL_WIDTH * 0.4,
            },
          ]}
        >
          {Strings.CUSTOMERS}
        </Text>

        {/* Right side stats scroll */}
        <ScrollView
          ref={ref}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => onScroll(e.nativeEvent.contentOffset.x)}
          bounces={false}
        >
          {statsHeader.map((stat) => (
            <View
              key={stat.key}
              style={[
                globalStyles.alCentJcCenter,
                { width: ACTUAL_WIDTH * 0.18 },
              ]}
            >
              {stat.icon}
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {stat.label}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }
);
