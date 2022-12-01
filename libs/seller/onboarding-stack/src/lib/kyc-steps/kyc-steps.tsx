import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '@zonofi/shared';
import StepIndicator from 'react-native-step-indicator';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Z_SVGS } from '@zonofi/seller-design-system';

/* eslint-disable-next-line */
export interface KycStepsProps {
  currentStep: number;
}

export const KycSteps: React.FC<KycStepsProps> = ({ currentStep }) => {
  const customStyles = {
    stepIndicatorSize: 60,
    currentStepIndicatorSize: 60,
    separatorStrokeWidth: 2,
    stepStrokeUnFinishedColor: colors.onyx.color,
    stepStrokeCurrentColor: colors.transparent.color,
    stepStrokeFinishedColor: colors.pearlAqua.color,
    stepIndicatorCurrentColor: colors.transparent.color,
    stepIndicatorUnFinishedColor: colors.transparent.color,
    stepIndicatorFinishedColor: colors.transparent.color,
    separatorFinishedColor: colors.pearlAqua.color,
    separatorUnFinishedColor: colors.onyx.color,
  };
  const renderStepIndicator = (position: number, stepStatus: string) => {
    switch (position) {
      case 0:
        return stepStatus === 'current' ? (
          <View
            style={[
              styles.stepContainer,
              {
                borderColor: colors.starCommandBlue.color,
              },
            ]}
          >
            <Z_SVGS.UserBlue />
          </View>
        ) : (
          <View
            style={[
              styles.stepContainer,
              {
                borderColor: colors.pearlAqua.color,
              },
            ]}
          >
            <Z_SVGS.UserGreen />
          </View>
        );
      default:
        return stepStatus === 'unfinished' ? (
          <View
            style={[
              styles.stepContainer,
              {
                borderColor: colors.onyx.color,
              },
            ]}
          >
            <Z_SVGS.Card />
          </View>
        ) : stepStatus === 'current' ? (
          <View
            style={[
              styles.stepContainer,
              {
                borderColor: colors.starCommandBlue.color,
              },
            ]}
          >
            <Z_SVGS.CardBlue />
          </View>
        ) : (
          <View
            style={[
              styles.stepContainer,
              {
                borderColor: colors.pearlAqua.color,
              },
            ]}
          >
            <Z_SVGS.CardGreen />
          </View>
        );
    }
  };
  return (
    <View style={{ paddingVertical: hp(3), marginHorizontal: -wp(5) }}>
      <StepIndicator
        currentPosition={currentStep}
        stepCount={4}
        customStyles={customStyles}
        renderStepIndicator={({ position, stepStatus }) =>
          renderStepIndicator(position, stepStatus)
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  stepContainer: {
    borderWidth: 2,
    height: wp(10),
    width: wp(10),
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default KycSteps;
