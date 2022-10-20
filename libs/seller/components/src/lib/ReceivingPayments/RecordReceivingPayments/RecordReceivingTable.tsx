import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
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
import { SVGS } from '../../Assets';
import { AxiosResponse } from 'axios';
import { useRoute } from '@react-navigation/native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import FilterInputTextField from '../FilterInputTextField';
import moment from 'moment-timezone';
import ReactTable from '../../ReactTable';

interface RecordReceivingTableProps {}

const mockData = [
  {
    id: 1,
    paymentId: '13143n4',
    customerName: 'ramesh',
    amount: '3423',
    paymentMode: 'Online',
    invoiceCount: 12,
    docNumber: '12jh34',
    paymentDate: '2022-10-13T13:48:58+05:30',
    comment: 'djdfiu ekfnekjn fefne jfenkjf',
  },
  {
    id: 2,
    paymentId: '13143n4',
    customerName: 'ramesh',
    amount: '3423',
    paymentMode: 'Online',
    invoiceCount: 12,
    docNumber: '12jh34',
    paymentDate: '2022-10-13T13:48:58+05:30',
    comment: 'djdfiu ekfnekjn fefne jfenkjf',
  },
];

const RecordReceivingTable: React.FC<RecordReceivingTableProps> = ({}) => {
  const [data, setData] = useState([]);
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [pageNo, setPageNo] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [searchText, setSearchText] = useState('');
  const route = useRoute();

  const columns = useMemo(
    () => [
      {
        id: 'paymentId',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 16,
                }}
              >
                Payment Id
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <div
                style={{
                  marginRight: 10,
                  alignItems: 'center',
                }}
              >
                {data?.isSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </div>
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.paymentId ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'customerName',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 16,
                }}
              >
                Customer Name
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.customerName ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'amount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                display: 'flex',
                alignItems: 'center',
                marginRight: '15%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingRight: '16px',
                }}
              >
                Amount
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                marginRight: '15%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                ₹{data?.amount ?? 0}
              </div>
            </div>
          );
        },
      },
      {
        id: 'paymentMode',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 16,
                }}
              >
                Payment Mode
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.paymentMode ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoiceCount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 16,
                }}
              >
                No of Invoices
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.invoiceCount ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoiceNumber',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 16,
                }}
              >
                Invoice Number
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.docNumber ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'paymentDate',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: '16px',
                }}
              >
                Payment Date
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {moment(data?.paymentDate).format('Do MMM, YYYY') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'comment',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: '16px',
                }}
              >
                Comments
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.comment ?? '-'}
              </div>
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <>
      <View style={styles.breakLine} />
      <View style={styles.mainHeader}>
        <View style={styles.mainHeaderLeftContent}>
          <Text style={styles.mainHeaderLeftContentLabel}>
            Collected Amounts
          </Text>
        </View>
        {!false && (
          <View style={styles.mainHeaderRightContent}>
            <FilterInputTextField
              type={'docText'}
              placeholder={'Enter Invoice No'}
              getFilterInput={() => {}}
              onSearchPress={(text) => {}}
              showClose={true}
              removeCloseIcon={() => {}}
            />
            <View style={styles.mainHeaderPaginationView}>
              <Text style={styles.mainHeaderPaginationText}>
                {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
                {recordRanges.totalRecords}
              </Text>
              <TouchableOpacity onPress={() => {}} style={{ width: '12%' }}>
                <img src={SVGS.LeftArrowCircleIcon} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {}}
                style={{ marginLeft: '0.3rem', width: '12%' }}
              >
                <img src={SVGS.RightArrowCircleIcon} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
      <View style={styles.breakLine} />
      <View>
        <ReactTable
          columns={columns}
          data={mockData}
          isCustomer={false}
          navigation={() => {}}
          padding={3}
        />
      </View>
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
    justifyContent: 'space-between',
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
    paddingLeft: 14,
    marginTop: '0.5%',
  },
  mainHeaderLeftContentLabel: {
    color: '#FFFFFF',
    opacity: 1,
    fontSize: '20rem',
    lineHeight: '21rem',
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
    marginLeft: 10,
    marginRight: 14,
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

export default RecordReceivingTable;
