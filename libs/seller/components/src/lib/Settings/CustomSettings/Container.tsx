import React, { useState } from 'react';
import { View } from 'react-native';
import CustomSetting from './CustomSetting';
import { PaymentSetting } from './PaymentSetting';

const Container = (props) => {
  const { workspaceData, workspaceId, getWorkspace, throwError } = props;
  const [isSandBox, setIsSandBox] = useState(
    workspaceData?.businessDetails?.isAutoInvoiceComm ?? true
  );
  const [isSaveActive, setIsSaveActive] = useState(false);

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
      {/* <CustomSetting
        workspaceData={workspaceData}
        isSandBox={isSandBox}
        setIsSandBox={setIsSandBox}
        isSaveActive={isSaveActive}
        setIsSaveActive={setIsSaveActive}
        onSaveClick={saveFirmDetails}
      /> */}
      <PaymentSetting />
    </View>
  );
};

export default Container;
