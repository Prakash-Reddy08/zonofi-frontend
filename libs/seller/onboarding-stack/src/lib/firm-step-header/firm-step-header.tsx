import { getConfigValue } from '@zonofi/common';
import { Environment, Strings, colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import StepIndicator from 'react-native-step-indicator';

/* eslint-disable-next-line */
export interface FirmStepHeaderProps {
  currentStep: number;
  firmDetailsEdit: boolean;
  onBack: () => void;
  onNext: () => void;
  isHideMapLocationStep: boolean;
}

export const FirmStepHeader: React.FC<FirmStepHeaderProps> = ({
  currentStep,
  firmDetailsEdit,
  onBack,
  onNext,
  isHideMapLocationStep,
}) => {
  const customStyles = {
    stepIndicatorSize: wp(22),
    currentStepIndicatorSize: wp(22),
    separatorStrokeWidth: 2,
    stepStrokeUnFinishedColor: colors.metallicSilver.primaryShade,
    stepStrokeCurrentColor: colors.transparent.color,
    stepStrokeFinishedColor: colors.apple.color,
    stepIndicatorCurrentColor: colors.transparent.color,
    stepIndicatorUnFinishedColor: colors.transparent.color,
    stepIndicatorFinishedColor: colors.transparent.color,
    separatorFinishedColor: colors.apple.color,
    separatorUnFinishedColor: colors.metallicSilver.primaryShade,
  };

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const headingDetails = [
    {
      header: 'Firm Details',
      subHeader: firmDetailsEdit
        ? Strings.FIRM_DETAILS_EDIT_NOTE
        : 'Below details are fetched from your principal. Please verify and edit if needed.',
    },
    {
      header: 'ERP Details',
      subHeader:
        'To ensure that you have a smooth experience with ordering, invoicing, and returns, we need to configure the portal based on your ERP.\nPlease provide us with the necessary ERP details so that we can customise your experience accordingly.',
    },
    { header: 'Firm Location', subHeader: '' },
  ];

  const renderStepIndicator = (position: number, stepStatus: string) => {
    const text = ['Firm', 'ERP', 'Firm Location'];
    const currentColor =
      stepStatus === 'current'
        ? colors.eerieBlack.teritiary
        : stepStatus === 'unfinished'
          ? colors.manatee.color
          : colors.apple.color;

    return (
      <View style={styles.stepContainer}>
        <View
          style={[
            styles.stepCircle,
            {
              backgroundColor: currentColor,
            },
          ]}
        >
          {stepStatus === 'current' || stepStatus === 'unfinished' ? (
            <Text style={styles.stepNumber}>{position + 1}</Text>
          ) : (
            <Icon
              type="entypo"
              name="check"
              color={colors.white.color}
              size={16}
            />
          )}
        </View>
        <Text
          style={[
            styles.stepText,
            {
              color: currentColor,
            },
          ]}
        >
          {text[position]}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        {currentStep !== 0 && (
          <TouchableOpacity style={styles.rowCenter} onPress={onBack}>
            <Icon
              type="entypo"
              name="chevron-thin-left"
              color={colors.eerieBlack.color}
              size={18}
            />
            <Text style={styles.regularText}>Back</Text>
          </TouchableOpacity>
        )}
        <StepIndicator
          currentPosition={currentStep}
          stepCount={!isPharmconnect ? 1 : isHideMapLocationStep ? 2 : 3}
          customStyles={customStyles}
          renderStepIndicator={({ position, stepStatus }) =>
            isPharmconnect ? renderStepIndicator(position, stepStatus) : null
          }
        />
        {currentStep !== 0 && (
          <TouchableOpacity style={styles.rowCenter} onPress={onNext}>
            <Text style={styles.regularText}>Skip</Text>
            <Icon
              type="entypo"
              name="chevron-thin-right"
              color={colors.eerieBlack.color}
              size={18}
            />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.headingContainer}>
        <Text style={styles.header}>{headingDetails[currentStep].header}</Text>
        <Text
          style={[
            styles.subHeader,
            currentStep === 0 &&
              firmDetailsEdit && { color: colors.persianRed.color },
          ]}
        >
          {headingDetails[currentStep].subHeader}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: hp(2), alignItems: 'center' },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white.color,
    paddingHorizontal: wp(1),
  },
  regularText: {
    ...fontConfig.default.segoeRegular,
    fontSize: 18,
    lineHeight: 24,
    color: colors.eerieBlack.teritiary,
  },
  stepCircle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  stepNumber: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    lineHeight: 20,
    color: colors.white.color,
  },
  stepText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    lineHeight: 20,
  },
  headingContainer: {
    paddingHorizontal: wp(10),
    alignItems: 'center',
    marginTop: hp(-12),
  },
  header: {
    ...fontConfig.default.segoeBold,
    fontSize: 26,
    lineHeight: 36,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  subHeader: {
    ...fontConfig.default.segoeItalic,
    fontSize: 14,
    lineHeight: 20,
    color: colors.manatee.color,
    textAlign: 'center',
  },
});

export default FirmStepHeader;
