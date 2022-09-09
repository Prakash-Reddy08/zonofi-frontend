import React, { useEffect, useMemo, useState } from 'react';
//todo
import { useTable } from 'react-table';
import { Columns } from './Data';
import { Colors } from '../../colors';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  PaymentsInvoicesEntity,
  InvoicesEntity,
  PaymentInvoices,
  PaymentInvoicesPayloadProps,
} from '@zonofi/seller-store';
import _ from 'lodash';
//todo
import { Container, Table } from 'react-bootstrap';
import leftArrowCircleIcon from '../../../../Assets/leftArrowCircleIcon.svg';
import rightArrowCircleIcon from '../../../../Assets/rightArrowCircleIcon.svg';
import { AxiosResponse } from 'axios';
import { useRoute } from '@react-navigation/native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';

interface PaymentsInvoicesTableProps {
  id: string;
  workspaceId: string;
  getPaymentInvoiceRecords: (
    payload: PaymentInvoicesPayloadProps
  ) => Promise<AxiosResponse<PaymentInvoices>>;
  selectedIds: string[];
  setSelectedIds: (value: React.SetStateAction<string[]>) => void;
  invoicesWithDetail: InvoicesEntity[];
  amountPaid: number;
  isChequeMode: boolean;
}

const PaymentsInvoicesTable: React.FC<PaymentsInvoicesTableProps> = ({
  id,
  isChequeMode,
  invoicesWithDetail,
}) => {
  const MemomizedColumns = useMemo(() => Columns(id), []);
  const [data, setData] = useState([]);

  const { getTableProps, headerGroups, rows, prepareRow } = useTable({
    columns: MemomizedColumns,
    data: id ? invoicesWithDetail ?? [] : data,
  });
  const route = useRoute();

  return (
    <>
      <View style={styles.breakLine} />
      <View style={styles.mainHeader}>
        <View
          style={[
            styles.maiHeaderLeftContentViewWidth,
            styles.mainHeaderLeftContent,
          ]}
        >
          <Text style={styles.mainHeaderLeftContentLabel}>Paid Invoices</Text>
        </View>
        <View style={styles.mainHeaderRightContent}></View>
      </View>
      <Container
        style={{ display: 'block', height: isChequeMode ? '66%' : '82%' }}
      >
        <Table
          {...getTableProps()}
          style={{
            backgroundColor: Colors.zonoBlackishShade,
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            height: '100%',
          }}
        >
          <th
            style={{
              borderTopColor: Colors.zonoMidnightGrety,
              borderTopWidth: '2px',
              borderTopStyle: 'solid',
              borderBottomColor: Colors.zonoMidnightGrety,
              borderBottomWidth: '2px',
              borderBottomStyle: 'solid',
              borderColor: Colors.zonoMidnightGrety,
              height: '3.5rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '98%',
              marginLeft: '1%',
            }}
          >
            {headerGroups.map((headerGroup) => (
              <tr
                {...headerGroup.getHeaderGroupProps()}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  display: 'flex',
                }}
              >
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps()}
                    style={{
                      padding: '16px',
                      paddingRight: (column as any)?.alignment ? '5%' : '16px',
                      display: 'flex',
                      justifyContent: (column as any)?.alignment ?? 'center',
                      flex: 1,
                    }}
                  >
                    <Container
                      style={{ flexDirection: 'row' }}
                      onClick={() => {
                        console.log(column.id);
                      }}
                    >
                      {column.render('Header')}
                    </Container>
                  </th>
                ))}
              </tr>
            ))}
          </th>
          <tbody
            style={{
              overflowY: 'scroll',
              overflowX: 'hidden',
              display: 'block',
              justifyContent: 'center',
            }}
          >
            {rows.map((row, i) => {
              prepareRow(row);

              return (
                <tr
                  {...row.getRowProps()}
                  style={{
                    borderBottom: 'none',
                    borderRadius: 6,
                    height: '4rem',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '98%',
                    display: 'flex',
                    backgroundColor: i % 2 === 1 ? '#21222b' : '',
                    marginLeft: '1%',
                  }}
                >
                  {row.cells.map((cell) => {
                    return (
                      <td
                        {...cell.getCellProps()}
                        style={{
                          borderBottom: 'none',
                          padding: '16px',
                          paddingRight: (cell.column as any)?.alignment
                            ? '5%'
                            : '16px',
                          display: 'flex',
                          justifyContent:
                            (cell.column as any)?.alignment ?? 'center',
                          flex: 1,
                        }}
                      >
                        {cell.render('Cell')}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Container>
    </>
  );
};

const styles = EStyleSheet.create({
  breakLine: {
    borderBottomColor: '#34353E',
    borderBottomWidth: 2,
  },
  mainHeader: {
    display: 'flex',
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '6%',
    marginTop: '0.5%',
    marginBottom: '1%',
  },
  mainHeaderLeftContent: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignContent: 'center',
    alignItems: 'center',
    paddingLeft: '1.2%',
    marginTop: '0.5%',
  },
  maiHeaderLeftContentWidth: {
    width: '43%',
  },
  maiHeaderLeftContentViewWidth: {
    width: '55%',
  },
  mainHeaderLeftContentLabel: {
    color: '#FFFFFF',
    opacity: 1,
    fontSize: 20,
    fontFamily: 'Fira Sans',
    fontWeight: 600,
  },
  mainHeaderLeftContentDynamicLabel: {
    color: '#9295A5',
    opacity: 1,
    fontSize: 12,
    fontFamily: 'Fira Sans',
    marginLeft: '5px',
  },
  mainHeaderRightContent: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '43%',
  },
  mainHeaderRightContentLabel: {
    color: '#9295A5',
    opacity: 1,
    fontSize: 12,
    fontFamily: 'Fira Sans',
    marginRight: '5%',
    marginTop: '1.1%',
  },
  mainHeaderPaginationView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: '0.2rem',
    width: '12%',
    marginTop: '0.5%',
  },
  mainHeaderPaginationText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
    marginRight: '8rem',
    marginBottom: 2,
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 45,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginRight: 49,
    width: '32%',
    zIndex: -1,
  },
  textInputStyle: {
    fontSize: '14rem',
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  placeholderTextstyle: {
    marginTop: -9,
  },
});

export default PaymentsInvoicesTable;
