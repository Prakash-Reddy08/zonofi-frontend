import React, { useMemo } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import {
  Invoice,
  getSelectedPrincipal,
  getWorkspace,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

interface SummarySectionProps {
  data: Invoice | undefined;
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
  const summaryData = [
    {
      header: 'Invoice Amount',
      value: getFormattedAmount(data?.invoiceAmount ?? 0),
    },
    {
      header: 'Received Amount',
      value: getFormattedAmount(data?.paidAmount ?? 0),
    },
    {
      header: 'Balance Amount',
      value: getFormattedAmount(
        Number(data?.invoiceAmount) - Number(data?.paidAmount)
      ),
      color: '#6BBE4E',
    },
    {
      header: 'Invoice Raised By',
      value: invoiceRaised,
      color: '#EA0500',
    },
    {
      header: 'LR Number',
      value: data?.LRNumber ?? '-',
      color: '#E6A000',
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
