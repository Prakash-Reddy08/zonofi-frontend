import React from 'react';
import './view-selected-invoices.scss';
import { View, Text } from '../../common';
import {
  dispatch,
  getSelectedItems,
  Invoice,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { InvoiceCard } from '../invoice-card';
import { CommonButton, BottomModal } from '../../components';
import { SendInvoiceSuccessDrawer } from '../send-invoice-success-drawer';

interface ViewSelectedInvoicesProps {
  onSendInvoices: () => void;
  showSendInvoiceSuccessModal: boolean;
  setShowSendInvoiceSuccessModal: (val: boolean) => void;
}

export const ViewSelectedInvoices: React.FC<ViewSelectedInvoicesProps> = ({
  onSendInvoices,
  showSendInvoiceSuccessModal,
  setShowSendInvoiceSuccessModal,
}) => {
  const selectedInvoices = useAppSelector(getSelectedItems);
  return (
    <>
      <View className="view-selected-invoice">
        <View className="view-selected-invoice-header">
          <Text className="view-selected-invoice-header-text font-semibold">
            {selectedInvoices?.length
              ? `${selectedInvoices?.length} INVOICES SELECTED`
              : 'NO INVOICES SELECTED'}
          </Text>
        </View>
        <View className="view-selected-invoice-wrapper">
          <View className="view-selected-invoice-wrapper-content">
            {selectedInvoices?.map((invoice: Invoice) => {
              return (
                <InvoiceCard
                  key={invoice.id}
                  invoiceItem={invoice}
                  showDeletion
                  onDeletePress={() => {
                    dispatch(updateSelectedItemsMap(invoice));
                  }}
                />
              );
            })}
          </View>
        </View>
        {selectedInvoices.length > 0 && (
          <View className="view-selected-invoice-footer">
            <CommonButton
              text="Send Invoices"
              buttonStyle="view-selected-invoice-footer-btn"
              onPress={onSendInvoices}
            />
          </View>
        )}
      </View>
      {showSendInvoiceSuccessModal && (
        <BottomModal
          children={<SendInvoiceSuccessDrawer />}
          isVisible={showSendInvoiceSuccessModal}
          onLeftAction={() => setShowSendInvoiceSuccessModal(false)}
          showHeader={false}
          showDivider={false}
        />
      )}
    </>
  );
};
