import React, { useEffect, useState } from 'react';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useTemplateCustomMutation,
} from '@zonofi/seller-rtk-store';

import { useLocation } from 'react-router-dom';
import { WhatsappTemplateDrawerStateSuper } from './useWabaTemplate';

interface UseWabaTemplateDetails {
  initialJson: any;
  setWhatsappTemplateDrawer: ({
    open,
    screen,
  }: WhatsappTemplateDrawerStateSuper) => void;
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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [selectedTemplateTab, setSelectedTemplateTab] = useState<number>(0);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');

  // Clean up the updatedJson to include only required fields
  const cleanUpdatedJson = (json: any) => {
    if (!json) {
      return json;
    }

    // If json is a stringified JSON, parse it first
    let parsedJson = json;
    if (typeof json === 'string') {
      try {
        parsedJson = JSON.parse(json);
      } catch (error) {
        console.error('Failed to parse JSON string:', error);
        return json; // Return the original string if parsing fails
      }
    }

    // If parsedJson is not an object, return it as is
    if (typeof parsedJson !== 'object') {
      return parsedJson;
    }

    // Extract only the required fields
    const { name, language, category, components } = parsedJson;

    // Clean up components (if present)
    const cleanedComponents = components
      ? components.map((component: any) => {
          // Remove unnecessary fields from each component
          const { type, text, buttons, format, url, example } = component;
          const cleanedComponent: any = { type };

          if (text) cleanedComponent.text = text;
          if (example) cleanedComponent.example = example;
          if (buttons) cleanedComponent.buttons = buttons;
          if (format) cleanedComponent.format = format;
          if (url) cleanedComponent.url = url;

          return cleanedComponent;
        })
      : [];

    // Return the cleaned JSON object
    return {
      name,
      language,
      category,
      components: cleanedComponents,
    };
  };

  const onPublish = async (createNew: boolean = false) => {
    let templateContent;

    // Clean up the updatedJson before processing
    const cleanedJson = cleanUpdatedJson(updatedJson);

    if (typeof updatedJson?.templateContent === 'object') {
      // Case 1: updatedJson.templateContent is an object
      templateContent = JSON.stringify({
        ...cleanedJson,
        id: !createNew ? templateDetails?.id : '',
      });
    } else if (!updatedJson?.templateContent) {
      // Case 2: updatedJson.templateContent is missing
      templateContent = JSON.stringify({
        ...cleanedJson,
        id: !createNew ? templateDetails?.id : '',
      });
    } else {
      // Case 3: updatedJson.templateContent is a stringified JSON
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
    }

    // Make the API call
    await templateCustom({
      payload: {
        wabaId: id,
        templateContent,
      },
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });

    setWhatsappTemplateDrawer({
      open: false,
      screen: '',
    });
  };

  const tabs = [
    {
      tabName: 'FORM',
    },
    {
      tabName: 'JSON',
    },
  ];

  useEffect(() => {
    setUpdatedJson(initialJson);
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
    selectedTemplateTab,
    setSelectedTemplateTab,
    tabs,
  };
};
