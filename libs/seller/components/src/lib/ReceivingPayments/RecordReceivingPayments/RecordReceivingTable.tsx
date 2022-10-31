import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { TeamMemberPaymentsTransactionsEntity } from '@zonofi/seller-store';
import _ from 'lodash';
import { SVGS } from '../../Assets';
import { useRoute } from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import FilterInputTextField from '../FilterInputTextField';
import { getMapOfPaymentsModeCode } from '../../Dashboard/helpers';
import moment from 'moment-timezone';
import ReactTable from '../../ReactTable';

const RecordReceivingTable = ({
  data,
  setSelectState,
  selectAllCheckBoxState,
  setPaymentNarration,
  getAllIds,
}) => {
  const handleCheckBoxSelection = (selectedId) => {
    setSelectState((state) => {
      return state?.map((item) => {
        return item.value === selectedId
          ? { ...item, selected: !item.selected }
          : item;
      });
    });
  };

  const handleNarrationChange = (paymentId, narration) => {
    setPaymentNarration((state) => {
      return state?.map((item) => {
        return item.paymentTransactionId === paymentId
          ? { ...item, narration: narration }
          : item;
      });
    });
  };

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
                width: '98%',
                justifyContent: 'left',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {/* <div
                style={{
                  textAlign: 'center',
                  paddingLeft: 19,
                }}
                onClick={() => {
                  getAllIds(!selectAllCheckBoxState);
                  // setSelectAll(!selectAll);
                }}
              >
                {selectAllCheckBoxState ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </div> */}
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 10,
                }}
              >
                Payment Id
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                width: '8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
              }}
            >
              {/* <div
                style={{
                  textAlign: 'center',
                  paddingLeft: 19,
                }}
                onClick={(event) => {
                  event.stopPropagation();
                  handleCheckBoxSelection(data?.id);
                }}
              >
                {data?.isSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </div> */}
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  paddingLeft: 10,
                }}
              >
                {data?.paymentRefCode ?? '-'}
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
                width: '8rem',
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
                }}
              >
                Customer Name
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                width: '8rem',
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
                display: 'flex',
                alignItems: 'center',
                width: '8rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Amount
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '8rem',
                marginLeft: '8.3%',
                paddingBottom: 17,
                paddingTop: 17,
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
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
                width: '8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Payment Mode
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                width: '8rem',
                display: 'flex',
                alignItems: 'center',

                marginLeft: '2%',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                }}
              >
                {getMapOfPaymentsModeCode(data?.paymentMode ?? '-')}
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
                width: '8rem',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                No of Invoices
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '8rem',
                marginLeft: '7.4%',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                }}
              >
                {data?.noOfInvoices ?? '-'}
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
                width: '8rem',
                justifyContent: 'left',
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
                  paddingLeft: 19,
                }}
              >
                Invoice Number
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                width: '8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
                marginLeft: '2%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  paddingLeft: 17,
                }}
              >
                {data?.invoiceNumber ?? '-'}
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
                width: '8rem',
                justifyContent: 'left',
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
                  paddingLeft: 19,
                }}
              >
                Payment Date
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                width: '8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
                marginLeft: '2%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  paddingLeft: 17,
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
                width: '18rem',
                justifyContent: 'left',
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
                  paddingLeft: 19,
                }}
              >
                Comments
              </div>
            </div>
          );
        },
        accessor: (data: TeamMemberPaymentsTransactionsEntity) => {
          return (
            <div
              style={{
                width: '18rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: '2%',
              }}
            >
              <TextInput
                //@ts-ignore
                value={data?.narration}
                style={styles.inputValueStyle}
                underlineColorAndroid="transparent"
                onChangeText={(value) => {
                  handleNarrationChange(data?.id, value);
                }}
                //@ts-ignore
                editable={true}
              />
              <img src={SVGS.Edit} style={{ paddingLeft: 17 }} />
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
            {/* <FilterInputTextField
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
            </View> */}
          </View>
        )}
      </View>
      <View style={styles.breakLine} />
      <View style={{ height: '100%' }}>
        <ReactTable
          columns={columns}
          data={data}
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
  inputValueStyle: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    fontWeight: 500,
    color: Colors.zonoWhite,
    paddingLeft: 17,
    marginRight: 10,
  },
});

export default RecordReceivingTable;
