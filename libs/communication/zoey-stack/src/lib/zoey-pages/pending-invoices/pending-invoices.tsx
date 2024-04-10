import React, { useContext, useEffect } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  dispatch,
  getConfigByTableKey,
  getWorkspaceId,
  updateZoeyScreen,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './pending-invoices.scss';
import { ZoeyPageContainer, ZoeyPageCustomHeader } from '../../zoey-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';

export const PendingInvoices: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;

  const workspaceId = useAppSelector(getWorkspaceId);
  const [invoiceAPI, invoiceAPIResponse] = useLazyGetInvoiceListQuery();

  const columnConfig = useAppSelector(
    getConfigByTableKey('zoeyPendingInvoice')
  );

  const getRowCellDataMap = (data: any[]) => {
    return [];
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    () => {}
  );

  useEffect(() => {
    invoiceAPI({
      endDate: `${moment('', 'DD/MM/YYYY').format('YYYY-MM-DD')} 23:59:59`,
      startDate: `${moment('', 'DD/MM/YYYY').format('YYYY-MM-DD')} 00:00:00`,
      pageNo: 1,
      pageSize: 20,
      sortBy: 'createdDate',
      sortDirection: 'DESC',
      workspaceId: workspaceId,
    });
  }, []);

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-invoices">
        <div className="zoey-pending-invoices-header">
          <div
            className="zoey-pending-invoices-header-action"
            onClick={() => dispatch(updateZoeyScreen('chat'))}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            <span
              style={theme.fontConfig.semiBold}
              className="comms-font-size-regular"
            >
              Back
            </span>
          </div>
        </div>
        <ZoeyPageCustomHeader
          heading="Send payment request for the pending invoices"
          subheading="Select invoices and send the payment request."
        />
        <AllInclusiveTable columns={columns} data={getRowCellDataMap([])} />
      </div>
    </ZoeyPageContainer>
  );
};
