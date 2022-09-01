import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Header from './Header';
import EKycSteps from './EKycSteps';
import BankDetails from './BankDetails';
import BusinessDetails from './BusinessDetails';
import AadharCardDetails from './AadharCardDetails';
import ConfirmEKycDetail from './ConfirmEKycDetail';
import EKycSummary from './EKycSummary';
import { connect } from 'react-redux';
import { ekycOperations } from '../../../State/Ducks/Ekyc';
import { userOperations } from '../../../State/Ducks/User';
import { workspacesOperations } from '../../../State/Ducks/Workspaces';
import { KYCStatusEnum } from '../types/enums';

const Ekyc = (props) => {
  const { ekycData, user, workspaceData } = props;
  const [currentStep, setCurrentStep] = useState(-1);
  const [detailsCompleted, setDetailsCompleted] = useState(false);

  useEffect(() => {
    if([
      KYCStatusEnum.SUBMIT, 
      KYCStatusEnum.REJECTED, 
      KYCStatusEnum.APPROVED].includes(ekycData?.kycStatus)){
        setDetailsCompleted(true);
      }
    else{
      setDetailsCompleted(false);
      setCurrentStep(ekycData?.kycSteps?.length || 0);
    }
  }, [ekycData]);

  const stepScreen = () => {
    switch (currentStep) {
      case 0:
        return <BusinessDetails setCurrentStep={setCurrentStep} />;
      case 1:
        return <AadharCardDetails setCurrentStep={setCurrentStep} />;
      case 2:
        return <BankDetails setCurrentStep={setCurrentStep} />;
      case 3:
        return (
          <ConfirmEKycDetail
            setCurrentStep={setCurrentStep}
            setDetailsCompleted={setDetailsCompleted}
          />
        );
    }
  };
  return (
    <>
      <View style={styles.header}>
        <Header
          gstin={workspaceData?.businessDetails?.gstin}
          name={workspaceData?.businessDetails?.legalName}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          showBack={!detailsCompleted}
        />
      </View>
      {!detailsCompleted ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          contentContainerStyle={styles.kycStepsView}>
          {(currentStep >=0 || !ekycData?.kycStatus) && <EKycSteps currentStep={currentStep} />}
          {(currentStep >=0 || !ekycData?.kycStatus) && stepScreen()}
        </ScrollView>
      ) : (
        <EKycSummary
          setDetailsCompleted={setDetailsCompleted}
          setCurrentStep={setCurrentStep}
        />
      )}
    </>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '70rem',
  },
  kycStepsView: {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
  },
});

const mapStateToProps = () => {
  const ekycData = ekycOperations.getEkycData();
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  return {
    ekycData,
    user,
    workspaceData,
  };
};

export default connect(mapStateToProps, null)(Ekyc);
