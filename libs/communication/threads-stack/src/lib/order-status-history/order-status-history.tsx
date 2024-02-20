import {
  Audit,
  OrderLogsTypes,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrdersLogsMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo } from 'react';
import Parser from 'html-react-parser';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { LoadingSpinner } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface OrderStatusHistoryProps {
  orderId: number;
}

export const OrderStatusHistory: React.FC<OrderStatusHistoryProps> = ({
  orderId,
}) => {
  const [getAuditLogs, auditLogsResponse] = useGetOrdersLogsMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    getAuditLogs({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      orderId,
      action: OrderLogsTypes.UPDATE,
    });
  }, [orderId]);

  const renderItem = (data: Audit) => {
    const { action, sku, productName, updatedFields, oldSku, oldProductName } =
      data || {};
    const { quantity, oldQuantity } = updatedFields || {};
    switch (action) {
      case OrderLogsTypes.INSERT:
        return `New product added, <span className="log-item__highlight">${
          sku || '-'
        } | ${productName || '-'} | ${quantity || '-'}</span>`;
      case OrderLogsTypes.UPDATE:
        return `<span className="log-item__highlight">Order quantity modified from ${
          oldQuantity || '-'
        } to ${quantity || '-'}</span> for product | ${sku || '-'} | ${
          productName || '-'
        } `;
      case OrderLogsTypes.REMAPPED:
        return `<span className="log-item__highlight">${oldSku || '-'} |  ${
          oldProductName || '-'
        } | ${
          updatedFields?.oldQuantity || '-'
        }</span> remapped to <span className="log-item__highlight">${
          sku || '-'
        } | ${productName || '-'} | ${quantity || '-'}`;
      case OrderLogsTypes.DELETE:
        return `<span className="log-item__highlight">${sku || '-'} | ${
          productName || '-'
        } | ${oldQuantity || '-'} qty</span> deleted `;
      default:
        return '';
    }
  };

  const auditLogs = useMemo(
    () => Object.entries(auditLogsResponse?.data || {}),
    [auditLogsResponse]
  );

  return (
    <div className="status-history">
      {auditLogsResponse?.isLoading ? (
        <LoadingSpinner />
      ) : _.isEmpty(auditLogs) ? (
        <div className="no-log-item">No status history available</div>
      ) : (
        auditLogs.map(([key, value]) => (
          <div className="card">
            <div className="date">{key}</div>
            {value.map((item) => {
              const { time, updatedBy } = item;
              return (
                <div className="log-item">
                  <Icon
                    name="dot-single"
                    type="entypo"
                    size={16}
                    color="#808285"
                  />
                  <div>
                    <div className="log-item__text">
                      {Parser(renderItem(item))}
                    </div>
                    <div className="log-item__footer">{`By ${
                      updatedBy ?? '-'
                    } ・ ${time}`}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ))
      )}
    </div>
  );
};

export default OrderStatusHistory;
