import { Button, ThemeContext, colors } from '@zonofi/shared';
import { InvoiceSummaryCard } from '@zonofi/zono-money-design-system';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { UserDetails } from '@zonofi/zono-money-order-stack';
import {
  getCustomerInvite,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/zono-money-store';
import React, { useContext, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../order-flow.scss';
import { StyleSheet } from 'react-native';

export const ViewInvoiceScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const { invoiceId } = useParams();

  const [fetch, response] = useLazyGetInvoiceDetailsQuery();
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller } = inviteDetails;

  useEffect(() => {
    fetch({ invoiceId, workspaceId: seller?.workspaceId });
  }, [invoiceId]);

  return (
    <div className="screen" style={{ background: colors.cultured.color }}>
      <div className="container" style={{ height: '94%' }}>
        <UserDetails variant="invoice" />
        <InvoiceSummaryCard />
      </div>
      {/* <Button
        variant={'plain'}
        text={'Pay ₹18,000'}
        plainColor={theme.secondary}
        style={styles.button}
        textStyle={[
          theme.fontConfig.bold,
          styles.buttonText,
          {
            color: colors.white.color,
          },
        ]}
        onPress={onConfirm}
      /> */}
    </div>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  buttonText: { fontSize: 16, textAlign: 'center' },
});
