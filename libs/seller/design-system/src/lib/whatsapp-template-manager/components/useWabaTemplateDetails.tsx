import React, { useEffect, useState } from 'react';
import {
  ComponentTypeEnum,
  getWorkspaceId,
  HeaderComponent,
  PrincipalWorkspaceDetails,
  useAppSelector,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';

import { FileUploadOutput, UploadToS3 } from '@zonofi/common';
import { getMediaType } from '@zonofi/shared';

interface UseWabaTemplateDetails {
  initialJson: any;
  templateDetails: any;
  templateCustom: any;
  templateCustomResponse: any;
  uploadedFile: FileUploadOutput | any | undefined;
  navigateBack: () => void;
  templateId: string;
  selectedPrincipal: PrincipalWorkspaceDetails;
  wabaId: string;
}

export const useWabaTemplateDetails = ({
  initialJson,
  templateDetails,
  templateCustom,
  templateCustomResponse,
  uploadedFile,
  navigateBack,
  templateId,
  wabaId,
  selectedPrincipal,
}: UseWabaTemplateDetails) => {
  const [updatedJson, setUpdatedJson] = useState(initialJson);
  const [selectedTemplateTab, setSelectedTemplateTab] = useState<number>(0);
  const id = templateId;
  const workspaceId = useAppSelector(getWorkspaceId);

  //   Media Uplaod for header
  const [getPresignedUrl, getPresignedUrlRespnse] =
    useUploadWorkspaceDocumentsMutation();

  // Clean up the updatedJson to include only required fields
  const cleanUpdatedJson = async (json: any) => {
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
      ? await Promise.all(
          components.map(async (component: any) => {
            // Remove unnecessary fields from each component
            const { type, text, buttons, format, example } = component;
            const cleanedComponent: any = { type };

            if (text) cleanedComponent.text = text;
            if (
              type !== ComponentTypeEnum.HEADER &&
              example &&
              (example?.length > 0 || example?.[0]?.length > 0)
            )
              cleanedComponent.example = example;
            if (buttons) cleanedComponent.buttons = buttons;
            if (format) cleanedComponent.format = format;

            if (
              type === ComponentTypeEnum.HEADER &&
              format !== ('TEXT' as HeaderComponent['format'])
            ) {
              let errorOccured = false;
              let presignedUrl: string = '';
              const response = await getPresignedUrl({
                workspaceId: workspaceId,
                documentType: 'templates',
                entityId:
                  templateId?.length > 0
                    ? templateId
                    : `${Date.now().toString()}`,
                mimeType: uploadedFile?.file?.type,
                subType: `template_${getMediaType(uploadedFile?.uri)}s`,
              })
                .unwrap()
                .catch(() => {
                  errorOccured = true;
                });

              if (response && response?.presignedUrl) {
                console.log('Got Presigned URL : ', response.presignedUrl);
                presignedUrl = response.presignedUrl;

                try {
                  console.log('Uploading ');
                  await UploadToS3(presignedUrl, {
                    uri: uploadedFile?.uri.toString() as string,
                    type: uploadedFile?.file?.type,
                  });
                  console.log('Uploaded To S3');
                } catch (e) {
                  console.error(e);
                }
              }

              const urlObject = new URL(presignedUrl);

              console.log('URL Object : ', urlObject);
              console.log(
                'URL Complete before publish :',
                `${urlObject.origin + urlObject?.pathname}`
              );

              cleanedComponent.example = {
                header_handle: [`${urlObject.origin + urlObject?.pathname}`],
              };
            }
            if (
              type === ComponentTypeEnum.HEADER &&
              format === ('TEXT' as HeaderComponent['format'])
            ) {
              cleanedComponent.example = { header_text: [text] };
            }

            return cleanedComponent;
          })
        )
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
    const cleanedJson = await cleanUpdatedJson(updatedJson);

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
        wabaId: wabaId,
        templateContent,
      },
      sellerWorkspaceId: selectedPrincipal?.sellerId,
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

  // useEffect(() => {
  //   setTemplateName(updatedJson?.name);
  // }, [updatedJson]);

  useEffect(() => {
    if (templateCustomResponse && templateCustomResponse.isSuccess) {
      // (async () => {
      //   await handleGetTemplateList();
      // })();
      navigateBack();
    }
  }, [templateCustomResponse]);

  return {
    updatedJson,
    setUpdatedJson,
    onPublish,
    selectedTemplateTab,
    setSelectedTemplateTab,
    tabs,
  };
};
