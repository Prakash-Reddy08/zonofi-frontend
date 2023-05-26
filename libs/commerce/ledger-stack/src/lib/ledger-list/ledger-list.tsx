import { SVGS } from '@zonofi/commerce-design-system';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  ColumnFilter,
  fontConfig,
  ReactTable,
  Strings,
  ThemeContext,
  useGenerateColumns,
  
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface LedgerListProps {
  ledgers: PartyAccountBook[];
  navigateToPaymentDetails: (id: string) => void;
  isSales: boolean;
}

export const LedgerList: React.FC<LedgerListProps> = ({
  ledgers,
  navigateToPaymentDetails,
  isSales,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getDocType = (type: string) => {
    switch (type) {
      case 'INV':
        return 'Invoice';
      case 'PYMNT':
        return 'Payment Transaction';
      case 'CN':
        return 'Credit Note';
      case 'DN':
        return 'Debit Note';
      case 'COB':
        return 'Credit Opening Balance';
      case 'DOB':
        return 'Debit Opening Balance';
      default:
        return '';
    }
  };

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Date':
          return '12vw';
        case 'Document No':
          return '12vw';
        case 'Doc Type':
          return '12vw';
        case 'Narration':
          return '12vw';
        case 'Credit':
          return '12vw';
        case 'Debit':
          return '12vw';
        case 'Balance':
          return '12vw';
        default:
          return '4vw';
      }
    };
    const paddingLeft = headerText === 'Date' ? 10 : 0;

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'date',
      Header: () => tableHeader('Date'),
      accessor: (data: PartyAccountBook) => {
        return (
          <div style={{ width: '12vw', paddingLeft: 10 }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {moment(data?.transactionDate).format('Do MMMM, YYYY')}
            </p>
          </div>
        );
      },
      isVisible: true,
    },
    {
      id: 'docNo',
      Header: () => tableHeader('Document No'),
      accessor: (data: PartyAccountBook) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.docNumber}
            </p>
          </div>
        );
      },
      isVisible: true,
    },
    {
      id: 'docType',
      Header: () => tableHeader('Doc Type'),
      accessor: (data: PartyAccountBook) => {
        return (
          <div style={{ width: '12vw' }}>
            <div
              style={{
                // backgroundColor: colors.gunMetal.teritiary,
                backgroundColor: theme.table.tag,
                padding: 6,
                borderRadius: 4,
                width: 'fit-content',
              }}
            >
              <div
                style={{
                  ...fontConfig.default.semiBold,
                  fontSize: 10,
                  color: colors.manatee.color,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                {getDocType(data?.transactionType)}
              </div>
            </div>
          </div>
        );
      },
      isVisible: true,
    },
    {
      id: 'narration',
      Header: () => tableHeader('Narration'),
      accessor: (data: PartyAccountBook) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.narration}
            </p>
          </div>
        );
      },
      isVisible: true,
    },
    {
      id: 'credit',
      Header: () => tableHeader('Credit'),
      accessor: (data: PartyAccountBook) => {
        const amt = isSales ? data?.debitAmount : data?.creditAmount;
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: colors.crayolaGreen.color,
              }}
            >
              {amt !== 0
                ? Strings.AMOUNT_RUPPES.replace('X', amt.toLocaleString())
                : '-'}
            </p>
          </div>
        );
      },
      isVisible: true,
    },
    {
      id: 'debit',
      Header: () => tableHeader('Debit'),
      accessor: (data: PartyAccountBook) => {
        const amt = isSales ? data?.creditAmount : data?.debitAmount;
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: colors.venetianRed.color,
              }}
            >
              {amt !== 0
                ? Strings.AMOUNT_RUPPES.replace('X', amt.toLocaleString())
                : '-'}
            </p>
          </div>
        );
      },
      isVisible: true,
    },
    {
      id: 'balance',
      Header: () => tableHeader('Balance'),
      accessor: (data: PartyAccountBook) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.balance
                ? Strings.AMOUNT_RUPPES.replace(
                    'X',
                    data?.balance.toLocaleString()
                  )
                : '-'}
            </p>
          </div>
        );
      },
      isVisible: false,
    },
    {
      id: 'navigate',
      Header: () => tableHeader(''),
      accessor: (data: PartyAccountBook) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '4vw',
            }}
          >
            {data?.paymentId && (
              <img
                src={SVGS.rightArrowCircleIconActive}
                onClick={() => navigateToPaymentDetails(data?.paymentId ?? '')}
              />
            )}
          </div>
        );
      },
      isVisible: false,
    },
  ];

  const [unfilteredColumns, setUnfilteredColumns] = React.useState(columns);

  const filteredColumns = React.useMemo(() => {
    return unfilteredColumns.filter((column) => column.isVisible !== false);
  }, [unfilteredColumns]);
  console.log(theme, 'theme current')
  console.log( useGenerateColumns( ledgers))

  return (
    <View
      style={{
        maxHeight: '83%',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        flex: 1,
        display: 'flex',
        flexDirection: 'row'
      }}
    >
     

     
      <ReactTable
        columns={filteredColumns}
        data={ledgers ?? []}
        isCustomer={false}
        rowBorder={false}
        navigation={() => {}}
        padding={4}
      />
       <ColumnFilter
       columns={unfilteredColumns}
       setColumns={setUnfilteredColumns}
        />
    </View>
  );
};

export default LedgerList;
