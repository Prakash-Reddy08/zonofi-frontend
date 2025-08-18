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
import { CommonButton } from '../../components';
import { SELLER_WEBAPP_ROUTES } from '../../constants';
import { useNavigate } from 'react-router-dom';

interface ViewSelectedInvoicesProps {
  bottonText: string;
  onButtonPress: () => void;
  needCount?: boolean;
  showLoading?: boolean;
  isDisable?: boolean;
  showDeletion?: boolean;
}

export const ViewSelectedInvoices: React.FC<ViewSelectedInvoicesProps> = ({
  bottonText = '',
  onButtonPress,
  needCount = true,
  showLoading = false,
  isDisable = false,
  showDeletion = true,
}) => {
  const navigate = useNavigate();
  const selectedInvoices = useAppSelector(getSelectedItems);
  return (
    <View className="view-selected-invoice">
      {needCount && (
        <View className="view-selected-invoice-header">
          <Text className="view-selected-invoice-header-text font-semibold">
            {selectedInvoices?.length
              ? `${selectedInvoices?.length} INVOICES SELECTED`
              : 'NO INVOICES SELECTED'}
          </Text>
        </View>
      )}

      <View className="view-selected-invoice-wrapper">
        <View className="view-selected-invoice-wrapper-content">
          {selectedInvoices?.map((invoice: Invoice) => {
            return (
              <InvoiceCard
                key={invoice.id}
                invoiceItem={invoice}
                showDeletion={showDeletion}
                onDeletePress={() => {
                  dispatch(updateSelectedItemsMap(invoice));
                }}
                onInvoiceItemPress={(invoice) =>
                  navigate(
                    `${SELLER_WEBAPP_ROUTES.INVOICES_LIST}/${invoice.id}`,
                  )
                }
                isDisable={isDisable}
              />
            );
          })}
        </View>
      </View>
      {selectedInvoices.length > 0 && (
        <View className="view-selected-invoice-footer">
          <CommonButton
            text={bottonText}
            onPress={onButtonPress}
            loading={showLoading}
            spinnerColor="white"
          />
        </View>
      )}
    </View>
  );
};
