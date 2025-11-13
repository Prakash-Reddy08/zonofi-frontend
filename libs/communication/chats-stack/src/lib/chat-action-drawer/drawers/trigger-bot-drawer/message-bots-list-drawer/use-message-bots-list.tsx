import { Tooltip, Typography } from '@mui/material';
import {
  useGetCurrentChannelData,
  usePublishMessage,
} from '@zonofi/chats-common';
import {
  ColumnConfig,
  ListMessageBotsData,
  ListMessageBotsResponse,
  getCurrentChannel,
  getSelectedMessage,
  getWorkspaceId,
  useAppSelector,
  getWorkspace,
  usePublishMessageToBotMutation,
  updateActionToastData,
  dispatch,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ALL_ROUTES, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import moment from 'moment';
import React, { Dispatch, SetStateAction, useEffect } from 'react';
import { usePubNub } from 'pubnub-react';
import { useNavigate } from 'react-router-dom';

interface UseMessageBotsListProps {
  setSelectedBotDetails: Dispatch<
    SetStateAction<{
      botId: string;
      intent: string;
    }>
  >;
  onCloseActionDrawer: () => void;
}
export const useMessageBotsList = ({
  setSelectedBotDetails,
  onCloseActionDrawer,
}: UseMessageBotsListProps) => {
  const { publishBotMessage } = usePublishMessage();
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspace = useAppSelector(getWorkspace);
  const navigate = useNavigate();
  const { channelId, sellerWorkspaceId, customerId, customerDetails } =
    useGetCurrentChannelData();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [publishMessageToBot, publishMessageToBotRes] =
    usePublishMessageToBotMutation();
  const pubnub = usePubNub();
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const { channel, timetoken, message } = envelope || {};
  const { _id: messageId, data } = message || {};

  const columnConfig: Record<any, ColumnConfig> = {
    botName: {
      name: 'Bot Name',
      isComponent: true,
    },
    trigger: {
      name: 'Triggers',
    },
    totalSessions: {
      name: 'Total Sessions',
    },
    completedSessions: {
      name: 'Completed Sessions',
    },
    status: {
      name: 'Status',
    },
    lastUpdated: {
      name: 'Last Updated On',
    },
    responses: {
      name: 'Responses',
      field: 'component',
    },
    action: {
      name: 'Actions',
      field: 'component',
      alignment: 'center',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getStatusTag = (status: boolean) => {
    if (!status) {
      return (
        <div className="message-bots-list-status-tag message-bots-list-status-tag-inactive">
          <span className="seller-font-size-small">Inactive</span>
        </div>
      );
    }
    return (
      <div className="message-bots-list-status-tag message-bots-list-status-tag-active">
        <span className="seller-font-size-small">Active</span>
      </div>
    );
  };

  const DefaultTag = ({ intent }: { intent: string }) => {
    return (
      <div>
        <span className="message-bots-list-default-tag seller-font-size-mini">
          {intent}
        </span>
      </div>
    );
  };

  const onClickSettings = async (item: ListMessageBotsData) => {
    const botMsgData: any = {
      conversation: { id: customerId || '' },
      channelId: currentChannel?.id || '',
      inviteId: currentChannel?.customerId || '',
      workspaceId,
      text: item?.settings?.whatsApp?.startConditionDescription?.match(
        /"([^"]+)"/
      )?.[1],
    };
    const onSuccess = () => {
      pubnub.addMessageAction(
        {
          channel: channelId,
          messageTimetoken: timetoken as string,
          action: {
            type: `bot`,
            value: messageId || '',
          },
        },
        function (status, response) {
          console.log(status, response);
        }
      );
    };

    // await publishBotMessage(sellerWorkspaceId, botMsgData, onSuccess);

    // entry: {
    //   id: string;
    //   changes: {
    //     field: string;
    //     value: {
    //       messaging_product: string;
    //       metadata: {
    //         display_phone_number: string;
    //         phone_number_id: string;
    //       };
    //       contacts?: {
    //         profile: {
    //           name: string;
    //         };
    //         wa_id: string;
    //       }[];
    //       messages?: {
    //         from: string;
    //         id: string;
    //         timestamp: string;
    //         text?: {
    //           body: string;
    //         };
    //         type: string;
    //       }[];
    //     };
    //   }[];
    // }[];

    publishMessageToBot({
      object: 'whatsapp_business_account',
      entry: [
        {
          id: customerId || '',
          changes: [
            {
              value: {
                messaging_product: 'whatsapp',
                metadata: {
                  display_phone_number:
                    currentChannel?.customerInfo?.waConfig?.whatsappPhoneNo,
                  phone_number_id:
                    currentChannel?.customerInfo?.waConfig?.whatsappPhoneNoId ||
                    '',
                },
                contacts: [
                  {
                    profile: {
                      name: currentChannel?.customerInfo?.companyName || '',
                    },
                    wa_id:
                      currentChannel?.customerInfo?.waConfig?.whatsappPhoneNo ||
                      '',
                  },
                ],
                messages: [
                  {
                    from:
                      currentChannel?.customerInfo?.waConfig?.whatsappPhoneNo ||
                      '',
                    id: customerId || '',
                    timestamp: '1741607674',
                    text: {
                      body:
                        item?.settings?.whatsApp?.startConditionDescription?.match(
                          /"([^"]+)"/
                        )?.[1] || '',
                    },
                    type: 'text',
                  },
                ],
              },
              field: 'messages',
            },
          ],
        },
      ],
    });

    // setSelectedBotDetails({
    //   botId: item.id ?? '',
    //   intent: item?.intent ?? '',
    // });
  };

  const getData = (data?: ListMessageBotsResponse) => {
    return data?.data?.map((item, index) => {
      const onViewResults = () => {
        navigate(`${ALL_ROUTES.AI_AGENT_WORKFLOWS_RESPONSES.method(item?.id)}`);
      };
      const startConditionDescription =
        item?.settings.whatsApp?.startConditionDescription || '';
      const isLong = startConditionDescription.length > 20;
      const displayText = isLong
        ? startConditionDescription.slice(0, 20) + '...'
        : startConditionDescription;

      return {
        botName: (
          <div className="message-bots-list-name">
            <span className={`message-bots-list-name primary-font-regular`}>
              {item?.name}
            </span>{' '}
            {item?.intent && <DefaultTag intent={item?.intent} />}
          </div>
        ),
        trigger: (
          <Tooltip
            title={isLong ? startConditionDescription : ''}
            disableHoverListener={!isLong}
            arrow
          >
            <Typography
              variant="body2"
              noWrap
              sx={{
                maxWidth: 200,
                cursor: isLong ? 'pointer' : 'default',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {displayText}
            </Typography>
          </Tooltip>
        ),
        totalSessions: item?.analytics?.totalSessions,
        completedSessions: item?.analytics?.completedSessions,
        status: <div>{getStatusTag(item?.settings?.whatsApp?.isEnabled)}</div>,
        lastUpdated: moment(item?.updatedAt).fromNow(),
        responses: (
          <span
            className="message-bots-list-view-link primary-font-regular"
            onClick={onViewResults}
          >
            View
          </span>
        ),
        action: (
          <div
            style={{
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.justifyContentFlexEnd,
              ...globalStyles.mR10,
            }}
            onClick={() => {
              onClickSettings(item);
            }}
          >
            <img
              src={SHARED_SVGS.ArrowRightBlue}
              style={{ cursor: 'pointer' }}
            />
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    if (publishMessageToBotRes?.isSuccess) {
      onCloseActionDrawer();
    } else if (publishMessageToBotRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description:
            // @ts-ignore
            publishMessageToBotRes?.error?.data?.message ||
            'Something went wrong',
          type: MultiToastType.ERROR,
        })
      );
      onCloseActionDrawer();
    }
  }, [publishMessageToBotRes]);

  return {
    columns,
    getData,
  };
};
