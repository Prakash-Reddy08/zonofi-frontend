import React, { useMemo } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import {
  OfflinePaymentDetails,
  getSelectedPrincipal,
  getWorkspace,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

interface SummarySectionProps {
  data: OfflinePaymentDetails | undefined;
}

export const SummarySection: React.FC<SummarySectionProps> = ({ data }) => {
  const { theme } = React.useContext(ThemeContext);

  const workspace = useAppSelector(getWorkspace);
  const selectedSeller = useAppSelector(getSelectedPrincipal);
  const loggedInUserType = useGetLoggedInUserType();
  const invoiceRaised = useMemo(() => {
    let name =
      (loggedInUserType === 'distributor'
        ? selectedSeller?.spaceName
        : workspace?.spaceName) || '';

    if (name?.length > 25) {
      name = name?.slice(0, 25) + '...';
    }
    return name;
  }, []);

  const formatDate = (inputDate: string | Date) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };


  const summaryData = [
    {
      header: 'Clearing Date',
      value: data?.clearingDate ? formatDate(data?.clearingDate) : '-',
    },
    {
      header: 'Transaction Reference',
      value: data?.paymentRefCode ?? '-',
    },
    {
      header: 'Amount Paid',
      value: getFormattedAmount(
        Number(data?.amountPaid ?? 0) 
      ),
      color: '#6BBE4E',
    },
    {
      header: 'Payment Mode',
      value: data?.paymentMode ?? '-',
      color: '#EA0500',
    },
  ];

  return (
    <section className="summary-section">
      {summaryData.map(({ header, value, color }, index) => (
        <div style={{ display: 'flex', flex: 1 }} key={index}>
          <div className="item">
            <span
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
                lineHeight: '20px',
                whiteSpace: 'nowrap',
              }}
              className="comms-font-size-small"
            >
              {header}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontWeight: 600,
                lineHeight: '20px',
                color: color || theme.text.primary,
              }}
              className="comms-font-size-small"
            >
              {value}
            </span>
          </div>
          {index !== summaryData.length - 1 && (
            <div
              style={{
                width: '2px',
                backgroundColor: colors.gray.opacity20,
                marginLeft: 5,
                marginRight: 5,
              }}
            />
          )}
        </div>
      ))}
    </section>
  );
};
