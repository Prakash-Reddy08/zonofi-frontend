import React from 'react';
import { Divider, TopHeader, Text } from '../common';
import { ScrollView, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface HeaderWithStepsProps {
  currentStep: number;
}

const steps = [
  { id: 1, label: 'Seller Account' },
  { id: 2, label: 'Add Customers' },
  { id: 3, label: 'Campaign' },
  { id: 4, label: 'Add Products' },
  { id: 5, label: 'Review' },
];

export const HeaderWithSteps: React.FC<HeaderWithStepsProps> = ({
  currentStep = 1,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        contentContainerStyle={[
          globalStyles.pT8,
          globalStyles.pH16,
        ]}
      >
        {steps.map((item) => {
          const isCurrent = item.id === currentStep;
          const isPassed = item.id < currentStep;
          const isUpcoming = item.id > currentStep;

          return (
            <View key={item.id}>
              <View>
                <View
                  style={[
                    globalStyles.alCentJcCenter,
                    globalStyles.borderWidth1,
                    globalStyles.borderRd100,
                    globalStyles.WH20,
                    isCurrent && {
                      backgroundColor: colors['lightTheme'].black,
                      borderColor: colors['lightTheme'].black,
                    },
                    isUpcoming && {
                      backgroundColor: colors['lightTheme'].white,
                      borderStyle: 'dashed',
                      borderColor: colors['lightTheme'].ashGray,
                    },
                    isPassed && {
                      backgroundColor: colors['lightTheme'].limeGreen,
                      borderColor: colors['lightTheme'].limeGreen,
                    },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium10,
                      { color: colors['lightTheme'].black },
                      isCurrent && { color: colors['lightTheme'].white },
                      isPassed && { color: colors['lightTheme'].white },
                    ]}
                  >
                    {item.id}
                  </Text>
                </View>
                {item.id < steps.length && (
                  <View
                    style={[
                      globalStyles.borderRd8,
                      globalStyles.mL24,
                      globalStyles.mTMinus10,
                      globalStyles.mR4,
                      {
                        width: 72,
                        height: 2,
                        backgroundColor: colors['lightTheme'].ashGray,
                      },
                      isPassed && {
                        backgroundColor: colors['lightTheme'].limeGreen,
                      },
                    ]}
                  />
                )}
              </View>
              <Text
                style={[
                  globalStyles.ttHovesMedium10,
                  globalStyles.mT10,
                  { color: colors['lightTheme'].smokeGray },
                  isPassed && { color: colors['lightTheme'].limeGreen },
                  isCurrent && { color: colors['lightTheme'].black },
                ]}
              >
                {item.label}
              </Text>
            </View>
          );
        })}
      </ScrollView>
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
    </View>
  );
};
