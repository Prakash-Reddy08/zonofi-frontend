import React, { useEffect, useState } from 'react';
import {
  ComponentTypeEnum,
  dispatch,
  getTemplateLanguage,
  getTemplateName,
  getWorkspaceId,
  HeaderComponent,
  PrincipalWorkspaceDetails,
  updateToast,
  useAppSelector,
  useUploadOrgsWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';

import { FileUploadOutput, UploadToS3 } from '@zonofi/common';
import { getMediaType, resetTemplateStates, ToastType } from '@zonofi/shared';
import { To, useNavigate } from 'react-router-dom';
import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';

interface UseWabaTemplateDetails {
  initialJson: any;
  templateDetails: any;
  templateCustom: any;
  templateCustomResponse: any;
  uploadedFile: FileUploadOutput | any | undefined;
  cardUploadedFile: FileUploadOutput | any | undefined;
  navigateBack: () => void;
  templateId: string;
  selectedPrincipal: PrincipalWorkspaceDetails;
  wabaId: string;
  headerMedia: any;
  screen: 'add' | 'view' | 'edit';
}

export const useWabaTemplateDetails = ({
  initialJson,
  templateDetails,
  templateCustom,
  templateCustomResponse,
  uploadedFile,
  cardUploadedFile,
  navigateBack,
  templateId,
  wabaId,
  selectedPrincipal,
  headerMedia,
  screen,
}: UseWabaTemplateDetails) => {
  const [updatedJson, setUpdatedJson] = useState(initialJson);
  const [selectedTemplateTab, setSelectedTemplateTab] = useState<number>(0);
  const id = templateId;
  const workspaceId = useAppSelector(getWorkspaceId);
  const navigate = useNavigate();
  const [openWarningModal, setOpenWarningModal] = useState<boolean>(false);

  //   Media Uplaod for header
  const [getPresignedUrl, getPresignedUrlRespnse] =
    useUploadOrgsWorkspaceDocumentsMutation();

  // redux states :
  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);

  // Clean up the updatedJson to include only required fields
  const cleanUpdatedJson = async (
    json: any,
    uploadedFile: FileUploadOutput | any | undefined
  ) => {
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
            const { type, text, buttons, format, example, cards } = component;

            let cleanedComponent: any = { type };

            if (type === ComponentTypeEnum.BODY) {
              cleanedComponent.type = type;
              if (text) {
                cleanedComponent.text = text;
              }
              if (
                example &&
                example?.body_text &&
                example?.body_text?.[0]?.[0]?.length > 0
              ) {
                cleanedComponent.example = example;
              }
            }

            if (type === ComponentTypeEnum.HEADER) {
              if (format && format === ('TEXT' as HeaderComponent['format'])) {
                cleanedComponent.type = type;
                cleanedComponent.format = format;
                cleanedComponent.text = text;
              }
              if (
                format &&
                ['IMAGE', 'VIDEO', 'DOCUMENT', 'LOCATION'].includes(format)
              ) {
                cleanedComponent.type = type;
                cleanedComponent.format = format;

                if (headerMedia?.url.startsWith('https')) {
                  cleanedComponent.example = {};
                  cleanedComponent.example.header_handle = [headerMedia?.url];
                  console.log('Error setting header_handle...');
                } else {
                  let errorOccured = false;
                  let presignedUrl: string = '';

                  const response = await getPresignedUrl({
                    sellerWorkspaceId: workspaceId,
                    body: {
                      documentType: 'template',
                      entityId: `${templateName}_${templateLanguage}`,
                      mimeType: uploadedFile?.file?.type,
                    },
                  })
                    .unwrap()
                    .catch((e) => {
                      console.log('Error getting presigned URL : ', e);
                      errorOccured = true;
                    });

                  if (response && response?.presignedUrl) {
                    console.log('Got Presigned URL : ', response.presignedUrl);
                    presignedUrl = response.presignedUrl.presignedUrl;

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
                    header_handle: [
                      headerMedia?.url.startsWith('https')
                        ? headerMedia?.url
                        : `${urlObject.origin + urlObject?.pathname}`,
                    ],
                  };
                }
              }
            }

            if (type === ComponentTypeEnum.FOOTER) {
              cleanedComponent.type = type;
              cleanedComponent.text = text;
            }

            if (type === ComponentTypeEnum.BUTTONS) {
              cleanedComponent.type = type;
              const cleanedButtons = buttons?.map((button) => {
                return {
                  type: button?.type,
                  url: button?.url,
                  text: button?.text,
                  ...(button?.example &&
                    button?.example?.length > 0 &&
                    button?.example?.[0]?.length > 0 && {
                      example: button?.example,
                    }),
                };
              });
              cleanedComponent.buttons = cleanedButtons;
            }

            if (component?.type === ComponentTypeEnum.CAROUSEL) {
              cleanedComponent.type = type;
              const cards = await Promise.all(
                component?.cards?.map(async (cardComponents: any) => {
                  return {
                    components: await Promise.all(
                      cardComponents?.map(async (component: any) => {
                        const { text, buttons, format, example } = component;
                        const type = component?.type;
                        let cleanedComponent: any = { type };

                        if (type === ComponentTypeEnum.BODY) {
                          cleanedComponent.type = type;
                          if (text) {
                            cleanedComponent.text = text;
                          }
                          if (
                            example &&
                            example?.body_text &&
                            example?.body_text?.[0]?.[0]?.length > 0
                          ) {
                            cleanedComponent.example = example;
                          }
                        }

                        if (type === ComponentTypeEnum.HEADER) {
                          if (
                            format &&
                            format === ('TEXT' as HeaderComponent['format'])
                          ) {
                            cleanedComponent.type = type;
                            cleanedComponent.format = format;
                            cleanedComponent.text = text;
                          }
                          if (
                            format &&
                            ['IMAGE', 'VIDEO', 'DOCUMENT', 'LOCATION'].includes(
                              format
                            )
                          ) {
                            cleanedComponent.type = type;
                            cleanedComponent.format = format;

                            if (headerMedia?.url.startsWith('https')) {
                              cleanedComponent.example = {};
                              cleanedComponent.example.header_handle = [
                                headerMedia?.url,
                              ];
                              console.log('Error setting header_handle...');
                            } else {
                              let errorOccured = false;
                              let presignedUrl: string = '';

                              const response = await getPresignedUrl({
                                sellerWorkspaceId: workspaceId,
                                body: {
                                  documentType: 'template',
                                  entityId: `${templateName}_${templateLanguage}`,
                                  mimeType: uploadedFile?.file?.type,
                                },
                              })
                                .unwrap()
                                .catch((e) => {
                                  console.log(
                                    'Error getting presigned URL : ',
                                    e
                                  );
                                  errorOccured = true;
                                });

                              if (response && response?.presignedUrl) {
                                console.log(
                                  'Got Presigned URL : ',
                                  response.presignedUrl
                                );
                                presignedUrl =
                                  response.presignedUrl.presignedUrl;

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
                                header_handle: [
                                  headerMedia?.url.startsWith('https')
                                    ? headerMedia?.url
                                    : `${urlObject.origin + urlObject?.pathname}`,
                                ],
                              };
                            }
                          }
                        }

                        if (type === ComponentTypeEnum.FOOTER) {
                          cleanedComponent.type = type;
                          cleanedComponent.text = text;
                        }

                        if (type === ComponentTypeEnum.BUTTONS) {
                          cleanedComponent.type = type;
                          const cleanedButtons = buttons?.map((button) => {
                            return {
                              type: button?.type,
                              url: button?.url,
                              text: button?.text,
                              ...(button?.example &&
                                button?.example?.length > 0 &&
                                button?.example?.[0]?.length > 0 && {
                                  example: button?.example,
                                }),
                            };
                          });
                          cleanedComponent.buttons = cleanedButtons;
                        }
                        return cleanedComponent;
                      })
                    ),
                  };
                })
              );
              cleanedComponent.cards = cards;
            }

            console.log('cleaned component : ', cleanedComponent);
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

  const handleCloseWarningModal = () => {
    setOpenWarningModal(false);
  };

  const handleOpenWarningModal = () => {
    setOpenWarningModal(true);
  };

  const handleCancelTemplateScreen = () => {
    navigateBack();
  };

  const onPublish = async (createNew: boolean = false) => {
    let templateContent;

    // Clean up the updatedJson before processing
    const cleanedJson = await cleanUpdatedJson(updatedJson, uploadedFile);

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
    templateCustom({
      payload: {
        wabaId: wabaId,
        templateContent,
      },
      sellerWorkspaceId: workspaceId,
    })
      .unwrap()
      .then((data) => {
        console.log('Immediate Data : ', data);
        dispatch(
          updateToast({
            toast: true,
            toastType: ToastType.SUCCESS,
            msg: data.message,
            title: 'Success !',
          })
        );
      })
      .catch((e) => {
        console.log('Error In templateCustom : ', e);
        dispatch(
          updateToast({
            toast: true,
            toastType: ToastType.ERROR,
            msg: e.data.message.message || 'Internal Server Error',
            title:
              e.data.message.error || screen === 'add'
                ? `Creation Failed with status : ${e.status}`
                : `Update Failed with status : ${e.status}`,
          })
        );
      })
      .finally(() => {
        navigate(-1);
        resetTemplateStates();
      });
  };

  const onPublishCard = async (createNew: boolean = false) => {
    let templateContent;
    const cleanedJson = await cleanUpdatedJson(updatedJson, cardUploadedFile);
    templateContent = JSON.stringify({
      ...cleanedJson,
      id: !createNew ? templateDetails?.id : '',
    });
    console.log('Template Content', templateContent);
    templateCustom({
      payload: {
        wabaId: wabaId,
        templateContent,
      },
      sellerWorkspaceId: workspaceId,
    })
      .unwrap()
      .then((data: any) => {
        console.log('Immediate Data : ', data);

        dispatch(
          updateToast({
            toast: true,
            toastType: ToastType.SUCCESS,
            msg: data.message,
            title: 'Success !',
          })
        );
      })
      .catch((e) => {
        console.log('Error In templateCustom : ', e);
        dispatch(
          updateToast({
            toast: true,
            toastType: ToastType.ERROR,
            msg: e.data.message.message || 'Internal Server Error',
            title: `Update Failed with status : ${e.status}`,
          })
        );
      })
      .finally(() => {
        navigateBack();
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

  // useEffect(() => {
  //   if (templateCustomResponse && templateCustomResponse.isSuccess) {
  //     // (async () => {
  //     //   await handleGetTemplateList();
  //     // })();
  //     navigateBack();
  //   }
  // }, [templateCustomResponse]);

  return {
    updatedJson,
    setUpdatedJson,
    onPublish,
    onPublishCard,
    selectedTemplateTab,
    setSelectedTemplateTab,
    tabs,
    handleCloseWarningModal,
    handleCancelTemplateScreen,
    openWarningModal,
    handleOpenWarningModal,
  };
};
