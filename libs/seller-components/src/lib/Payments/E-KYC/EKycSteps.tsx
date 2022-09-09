import React from 'react';
import { View, Text } from 'react-native';
import { isWeb } from '@zonofi/seller-helpers';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import StepIndicator from 'react-native-step-indicator';
import {
  UserActive,
  UserComplete,
  FileActive,
  FileComplete,
  FileIncomplete,
} from '../../Icons';
import { useTheme } from 'react-native-paper';

const isWebPlatform = isWeb();
const customStyles = (colors: any) => {
  return {
    stepIndicatorSize: 40,
    currentStepIndicatorSize: 40,
    separatorStrokeWidth: 2,
    currentStepStrokeWidth: 2,
    stepStrokeCurrentColor: colors.borderColor2,
    stepStrokeWidth: 2,
    stepStrokeFinishedColor: colors.borderColor3,
    stepStrokeUnFinishedColor: colors.borderColor1,
    separatorFinishedColor: colors.borderColor3,
    separatorUnFinishedColor: colors.borderColor1,
    stepIndicatorFinishedColor: colors.surface,
    stepIndicatorUnFinishedColor: colors.surface,
    stepIndicatorCurrentColor: colors.surface,
  };
};

const EKycSteps = ({ currentStep }) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const renderStepIndicator = ({ position, stepStatus }) => {
    switch (position) {
      case 0:
        return stepStatus === 'current' ? <UserActive /> : <UserComplete />;
      default:
        return stepStatus === 'unfinished' ? (
          <FileIncomplete />
        ) : stepStatus === 'current' ? (
          <FileActive />
        ) : (
          <FileComplete />
        );
    }
  };
  return (
    <View style={styles.stepIndicatorContainer}>
      <StepIndicator
        customStyles={customStyles(colors)}
        currentPosition={currentStep}
        stepCount={4}
        renderStepIndicator={renderStepIndicator}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  stepIndicatorContainer: {
    marginTop: '50rem',
    width: isWebPlatform ? '26%' : '95%',
  },
});
export default EKycSteps;
