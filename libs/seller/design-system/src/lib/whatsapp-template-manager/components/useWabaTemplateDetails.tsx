import React, { useEffect, useState } from 'react';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useTemplateCustomMutation,
} from '@zonofi/seller-rtk-store';

import { useLocation } from 'react-router-dom';
import { WhatsappTemplateDrawerState } from './useWhatsappTemplate';

interface UseWabaTemplateDetails {
  initialJson: any;
  setWhatsappTemplateDrawer: ({
    open,
    screen,
  }: WhatsappTemplateDrawerState) => void;
  templateDetails: any;
  setTemplateDetails: (templateDetails: any) => void;
  handleGetTemplateList: () => void;
}

export const useWabaTemplateDetails = ({
  initialJson,
  setWhatsappTemplateDrawer,
  templateDetails,
  setTemplateDetails,
  handleGetTemplateList,
}: UseWabaTemplateDetails) => {
  const [updatedJson, setUpdatedJson] = useState(initialJson);
  const [templateName, setTemplateName] = useState('');
  const [templateCustom, templateCustomResponse] = useTemplateCustomMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');

  const onPublish = () => {
    templateCustom({
      payload: {
        wabaId: id,
        templateContent: JSON.stringify({
          ...updatedJson,
          id: templateDetails?.id || '',
        }),
      },
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
    setWhatsappTemplateDrawer({
      open: false,
      screen: '',
    });
    handleGetTemplateList();
  };

  useEffect(() => {
    setUpdatedJson(initialJson);
    console.log('Updated Jso : ', updatedJson);
  }, [initialJson]);

  useEffect(() => {
    setTemplateName(updatedJson?.name);
  }, [updatedJson]);

  return {
    updatedJson,
    setUpdatedJson,
    setTemplateName,
    templateName,
    onPublish,
  };
};
