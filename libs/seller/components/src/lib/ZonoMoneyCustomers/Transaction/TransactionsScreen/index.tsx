import React from 'react';
import { View } from 'react-native';
import { Columns } from '../TransactionTableData';
import ReactTable from '../../../ReactTable';
import { SVGS } from '../../../Assets';
import { EmptyStateView } from '../../EmptyStateView';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES, getZonoMoneyRoute } from '@zonofi/shared';

const TransactionsScreen = (props) => {
  const { inviteId, paymentDetails } = props;
  const navigate = useNavigate();

  const navigateDetailPage = (id) => {
    navigate(
      `${getZonoMoneyRoute(
        ALL_ROUTES.PAYMENT_DETAILS.path
      )}?id=${id}&inviteId=${inviteId}`
    );
  };

  return (
    <div>
      {paymentDetails?.length > 0 ? (
        <ReactTable
          columns={Columns}
          data={paymentDetails ?? []}
          navigation={navigateDetailPage}
          padding={15}
        />
      ) : (
        <View style={{ marginTop: '10%' }}>
          <EmptyStateView
            link={SVGS.WarningSymbol}
            title={'At the moment, there are no transactions for the customer.'}
          />
        </View>
      )}
    </div>
  );
};

export default TransactionsScreen;
