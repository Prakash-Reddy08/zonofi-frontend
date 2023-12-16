import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import StepIndicator from 'react-native-step-indicator';

/* eslint-disable-next-line */
export interface CreateProductStepsProps {
  currentStep: number;
}

export const CreateProductSteps: React.FC<CreateProductStepsProps> = ({
  currentStep,
}) => {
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
            <img src={SVGS.UserOutlineGreen} />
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
            <img src={SVGS.UserOutline} />
          </View>
        );
      case 1:
        return stepStatus === 'current' ? (
          <View
            style={[
              styles.stepContainer,
              {
                borderColor: colors.starCommandBlue.color,
              },
            ]}
          >
            <img src={SVGS.AtSignGreen} />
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
            <img src={SVGS.AtSign} />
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
            <img src={SVGS.FileGreen} />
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
            <img src={SVGS.File} />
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
            <img src={SVGS.FileGreen} />
          </View>
        );
    }
  };
  return (
    <View style={{ paddingVertical: hp(3), marginHorizontal: -wp(5) }}>
      <StepIndicator
        currentPosition={currentStep}
        stepCount={3}
        customStyles={customStyles}
        renderStepIndicator={({ position, stepStatus }) =>
          renderStepIndicator(position, stepStatus)
        }
      />
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  stepContainer: {
    borderWidth: 2,
    height: wp(10),
    width: wp(10),
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CreateProductSteps;
