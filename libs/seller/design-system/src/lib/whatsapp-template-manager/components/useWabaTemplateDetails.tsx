import React, { useState } from 'react';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useTemplateCustomMutation,
} from '@zonofi/seller-rtk-store';

import { useLocation } from 'react-router-dom';

interface UseWabaTemplateDetails {
  initialJson: any;
}

export const useWabaTemplateDetails = ({
  initialJson,
}: UseWabaTemplateDetails) => {
  const [updatedJson, setUpdatedJson] = useState(initialJson);
  const [templateName, setTemplateName] = useState('');
  const [templateCustom, templateCustomResponse] = useTemplateCustomMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');
  console.log(id, 'return the id');

  const onPublish = () => {
    templateCustom({
      payload: {
        wabaId: id,
        templateContent: JSON.stringify(updatedJson),
      },
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  };

  return {
    updatedJson,
    setUpdatedJson,
    setTemplateName,
    templateName,
    onPublish,
  };
};
