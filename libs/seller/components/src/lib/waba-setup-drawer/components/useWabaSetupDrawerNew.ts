import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useUpdateWorkspaceDetailsMutation,
} from '@zonofi/seller-rtk-store';

import React, { useState, useEffect } from 'react';

export const useWabaSetupDrawerNew = () => {
  const [email, setEmail] = useState<string>('');
  const [modal, setModal] = useState<boolean>(false);
  const [updateWorkspaceEmail, updateWorkSpaceEmailResponse] =
    useUpdateWorkspaceDetailsMutation();
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();

  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (updateWorkSpaceEmailResponse?.isSuccess) {
      fetchWorkspace();
      setModal(false);
    }
  }, [updateWorkSpaceEmailResponse]);

  const handleEmailUpdate = async () => {
    if (email) {
      await updateWorkspaceEmail({
        workspaceId: workspaceId,

        companyEmail: email,
      });
    }
  };

  return {
    email,
    setEmail,
    setModal,
    modal,
    handleEmailUpdate,
  };
};
