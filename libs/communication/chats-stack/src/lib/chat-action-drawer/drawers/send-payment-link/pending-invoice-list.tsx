import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  Invoice,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  PaymentStatusTag,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';

interface PendingInvoiceListProps {}

export const PendingInvoiceList: React.FC<PendingInvoiceListProps> = () => {
  const { theme } = React.useContext(ThemeContext);

  const channel = useAppSelector(getCurrentChannel);
  const [fetch, response] = useLazyGetInvoiceListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedInvoices, setSelectedInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    fetch({ workspaceId, inviteId: channel.customerId, invoiceStatus: 'P' });
  }, []);

  const tableConfig: Record<string, ColumnConfig> = {
    invoiceNumber: {
      name: 'Invoice',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
    coNumber: { name: 'CO Number' },
    status: { name: 'Status', isComponent: true },
    dueDate: { name: 'Due Date' },
    invoiceAmount: { name: 'Invoice Amount', alignment: 'flex-end' },
    actions: { name: '' },
  };

  const checkboxData = {
    checkboxIcon:
      selectedInvoices.length === 0
        ? COMMS_SVGS.CheckboxUncheckedSVG
        : selectedInvoices.length === response.data?.totalInvoices
        ? COMMS_SVGS.CheckboxCheckedSVG
        : COMMS_SVGS.CheckboxNeutralSVG,
    handleCheckboxClick: () => {
      if (selectedInvoices.length === 0) {
        setSelectedInvoices(response.data?.invoices);
      } else {
        setSelectedInvoices([]);
      }
    },
  };

  const columns = useReactTableCell(
    tableConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const onCheckBoxPress = (item: Invoice) => {
    const selected = selectedInvoices.map((x) => x.id);
    if (selected.includes(item.id)) {
      const temp = selectedInvoices.filter((x) => x.id === item.id);
      setSelectedInvoices(temp);
    } else {
      setSelectedInvoices([...selectedInvoices, item]);
    }
  };

  const getRowCellDataMap = (data: Invoice[]) =>
    data.map((item) => {
      const isSelected = selectedInvoices.map((x) => x.id).includes(item.id);
      return {
        invoiceNumber: {
          title: item?.docNumber,
          image: (
            <span
              onClick={() => onCheckBoxPress(item)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{ color: theme.secondary }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked />
              )}
            </span>
          ),
          isHyperLink: true,
          textOverflowLimit: 50,
        },
        coNumber: !_.isEmpty(item?.erpOrderNmber) ? item?.erpOrderNmber : '-',
        status: <PaymentStatusTag status={item?.invoiceStatus} />,
        dueDate: moment(item?.dueDate).format('Do MMM, YYYY'),
        invoiceAmount: getFormattedAmount(item?.invoiceAmount),
        actions: '',
      };
    });

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(response?.data?.invoices || []) || []}
    />
  );
};
