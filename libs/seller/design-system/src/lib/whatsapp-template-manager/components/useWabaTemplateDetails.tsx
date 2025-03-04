import React, { useEffect, useState } from 'react';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useTemplateCustomMutation,
} from '@zonofi/seller-rtk-store';

import { useLocation } from 'react-router-dom';

interface UseWabaTemplateDetails {
  initialJson: any;
  setWhatsappTemplateDrawer: ({
    open,
    screen,
  }: {
    open: boolean;
    screen: string;
  }) => void;
}

export const useWabaTemplateDetails = ({
  initialJson,
  setWhatsappTemplateDrawer,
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
        templateContent: JSON.stringify(updatedJson),
      },
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
    setWhatsappTemplateDrawer({
      open: false,
      screen: '',
    });
  };

  useEffect(() => {
    setUpdatedJson(initialJson);
  }, [initialJson]);

  useEffect(() => {
    setTemplateName(updatedJson.name);
  }, [updatedJson]);

  return {
    updatedJson,
    setUpdatedJson,
    setTemplateName,
    templateName,
    onPublish,
  };
};
