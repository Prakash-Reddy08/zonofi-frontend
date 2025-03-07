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
  templateCustom: any;
  templateCustomResponse: any;
}

export const useWabaTemplateDetails = ({
  initialJson,
  setWhatsappTemplateDrawer,
  templateDetails,
  setTemplateDetails,
  handleGetTemplateList,
  templateCustom,
  templateCustomResponse,
}: UseWabaTemplateDetails) => {
  const [updatedJson, setUpdatedJson] = useState(initialJson);
  const [templateName, setTemplateName] = useState('');
  // const [templateCustom, templateCustomResponse] = useTemplateCustomMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');

  const onPublish = async (createNew: boolean = false) => {
    let templateContent;
    console.log(
      'updated Json : ',
      updatedJson,
      ' tyof UpdatedJson : ',
      typeof updatedJson
    );
    if (typeof updatedJson?.templateContent === 'object') {
      templateContent = JSON.stringify({
        ...updatedJson,
        id: !createNew ? templateDetails?.id : '',
      });
      await templateCustom({
        payload: {
          wabaId: id,
          templateContent,
        },
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    } else if (!updatedJson?.templateContent) {
      templateContent = JSON.stringify({
        ...updatedJson,
        id: !createNew ? templateDetails?.id : '',
      });
      await templateCustom({
        payload: {
          wabaId: id,
          templateContent,
        },
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    } else {
      const parsedTemplateContent = JSON.parse(
        updatedJson?.templateContent
          ? updatedJson?.templateContent
          : updatedJson
          ? updatedJson
          : '{}'
      );
      templateContent = JSON.stringify({
        ...parsedTemplateContent,
        id: !createNew ? templateDetails?.id : '',
      });
      await templateCustom({
        payload: {
          wabaId: id,
          templateContent: templateContent,
        },
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
    setWhatsappTemplateDrawer({
      open: false,
      screen: '',
    });
  };

  useEffect(() => {
    setUpdatedJson(initialJson);
    console.log('Updated Jso : ', updatedJson);
  }, [initialJson]);

  useEffect(() => {
    setTemplateName(updatedJson?.name);
  }, [updatedJson]);

  useEffect(() => {
    if (templateCustomResponse && templateCustomResponse.isSuccess) {
      (async () => {
        await handleGetTemplateList();
      })();
    }
  }, [templateCustomResponse]);

  return {
    updatedJson,
    setUpdatedJson,
    setTemplateName,
    templateName,
    onPublish,
  };
};
