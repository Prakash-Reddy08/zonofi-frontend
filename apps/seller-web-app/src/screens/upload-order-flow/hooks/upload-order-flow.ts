import React, { useEffect, useState } from 'react';
import {
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { MasterEnum } from '../../ERPDataSyncPreview/model';

export const useUploadOrderFlow = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();

  const [steps, setSteps] = useState(['Upload File']);
  const [activeStep, setActiveStep] = useState('Upload File');
  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();
  const onFileUpload = (uploadedFile: File) => {
    const formData = new FormData();
    formData.append('files', uploadedFile, `order-${uploadedFile?.name}`);

    uploadFile({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: 'CUSTOM',
        companyCode: workspaceCode,
      },
      body: formData,
    });
  };
  const onClickBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (uploadFileResponse?.isSuccess) {
      if (
        uploadFileResponse?.data?.mastersWithNoColumnMapping.includes(
          MasterEnum.CART_INBOUND
        )
      ) {
        setSteps((prev) => [...prev, 'Column Mapping']);
        setActiveStep('Column Mapping');
      }
    }
  }, [uploadFileResponse]);
  return {
    steps,
    setSteps,
    activeStep,
    setActiveStep,
    onFileUpload,
    onClickBack,
    uploadFileResponse,
  };
};
