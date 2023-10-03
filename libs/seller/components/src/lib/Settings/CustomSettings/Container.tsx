import {
  getUserPreferencesState,
  getWorkspace,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useUpdateWorkspaceDetailsMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { AlertMessage } from '../../AlertMessage';
import CustomSetting from './CustomSetting';
import { isWeb } from '@zonofi/shared';
import { NotificationSettings } from './NotificationSettings';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
const isWebPlatform = isWeb();

const Container = (props) => {
  const { setIsLoading } = props;
  const workspaceData = useAppSelector(getWorkspace);
  const [updateWorkspaceDetails, response] =
    useUpdateWorkspaceDetailsMutation();
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const [isSandBox, setIsSandBox] = useState(
    workspaceData?.businessDetails?.isAutoInvoiceComm ?? true
  );
  const [isSaveActive, setIsSaveActive] = useState(false);
  const userType = useGetLoggedInUserType();
  const width =  userType === 'distributor' ? '98.6%' : '83.5%';

  const userPreferenceData = useAppSelector(getUserPreferencesState);
  const activeTab = userPreferenceData?.selectedPreferences?.activeTab;


  const saveFirmDetails = async () => {
    setIsSaveActive(false);
    await updateWorkspaceDetails({
      workspaceId: workspaceData.id,
      isAutoInvoiceComm: isSandBox,
    });
  };
  const throwError = () => {
    setIsLoading(false);
    AlertMessage('SOMETHING WENT WRONG', 'Please try again!');
  };

  useEffect(() => {
    if (response?.isSuccess) {
      fetchWorkspace();
    } else {
      // throwError();
    }
  }, [response]);

  return (
    <View style={{width}}>
      {isWebPlatform ? (
        <NotificationSettings />
      ) : (
        <CustomSetting
          workspaceData={workspaceData}
          isSandBox={isSandBox}
          setIsSandBox={setIsSandBox}
          isSaveActive={isSaveActive}
          setIsSaveActive={setIsSaveActive}
          onSaveClick={saveFirmDetails}
        />
      )}
    </View>
  );
};

export default Container;
