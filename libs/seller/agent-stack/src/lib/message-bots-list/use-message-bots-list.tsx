import { Tooltip, Typography } from '@mui/material';
import { getConfigValue } from '@zonofi/common';
import {
  ColumnConfig,
  ListMessageBotsData,
  ListMessageBotsResponse,
  MultiToastType,
  dispatch,
  getRefreshToken,
  getToken,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useLazyCloneMessageBotsQuery,
  useDeleteBotFromCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { KebabMenu } from '@zonofi/zo-components';
import moment from 'moment';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface UseMessageBotsListProps {
  deleteMessageBot: (id: string) => void;
  selectedTab: number;
}
export const useMessageBotsList = ({
  deleteMessageBot,
  selectedTab,
}: UseMessageBotsListProps) => {
  const navigate = useNavigate();
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const [cloneMessageBot, cloneMessageBotResponse] =
    useLazyCloneMessageBotsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [deleteBotCampaign, deleteBotCampaignResponse] =
    useDeleteBotFromCampaignMutation();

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
        <span className="message-bots-list-default-tag seller-font-size-small">
          {intent}
        </span>
      </div>
    );
  };

  useEffect(() => {
    if (cloneMessageBotResponse.isSuccess) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Bot Cloned Successfully',
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (cloneMessageBotResponse?.isError) {
      const error = cloneMessageBotResponse.error as any; // cast to access response details
      if (error?.status === 400 || error?.status === 404) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: error?.data?.message || 'Bad Request',
            description: '',
            type: MultiToastType.ERROR,
          })
        );
      }
    }
  }, [cloneMessageBotResponse]);

  const onClickSettings = (item: ListMessageBotsData) => {
    const params = new URLSearchParams();
    params.set('id', item.id);
    params.set('intent', item?.intent || '');

    params.set('isPlatFormBot', String(item.isPlatForm));

    navigate(`${ALL_ROUTES.MESSAGE_BOTS_SETTING.path}?${params.toString()}`);
  };

  const onClickClone = (item: ListMessageBotsData) => {
    cloneMessageBot({
      templateId: item?.id,
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  };

  const onClickBotEdit = (id: string) => {
    window.open(
      `https://botbuilder${
        getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
      }.zotok.ai/typebots/${id}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}`
    );
  };

  const getData = (data: ListMessageBotsResponse) => {
    const specialIntents = ['welcome', 'campaign', 'unknown'];
    const settingsIntents = ['welcome', 'campaign', 'unknown'];
    return data?.data?.map((item, index) => {
      const isSpecialIntent = settingsIntents.includes(item?.intent || '');
      const isIncludesSpecialIntent = specialIntents.includes(
        item?.intent || ''
      );
      const condition = selectedTab === 1 || isSpecialIntent;
      const kebabOptions = [];

      // Clone option (only when specific conditions are met)
      if (item?.isPlatForm && item?.intent === 'welcome') {
        kebabOptions.push({
          icon: SHARED_SVGS.CloneIcon,
          text: 'Clone',
          onClick: () => onClickClone(item),
          className: 'custom-kabab-option',
          nativeID: 'generic-table-cell-text',
        });
      }

      // Settings option
      if (condition) {
        kebabOptions.push({
          icon: SHARED_SVGS.SettingsBlack,
          text: 'Settings',
          onClick: () => onClickSettings(item),
          className: 'custom-kabab-option',
          nativeID: 'generic-table-cell-text',
        });
      }

      // Delete option (always present)
      kebabOptions.push({
        icon: SHARED_SVGS.DeleteIconNew,
        text: 'Delete',
        fontColor: '#DD360C',
        onClick: () => {
          deleteBotCampaign({
            sellerWorkspaceId: workspaceId,
            body: {
              botIds: [item?.id],
            },
          });
          deleteMessageBot(item?.id);
        },
        className: 'custom-kabab-option delete-item',
        nativeID: 'generic-table-cell-text',
      });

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
          <div
            className="message-bots-list-name"
            onClick={() => (item?.isPlatForm ? {} : onClickBotEdit(item?.id))}
          >
            <span
              className={`message-bots-list-name${
                item?.isPlatForm ? '' : '-link'
              } primary-font-regular`}
            >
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
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            {selectedTab === 1 || isIncludesSpecialIntent ? (
              <KebabMenu
                options={kebabOptions}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                styles={{ marginTop: 5 }}
              />
            ) : (
              '-'
            )}
          </div>
        ),
      };
    });
  };

  return {
    columns,
    getData,
  };
};
