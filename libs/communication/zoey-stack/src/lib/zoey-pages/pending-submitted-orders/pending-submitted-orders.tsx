import React, { useContext } from 'react';
import './pending-submitted-orders.scss';
import { ZoeyPageContainer, ZoeyPageCustomHeader } from '../../zoey-components';
import { dispatch, updateZoeyScreen } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ThemeContext } from '@zonofi/shared';

export const PendingSubmittedOrders: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-submitted-order">
        <div className="zoey-pending-submitted-order-header">
          <div
            className="zoey-pending-submitted-order-header-action"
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
          heading="Approve submitted orders"
          subheading=""
        />
        {/* {invoiceAPIResponse?.isLoading || invoiceAPIResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(invoiceAPIResponse?.data?.invoices ?? [])}
          />
        )} */}
      </div>
    </ZoeyPageContainer>
  );
};
