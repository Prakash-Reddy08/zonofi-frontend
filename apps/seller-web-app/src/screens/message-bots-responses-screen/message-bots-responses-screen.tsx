import {
  ALL_ROUTES,
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './message-bots-responses-screen.scss';
import {
  AppliedSiftFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  ListInputItemOptionsWithSearch,
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetBotResponsesQuery,
} from '@zonofi/seller-rtk-store';
import { startCase } from 'lodash';
import moment from 'moment';

export const MessageBotsResponsesScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const botId = params.id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.TYPEBOT_USER_RESPONSES)
  );
  const [getBotResponsesAPI, getBotResponsesAPIResponse] =
    useLazyGetBotResponsesQuery();
  const [columnConfig, setColumnConfig] = useState<Record<any, ColumnConfig>>(
    {}
  );
  useEffect(() => {
    if (!getBotResponsesAPIResponse?.isSuccess) {
      return;
    }
    const data = getBotResponsesAPIResponse?.data?.data?.[0];
    const columns: Record<any, ColumnConfig> = {
      dateAndTime: {
        name: 'Date & Time',
      },
      customerName: {
        name: 'Customer',
        field: 'avatarNameStatus',
      },
    };
    data?.variables?.forEach((item) => {
      columns[item.name] = {
        name: startCase(item.name),
        isComponent: true,
        isVisible: true,
        isAdditional: true,
      };
    });
    setColumnConfig(columns);
  }, [getBotResponsesAPIResponse]);
  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const summary = useMemo(
    () => [
      {
        title: 'Type',
        value: '-',
      },
      {
        title: 'Created by',
        value: '' ?? '-',
      },
      {
        title: 'Created on',
        value: '' ?? '-',
      },
      {
        title: 'Total Responses',
        value: '' ?? '-',
      },
    ],
    []
  );

  const getData = () => {
    return getBotResponsesAPIResponse?.data?.data?.map((item, index) => {
      return {
        customerName: {
          companyName: item?.metadata?.name || '-',
          profilePic: '',
          name: item?.metadata?.name || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 25,
        },
        dateAndTime: moment(item?.createdAt).format('DD-MM-YYYY, hh:mm A'),
        ...item.variables.reduce((acc, curr) => {
          acc[curr.name] = (
            <TexWithTruncate
              title={curr.value ? curr.value.toString() : ''}
              truncateValue={25}
            />
          );
          return acc;
        }, {}),
      };
    });
  };

  useEffect(() => {
    getBotResponsesAPI({
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
        ...(appliedFilters?.customers && appliedFilters?.customers?.length > 0
          ? { inviteIds: appliedFilters?.customers || [] }
          : {}),
      },
      id: botId,
    });
  }, [appliedFilters]);

  return (
    <div className="message-bots-responses-screen">
      <div className="message-bots-responses-screen-header">
        <div
          className="message-bots-responses-screen-header-left primary-font-semibold"
          onClick={() => {
            navigate(ALL_ROUTES.AI_AGENT_WORKFLOWS.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" />
          <div className="primary-font-semibold seller-font-size-medium">
            Welcome Bot
          </div>
        </div>
        <div></div>
      </div>
      {/* <div className="message-bots-responses-screen-summary">
        {summary?.map((item) => {
          return (
            <div className="message-bots-responses-screen-summary-item">
              <span className="primary-font-regular seller-font-size-small">
                {item?.title}
              </span>
              <span className="primary-font-regular seller-font-size-regular">
                {item?.value}
              </span>
            </div>
          );
        })}
      </div> */}
      <div className="message-bots-responses-screen-body">
        <div className="message-bots-responses-screen-body-header">
          <CustomHeader
            left={['heading']}
            right={['pagination', 'filter', 'columns']}
            heading={{
              text: 'Responses',
              fontSize: 16,
            }}
            columnsFilter={{
              columns: Object.keys(columnConfig)
                .filter((key) => columnConfig[key].isAdditional)
                .map((filteredKey) => ({
                  ...columnConfig[filteredKey],
                  key: filteredKey,
                })),
              setColumns(val) {
                setColumnConfig({
                  ...columnConfig,
                  [val.key]: {
                    ...columnConfig[val.key],
                    isVisible: !columnConfig[val.key].isVisible,
                  },
                });
              },
            }}
            filter={{
              listInputItemOptionsWithSearch: [
                ListInputItemOptionsWithSearch.customers,
              ],
              listInputItemOptions: [],
            }}
            SiftScreenType={SiftScreenEnum.TYPEBOT_USER_RESPONSES}
          />
        </div>
        <AppliedSiftFilterView />
        <div className="message-bots-responses-screen-body-table">
          {getBotResponsesAPIResponse?.isFetching ? (
            <TableSkeleton columnCount={5} />
          ) : getBotResponsesAPIResponse?.data?.data?.length === 0 ? (
            <EmptyView
              header="No responses found"
              image={SHARED_SVGS.InfoIcon}
            />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getData() || []}
              wrapperClassName="fixActionColumn"
            />
          )}
        </div>
      </div>
    </div>
  );
};
