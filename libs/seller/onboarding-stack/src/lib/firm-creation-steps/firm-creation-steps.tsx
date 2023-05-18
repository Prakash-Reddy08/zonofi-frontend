import { colors } from '@zonofi/shared';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import FirmStepHeader from '../firm-step-header/firm-step-header';
import FirmCreationForm from '../firm-creation-form/firm-creation-form';
import ErpDetailsForm from '../erp-details-form/erp-details-form';
import FirmLocationMap from '../firm-location-map/firm-location-map';

/* eslint-disable-next-line */
export interface FirmCreationStepsProps {}

export const FirmCreationSteps: React.FC<FirmCreationStepsProps> = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [editable, setEditable] = useState(false);

  const onBack = () => setCurrentStep(currentStep - 1);
  const onNext = () => setCurrentStep(currentStep + 1);

  const renderComponent = () => {
    switch (currentStep) {
      case 0:
        return (
          <FirmCreationForm
            navigate={onNext}
            editable={editable}
            setEditable={setEditable}
          />
        );
      case 1:
        return <ErpDetailsForm navigate={onNext} />;
      case 2:
        return <FirmLocationMap />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={{ marginTop: hp(-10) }}>
        <FirmStepHeader
          firmDetailsEdit={editable}
          currentStep={currentStep}
          onBack={onBack}
          onNext={onNext}
        />
      </View>
      <ScrollView style={styles.scrollContainer}>
        {renderComponent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white.color,
    width: wp(90),
    height: hp(90),
    alignSelf: 'center',
    borderRadius: 22,
  },
  scrollContainer: {
    marginBottom: hp(3),
    marginHorizontal: wp(3),
    paddingHorizontal: wp(3),
    marginTop: hp(-5),
  },
});

export default FirmCreationSteps;
