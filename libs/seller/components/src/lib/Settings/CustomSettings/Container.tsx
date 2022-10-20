import React, { useState } from 'react';
import { View } from 'react-native';
import { COMMUNICATION, PAYMENTS } from '../constants';
import CustomSetting from './CustomSetting';
import { PaymentSettings } from './PaymentSettings';
import {
  useAppSelector,
  getUserPreferencesState,
  workspacesOperations,
  userOperations,
  userPreferenceOperations,
} from '@zonofi/seller-store';
import { connect } from 'react-redux';

const Container = (props) => {
  const {
    workspace,
    workspaceData,
    workspaceId,
    getWorkspace,
    throwError,
    getPaymentPreferences,
    updatePaymentPreferences,
    getBankAccountDetails,
  } = props;
  const [isSandBox, setIsSandBox] = useState(
    workspaceData?.businessDetails?.isAutoInvoiceComm ?? true
  );
  const [isSaveActive, setIsSaveActive] = useState(false);

  const userPreferenceData = useAppSelector(getUserPreferencesState);
  const activeTab = userPreferenceData?.selectedPreferences?.activeTab;

  const saveFirmDetails = async () => {
    setIsSaveActive(false);
    const response = await props.updateWorkspaceDetails({
      workspaceId,
      isAutoInvoiceComm: isSandBox,
    });

    if (response?.status === 200) {
      getWorkspace();
    } else {
      throwError();
    }
  };
  return (
    <View>
      {activeTab === COMMUNICATION ? (
        <CustomSetting
          workspaceData={workspaceData}
          isSandBox={isSandBox}
          setIsSandBox={setIsSandBox}
          isSaveActive={isSaveActive}
          setIsSaveActive={setIsSaveActive}
          onSaveClick={saveFirmDetails}
        />
      ) : (
        <PaymentSettings
          workspaceId={workspaceId}
          get={getPaymentPreferences}
          update={updatePaymentPreferences}
          getBankDetails={getBankAccountDetails}
        />
      )}
    </View>
  );
};

const mapDispatchToProps = {
  getPaymentPreferences: userPreferenceOperations.getPaymentPreferences,
  updatePaymentPreferences: userPreferenceOperations.updatePaymentPreferences,
  getBankAccountDetails: userPreferenceOperations.getBankDetails,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
};

export default connect(mapStateToProps, mapDispatchToProps)(Container);
