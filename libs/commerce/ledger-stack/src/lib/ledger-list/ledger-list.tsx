import { colors, fontConfig, ReactTable, Strings } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';

/* eslint-disable-next-line */
export interface LedgerListProps {}

interface MockInteface {
  id: string;
  date: string;
  docNo: string;
  narration: string;
  docType: string;
  credit?: number;
  debit?: number;
  balance?: number;
}

const MOCK_DATA: MockInteface[] = [
  {
    id: '1',
    date: moment().format('Do MMMM, YYYY'),
    docNo: '11228899',
    narration: 'Wave Claim settlement Aug 18th',
    docType: 'PART PAYMENT DUE CREDIT',
    credit: 5000,
    balance: 5000,
  },
  {
    id: '2',
    date: moment().format('Do MMMM, YYYY'),
    docNo: '11228899',
    narration: 'Wave Claim settlement Aug 18th',
    docType: 'PART PAYMENT DUE DEBIT',
    debit: 12000,
    balance: 12000,
  },
  {
    id: '3',
    date: moment().format('Do MMMM, YYYY'),
    docNo: '11228899',
    narration: 'Wave Claim settlement Aug 18th',
    docType: 'DEBIT NOTE',
    credit: 1000,
    balance: 1000,
  },
  {
    id: '4',
    date: moment().format('Do MMMM, YYYY'),
    docNo: '11228899',
    narration: 'Wave Claim settlement Aug 18th',
    docType: 'CREDIT NOTE',
  },
  {
    id: '5',
    date: moment().format('Do MMMM, YYYY'),
    docNo: '11228899',
    narration: 'Wave Claim settlement Aug 18th',
    docType: 'PURCHASE INVOICE',
  },
  {
    id: '6',
    date: moment().format('Do MMMM, YYYY'),
    docNo: '11228899',
    narration: 'Wave Claim settlement Aug 18th',
    docType: 'PAYMENT DONE',
  },
];

export const LedgerList: React.FC<LedgerListProps> = () => {
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Date':
          return '8vw';
        case 'Document No':
          return '8vw';
        case 'Doc Type':
          return '12vw';
        case 'Narration':
          return '15vw';
        case 'Credit':
          return '6vw';
        case 'Debit':
          return '6vw';
        case 'Balance':
          return '6vw';
        default:
          return;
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
            ...fontConfig.default.regular,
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
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '8vw' }}>
            <p
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {data.date}
            </p>
          </div>
        );
      },
    },
    {
      id: 'docNo',
      Header: () => tableHeader('Document No'),
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '8vw' }}>
            <p
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {data.docNo}
            </p>
          </div>
        );
      },
    },
    {
      id: 'docType',
      Header: () => tableHeader('Doc Type'),
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '12vw' }}>
            <div
              style={{
                backgroundColor: colors.gunMetal.teritiary,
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
                }}
              >
                {data.docType}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'narration',
      Header: () => tableHeader('Narration'),
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '15vw' }}>
            <p
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {data.narration}
            </p>
          </div>
        );
      },
    },
    {
      id: 'credit',
      Header: () => tableHeader('Credit'),
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '6vw' }}>
            <p
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.crayolaGreen.color,
              }}
            >
              {data?.credit
                ? Strings.AMOUNT_RUPPES.replace(
                    'X',
                    data?.credit.toLocaleString()
                  )
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'debit',
      Header: () => tableHeader('Debit'),
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '6vw' }}>
            <p
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.venetianRed.color,
              }}
            >
              {data?.debit
                ? Strings.AMOUNT_RUPPES.replace(
                    'X',
                    data?.debit.toLocaleString()
                  )
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'balance',
      Header: () => tableHeader('Balance'),
      accessor: (data: MockInteface) => {
        return (
          <div style={{ width: '6vw' }}>
            <p
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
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
    },
  ];

  return (
    <ReactTable
      columns={columns}
      data={MOCK_DATA}
      isCustomer={false}
      rowBorder={false}
      navigation={() => {}}
      padding={4}
    />
  );
};

export default LedgerList;
