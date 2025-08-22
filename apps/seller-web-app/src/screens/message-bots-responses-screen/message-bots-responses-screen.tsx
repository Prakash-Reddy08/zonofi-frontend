import {
  ALL_ROUTES,
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './message-bots-responses-screen.scss';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const MessageBotsResponsesScreen: React.FC = () => {
  const navigate = useNavigate();

  const columnConfig: Record<any, ColumnConfig> = {};

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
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
    [],
  );
  const getData = () => {
    return [];
  };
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
      <div className="message-bots-responses-screen-summary">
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
      </div>
      <div className="message-bots-responses-screen-body">
        <div className="message-bots-responses-screen-body-header">
          <CustomHeader
            left={['heading']}
            right={[]}
            heading={{
              text: 'Responses',
              fontSize: 16,
            }}
          />
        </div>
        <div className="message-bots-responses-screen-body-table">
          {false ? (
            <TableSkeleton columnCount={5} />
          ) : false ? (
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
