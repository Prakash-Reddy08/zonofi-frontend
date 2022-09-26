import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { DashboardColors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import TableData from '../Table/Table';
import { CollectionColumns, DepositedColumns, DueColumns } from './Data';
import moment from 'moment-timezone';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';

const TodayDetails = ({
  getPaymentsDaybookData,
  workspaceId,
  getTodayPaymentsCustomerData,
  getTodayInvoicesCustomerData,
  getInvoicesDaybookData,
  getPaymentsDaybookPDF,
  date,
  selectedId,
}) => {
  const [collectionData, setCollectionData] = useState([]);
  const [depositedData, setDepositedData] = useState([]);
  const [dueData, setDueData] = useState([]);
  const [todayPaymentCustomerData, setTodayPaymentCustomerData] = useState({});
  const [todayInvoiceCustomerData, setTodayInvoiceCustomerData] = useState({});
  const [totalRecords, setTotalRecords] = useState({
    totalPayments: 0,
    totalDeposited: 0,
    totalInvoices: 0,
  });
  const [loading, setLoading] = useState({
    paymentsLoading: false,
    invoicesLoading: false,
    depositedLoading: false,
  });
  const [title, setTitle] = useState('');

  useEffect(() => {
    getPaymentsData();
    getPaymentsCustomerData();
    getInvoicesCustomerData();
    getChequeDepositedData();
    getInvoicesData();
  }, [date]);

  const getPaymentsCustomerData = async () => {
    const payloadObj = {
      workspaceId: workspaceId,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
    };
    const response = await getTodayPaymentsCustomerData(payloadObj);
    if (response?.status === 200) {
      setTodayPaymentCustomerData({
        amount: response.data?.data?.totalAmount ?? 0,
        customers: response.data?.data?.totalCustomers ?? 0,
      });
    }
  };

  const getInvoicesCustomerData = async () => {
    const payloadObj = {
      workspaceId: workspaceId,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
    };
    const response = await getTodayInvoicesCustomerData(payloadObj);
    if (response?.status === 200) {
      setTodayInvoiceCustomerData({
        amount: response.data?.data?.totalAmount ?? 0,
        customers: response.data?.data?.totalCustomers ?? 0,
      });
    }
  };

  const getPaymentsData = async () => {
    setLoading((loading) => ({
      ...loading,
      paymentsLoading: true,
    }));
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: 5,
      pageNo: 1,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
    };
    const response = await getPaymentsDaybookData(payloadObj);
    if (response?.status === 200) {
      setCollectionData(response?.data?.payments);
      setTotalRecords((totalRecords) => ({
        ...totalRecords,
        totalPayments: response?.data?.total,
      }));
      setLoading((loading) => ({
        ...loading,
        paymentsLoading: false,
      }));
    }
  };

  const getChequeDepositedData = async () => {
    setLoading((loading) => ({
      ...loading,
      depositedLoading: true,
    }));
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: 5,
      pageNo: 1,
      paymentMode: 'CHQ',
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
    };
    const response = await getPaymentsDaybookData(payloadObj);
    if (response?.status === 200) {
      setDepositedData(response?.data?.payments);
      setTotalRecords((totalRecords) => ({
        ...totalRecords,
        totalDeposited: response?.data?.total,
      }));
      setLoading((loading) => ({
        ...loading,
        depositedLoading: false,
      }));
    }
  };

  const getInvoicesData = async () => {
    setLoading((loading) => ({
      ...loading,
      invoicesLoading: true,
    }));
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      pageSize: 5,
      pageNo: 1,
      endDueDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDueDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
    };
    const response = await getInvoicesDaybookData(payloadObj);
    if (response?.status === 200) {
      setDueData(response?.data?.invoices);
      setTotalRecords((totalRecords) => ({
        ...totalRecords,
        totalInvoices: response?.data?.totalInvoices,
      }));
      setLoading((loading) => ({
        ...loading,
        invoicesLoading: false,
      }));
    }
  };

  const getDaybookPDF = async () => {
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      format: 'PDF',
      paymentMode: 'CHQ',
      reportType: 'DAYBOOK',
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
    };
    const response = await getPaymentsDaybookPDF(payloadObj);
    if (response?.status === 200) {
      DocumentDownloaderWeb.downloadPdf(response.data, `Daybook.pdf`);
    }
  };

  //@ts-ignore
  const updatedTitle = (text) => {
    switch (text) {
      case 'Collection':
        return selectedId === 'Select Date'
          ? `Collection on ${moment(date.startDate, 'DD/MM/YYYY').format(
              'Do MMM, YYYY'
            )}`
          : `${selectedId}'s Collection`;
      case 'Due':
        return selectedId === 'Select Date'
          ? `Due on ${moment(date.startDate, 'DD/MM/YYYY').format(
              'Do MMM, YYYY'
            )}`
          : `${selectedId}'s Due`;
      case 'Deposited':
        return selectedId === 'Select Date'
          ? `Cheques Deposited on ${moment(date.startDate, 'DD/MM/YYYY').format(
              'Do MMM, YYYY'
            )}`
          : `Cheques Deposited ${selectedId}`;
    }
  };

  const titleContainer = (title, buttonText = '') => {
    return (
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{updatedTitle(title)}</Text>
        {buttonText && (
          <TouchableOpacity
            onPress={() => getDaybookPDF()}
            style={styles.buttonStyle}
          >
            {/* {buttonText === 'Send Reminder' && (
              <SendReminder
                style={{ color: DashboardColors.zonoWhite, marginRight: 9 }}
              />
            )} */}
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const infoCards = (cardsData) => {
    return (
      <View style={styles.infoContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Amount</Text>
          <Text style={styles.cardText}>₹{cardsData.amount}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Customers</Text>
          <Text style={styles.cardText}>{cardsData.customers}</Text>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.detailsContainer}>
      <View style={styles.firstContainer}>
        <View style={styles.collectionContainer}>
          {titleContainer('Collection')}
          {infoCards(todayPaymentCustomerData)}
          <TableData
            Columns={CollectionColumns}
            data={collectionData}
            viewId={'collection'}
            total={totalRecords?.totalPayments}
            isLoading={loading?.paymentsLoading}
            date={date}
            selectedId={selectedId}
          />
        </View>
        <View style={styles.dueContainer}>
          {titleContainer('Due')}
          {infoCards(todayInvoiceCustomerData)}
          <TableData
            Columns={DueColumns}
            data={dueData}
            viewId={'due'}
            total={totalRecords?.totalInvoices}
            isLoading={loading?.invoicesLoading}
            date={date}
            selectedId={selectedId}
          />
        </View>
      </View>
      <View style={styles.secondContainer}>
        <View style={styles.depositedContainer}>
          {titleContainer('Deposited', 'Generate Slip')}
          <TableData
            Columns={DepositedColumns}
            data={depositedData}
            viewId={'deposited'}
            total={totalRecords?.totalDeposited}
            isLoading={loading?.depositedLoading}
            date={date}
            selectedId={selectedId}
          />
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  detailsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    padding: 20,
  },
  firstContainer: {
    height: '55%',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  secondContainer: {
    height: '42%',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  collectionContainer: {
    height: '100%',
    width: '48%',
    display: 'flex',
  },
  dueContainer: {
    height: '100%',
    width: '48%',
    display: 'flex',
  },
  depositedContainer: {
    height: '100%',
    width: '48%',
    display: 'flex',
  },
  titleContainer: {
    height: '40rem',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: DashboardColors.zonoPrimaryDark,
    marginBottom: 20,
  },
  title: {
    color: '#86D1FA',
    fontSize: '18rem',
    lineHeight: '21rem',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
    marginLeft: 10,
  },
  buttonStyle: {
    height: '34rem',
    width: '20%',
    borderRadius: 6,
    backgroundColor: DashboardColors.zonoMidnightSkyBackground,
    marginRight: 9,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: DashboardColors.zonoWhite,
    fontSize: '12rem',
    lineHeight: '15rem',
    fontFamily: 'Fira Sans',
  },
  infoContainer: {
    height: '74rem',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoCard: {
    height: '100%',
    width: '48%',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: DashboardColors.zonoPrimaryDark,
    borderRadius: 6,
    padding: 20,
  },
  cardTitle: {
    color: DashboardColors.zonoWhite,
    fontSize: '20rem',
    lineHeight: '21rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
  cardText: {
    color: DashboardColors.zonoWhite,
    fontSize: '20rem',
    lineHeight: '24rem',
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
  },
});

export default TodayDetails;
