import React, { useContext, useState, useEffect } from 'react';
import moment from 'moment';
import _ from 'lodash';
import { v4 as uuidv4 } from 'uuid';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import {
  CampaignMessage,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetCampaignCustomTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import { DrawerWrapper } from '../../drawer-wrapper';
import { usePublishMessage } from '@zonofi/chats-common';
import { MessagePayload, MessageType, SendMsgTemplate } from '@zonofi/common';
import { DrawerHeader } from '../drawer-header';
import './styles.scss';
import { AccordionExpandDefault } from './components/accordion-expand-default';
import { AccordionNonExpandDefault } from './components/accordion-non-expand-default';

interface ChatDrawerForSendTemplateProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatDrawerForSendTemplate: React.FC<
  ChatDrawerForSendTemplateProps
> = () => {
  const { theme } = useContext(ThemeContext);

  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [selectValues, setSelectValues] = useState<Record<string, string>>({});

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const { publishMessage } = usePublishMessage();

  const [fetchTemplates, templatesResponse] =
    useGetCampaignCustomTemplatesMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const principal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = principal.principalWorkspaceId || workspaceId;

  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;

  const user = useAppSelector(getUserData);
  const userId = user?.id;

  const closeDrawer = () => {
    dispatch(closeChatActionDrawer());
    setInputValues({});
    setSelectValues({});
  };

  useEffect(() => {
    fetchTemplates({ sellerWorkspaceId, searchName: 'custom' });
  }, []);

  const createPayload = () => {
    const messageId = uuidv4();

    const data = templatesResponse?.data?.find(
      (t) => t?.id === selectedTemplate
    );

    if (!data) return;

    const replaceCustomTokens = (parts: string[], values: string[]) => {
      let idx = 0;
      return parts.map((p) => (p === '{{custom}}' ? values[idx++] : p));
    };

    // Get BODY component
    const bodyComponent = data?.components?.find((c) => c?.type === 'BODY');
    const bodyExample = bodyComponent?.example?.body_text?.[0] || [];

    let replacedBodyText: string[][] = [[]]; // default empty case

    // Only replace if example text exists
    if (bodyExample.length > 0) {
      const userValues = Object.values(inputValues);

      const replaced = replaceCustomTokens(bodyExample, userValues).map((p) =>
        Object.values(CampaignMessage).includes(p as CampaignMessage)
          ? `{{${p}}}`
          : p
      );

      replacedBodyText = [replaced];
    }

    // FINAL templateData → ALWAYS includes BODY
    const templateData: SendMsgTemplate = {
      components: [
        {
          type: 'BODY',
          example: {
            body_text: replacedBodyText,
          },
        },
      ],
      language: data?.language,
      name: data?.name,
    };

    const text = bodyComponent?.text;

    const message: MessagePayload = {
      cId: channelId,
      sId: userId,
      type: MessageType.WHATSAPP_TEMPLATE,
      _id: messageId,
      cAt: moment().valueOf(),
      user: {
        fName: user?.firstName,
        lName: user?.lastName,
        mbl: user?.mobile,
        email: user?.email || '',
        id: user?.id,
      },
      chnType: channel?.channelType,
      _v: 2,
      template: templateData,
      text,
    };

    publishMessage({ channelId, message });

    closeDrawer();
  };

  const handleInput = (val: string, name: string, index: string) => {
    setInputValues({ ...inputValues, [`${name}_${index}`]: val });
  };

  const handleSelect = (val: string, name: string, index: string) => {
    setSelectValues({ ...selectValues, [`${name}_${index}`]: val });
  };

  return (
    <DrawerWrapper open={isOpen} onClose={closeDrawer} variant="default">
      <div className="chat-drawer-main">
        <DrawerHeader
          onCloseActionDrawer={closeDrawer}
          action={actionDrawer?.type || ''}
        />

        <div
          style={{
            fontSize: 14,
            ...theme.fontConfig.semiBold,
            fontWeight: '500',
            margin: '12px 16px',
          }}
        >
          Select a template from below
        </div>

        <div className="contents">
          <div className="chat-action-send-template-drawer-list">
            {templatesResponse?.isSuccess && templatesResponse?.data?.length ? (
              templatesResponse.data
                .filter((t) => t?.name?.includes('custom') || t?.isCustomized)
                .map((item) =>
                  item.id === selectedTemplate ? (
                    <AccordionExpandDefault
                      key={item.id}
                      item={item}
                      selectedTemplate={selectedTemplate}
                      setSelectedTemplate={setSelectedTemplate}
                      createPayload={createPayload}
                      inputValues={inputValues}
                      selectValues={selectValues}
                      setInputValue={handleInput}
                      setSelectValue={handleSelect}
                    />
                  ) : (
                    <AccordionNonExpandDefault
                      key={item.id}
                      item={item}
                      selectedTemplate={selectedTemplate}
                      setSelectedTemplate={setSelectedTemplate}
                    />
                  )
                )
            ) : (
              <LoadingSpinner size="small" />
            )}
          </div>
        </div>
      </div>
    </DrawerWrapper>
  );
};
