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
import FilterInputTextField from './FilterInputTextField';

interface PaymentsInvoicesTableProps {
  id: string;
  workspaceId: string;
  getPaymentInvoiceRecords: (
    payload: PaymentInvoicesPayloadProps
  ) => Promise<AxiosResponse<PaymentInvoices>>;
  selectedIds: string[];
  setSelectedIds: (value: React.SetStateAction<string[]>) => void;
  setSelectedInvoices: (
    value: React.SetStateAction<PaymentsInvoicesEntity[]>
  ) => void;
  invoicesWithDetail: InvoicesEntity[];
  amountPaid: number;
  isChequeMode: boolean;
}

const PaymentsInvoicesTable: React.FC<PaymentsInvoicesTableProps> = ({
  id,
  workspaceId,
  getPaymentInvoiceRecords,
  selectedIds,
  setSelectedIds,
  amountPaid,
  isChequeMode,
  invoicesWithDetail,
}) => {
  const MemomizedColumns = useMemo(() => Columns(id), []);
  const [data, setData] = useState([]);
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [pageNo, setPageNo] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [searchText, setSearchText] = useState('');
  const [totalAmountToBeSettled, setTotalAmountToBeSettled] =
    useState(amountPaid);
  const [settledInvoices, setSettledInvoices] = useState([]);

  const { getTableProps, headerGroups, rows, prepareRow } = useTable({
    columns: MemomizedColumns,
    data: data,
  });
  const route = useRoute();

  const [showClose, setShowClose] = useState(false);

  useEffect(() => {
    getDataFromServer();
  }, [pageNo, searchText, route]);

  useEffect(() => {
    performSettlement();
  }, [amountPaid]);

  useEffect(() => {
    if (settledInvoices.length === 0 && !id) {
      getDataFromServer();
    }
  }, [settledInvoices]);

  useEffect(() => {
    if (invoicesWithDetail?.length > 0) {
      getDataFromServer(true);
    }
  }, [invoicesWithDetail]);

  const getDataFromServer = async (syncWithExistingInvoices?: any) => {
    let requestObject: PaymentInvoicesPayloadProps = {
      pageNo: pageNo,
      pageSize: 20,
      workspaceId: workspaceId,
      inviteId: (route.params as any).inviteId ?? '',
      invoiceStatus: 'UD',
      searchKey: searchText,
      sortDirection: 'ASC',
      sortBy: 'dueDate',
    };
    let paidInvoices =
      invoicesWithDetail && syncWithExistingInvoices
        ? invoicesWithDetail.map((i) => {
            i.isSelected = true;
            return i;
          })
        : [];
    const dataFromServer = await getPaymentInvoiceRecords(requestObject);
    let unPaidInvoices = (dataFromServer.data.invoices as any[]).filter(
      (i) => !paidInvoices.some((pi) => pi.docNumber === i.docNumber)
    );
    let dataCopy = [...paidInvoices, ...unPaidInvoices].map((d) => ({
      ...d,
      isSelected: !syncWithExistingInvoices
        ? selectedIds.includes(d?.id)
        : d.isSelected,
      pendingAmount: (+d?.invoiceAmount - +d?.paidAmount).toString(),
    }));
    setData(dataCopy);
    setRecordRanges({
      startRecord: dataFromServer.data.startRecord,
      endRecord: dataFromServer.data.endRecord,
      totalRecords: dataFromServer.data.totalInvoices,
    });
  };

  const onDeselectAll = () => {
    setSelectedIds([]);
    setSettledInvoices([]);
    setTotalAmountToBeSettled(amountPaid);
  };

  const onSelectAll = () => {
    performSettlement();
  };

  const performSettlement = () => {
    let tempData = _.clone(data);
    tempData = tempData.map((td) => {
      td.isSelected = false;
      td.amountCleared = td.amountCleared ? +td.amountCleared : 0;
      td.pendingAmount = +td.pendingAmount + +td.amountCleared;
      td.paidAmount = +td.paidAmount - +td.amountCleared;
      td.amountCleared = 0;
      return td;
    });
    let tempSettledData = _.clone(settledInvoices);
    let tempSelectedIds = _.clone(selectedIds);
    tempSelectedIds = [];
    let amountToBeSettle = amountPaid;
    setTotalAmountToBeSettled(amountPaid);
    let selectedIdsToRemove = [];
    for (let index = 0; index < tempSettledData.length; index++) {
      const d = tempSettledData[index];
      d.amountPending = +d.amountPending + +d.amountCleared;
      d.amountCleared = 0;
      let tempRow = tempData.find(
        (td: PaymentsInvoicesEntity) => td.id === d.id
      );

      if (amountToBeSettle > 0) {
        let pendingAmount = +tempRow.invoiceAmount - +tempRow.paidAmount;
        if (amountToBeSettle >= pendingAmount) {
          d.pendingAmount = '0';
          tempRow.pendingAmount = '0';
          amountToBeSettle -= pendingAmount;
        } else {
          d.pendingAmount = (pendingAmount - amountToBeSettle).toString();
          tempRow.pendingAmount = (pendingAmount - amountToBeSettle).toString();
          amountToBeSettle = 0;
        }
        d.isSelected = true;
        tempRow.isSelected = true;
      } else {
        tempRow.isSelected = false;
        tempRow.pendingAmount = (
          +tempRow.invoiceAmount - +tempRow.paidAmount
        ).toString();
        selectedIdsToRemove.push(tempRow.id);
      }
    }
    tempSettledData = tempSettledData.filter(
      (ts) => selectedIdsToRemove.findIndex((si) => ts.id !== si) === -1
    );
    tempSelectedIds = tempSelectedIds.filter(
      (ts) => selectedIdsToRemove.findIndex((si) => ts !== si) === -1
    );

    let notYetSettled = tempData.filter(
      (t) => tempSelectedIds.findIndex((s) => s === t.id) === -1
    );
    for (let index = 0; index < notYetSettled.length; index++) {
      const d = notYetSettled[index];
      if (amountToBeSettle > 0) {
        let pendingAmount = +d.pendingAmount;
        if (amountToBeSettle >= pendingAmount) {
          d.pendingAmount = '0';
          amountToBeSettle -= pendingAmount;
        } else {
          d.pendingAmount = (pendingAmount - amountToBeSettle).toString();
          amountToBeSettle = 0;
        }
        d.isSelected = true;
        tempSelectedIds.push(d.id);
        tempSettledData.push(d);
      }
    }
    setData(tempData);
    setSettledInvoices(tempSettledData);
    setSelectedIds(
      tempSettledData.map((ts) => {
        return ts.id;
      })
    );
    setTotalAmountToBeSettled(amountToBeSettle);
  };

  const previosPage = () => {
    if (pageNo > 1) {
      setPageNo(pageNo - 1);
    }
  };

  const nextPage = () => {
    if (pageNo < recordRanges.totalRecords / pageLimit) {
      setPageNo(pageNo + 1);
    }
  };

  const onSelectionChange = (id: string) => {
    let tempData = _.clone(data);
    let tempRow = tempData.find((d: PaymentsInvoicesEntity) => d.id === id);
    let tempSelectedIds = _.clone(selectedIds);
    let tempSettledInvoices = _.clone(settledInvoices);
    if (totalAmountToBeSettled || tempRow.isSelected) {
      tempRow.isSelected = !tempRow.isSelected;
      if (tempRow.isSelected) {
        let pendingAmount = +tempRow.invoiceAmount - +tempRow.paidAmount;
        if (totalAmountToBeSettled >= pendingAmount) {
          tempRow.pendingAmount = '0';
          setTotalAmountToBeSettled(
            totalAmountToBeSettled - +tempRow.paidAmount
          );
        } else {
          tempRow.pendingAmount = (
            pendingAmount - totalAmountToBeSettled
          ).toString();
          setTotalAmountToBeSettled(0);
        }

        tempSelectedIds.push(tempRow.id);
        tempSettledInvoices.push(tempRow);
      } else {
        tempSelectedIds = tempSelectedIds.filter((d) => d !== tempRow.id);
        tempSettledInvoices = tempSettledInvoices.filter(
          (d) => d.id !== tempRow.id
        );
        setTotalAmountToBeSettled(
          totalAmountToBeSettled +
            (+tempRow.invoiceAmount -
              +tempRow.paidAmount -
              +tempRow.pendingAmount)
        );
        tempRow.pendingAmount = (
          +tempRow.invoiceAmount - +tempRow.paidAmount
        ).toString();
      }
    }
    setSettledInvoices(tempSettledInvoices);
    setSelectedIds(
      tempSettledInvoices.map((ts) => {
        return ts.id;
      })
    );
    setData(tempData);
  };

  const handleSearchEvent = (text) => {
    setSearchText(text);
    text?.length > 0 ? setShowClose(true) : setShowClose(false);
  };

  const removeCloseIcon = () => {
    setShowClose(false);
    setSearchText('');
  };

  return (
    <>
      <View style={styles.breakLine} />
      <View style={styles.mainHeader}>
        <View
          style={[
            id
              ? styles.maiHeaderLeftContentViewWidth
              : styles.maiHeaderLeftContentWidth,
            styles.mainHeaderLeftContent,
          ]}
        >
          <Text style={styles.mainHeaderLeftContentLabel}>
            {id ? 'Paid Invoices' : 'Settle Invoices with this payment'}
          </Text>
          {!id && (
            <Text style={styles.mainHeaderLeftContentDynamicLabel}>
              {selectedIds.length} Invoices Selected
            </Text>
          )}
        </View>
        <View style={styles.mainHeaderRightContent}>
          {!id && (
            <Text
              onPress={
                settledInvoices.length === 0 && amountPaid
                  ? onSelectAll
                  : onDeselectAll
              }
              style={styles.mainHeaderRightContentLabel}
            >
              {settledInvoices.length === 0 && amountPaid
                ? 'Select'
                : 'Deselect'}{' '}
              All
            </Text>
          )}
          {!id && (
            <FilterInputTextField
              type={'docText'}
              placeholder={'Enter Invoice No'}
              getFilterInput={() => {}}
              onSearchPress={(text) => {
                handleSearchEvent(text);
              }}
              showClose={showClose}
              removeCloseIcon={removeCloseIcon}
            />
          )}
        </View>
        {!id && (
          <View style={styles.mainHeaderPaginationView}>
            <Text style={styles.mainHeaderPaginationText}>
              {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
              {recordRanges.totalRecords}
            </Text>

            <TouchableOpacity onPress={previosPage} style={{ width: '12%' }}>
              <img src={leftArrowCircleIcon} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={nextPage}
              style={{ marginLeft: '0.3rem', width: '12%' }}
            >
              <img src={rightArrowCircleIcon} />
            </TouchableOpacity>
          </View>
        )}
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
                        onClick={() => {
                          onSelectionChange(row.original.id);
                        }}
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
