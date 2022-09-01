import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomerTabs from '../CustomerTabs/CustomerTabs';
import Header from '../Header';
import CustomersListView from '../CustomerDetails/CustomersListView';
import Details from '../CustomerDetails/Details';
import LedgerDetails from './customerDetails';
import { userOperations } from '../../../State/Ducks/User';
import { connect } from 'react-redux';
import { customerOperations } from '../../../State/Ducks/Customers';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import moment from 'moment-timezone';
import _ from 'lodash';
import { getCustomerState } from '../../../State/Ducks/Customers/customersSlice';
import DocumentDownloaderWeb from '../../../Common/Utils/Documents/DocumentDownloader/DocumentDownloader.web';

const Ledger = (props) => {
  const {
    workspaceId,
    getCustomerPartyAccount,
    getLedgerTableList,
    downloadLedger,
  } = props;

  const customerState = useAppSelector(getCustomerState);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [summaryLoader, setSummaryLoader] = useState(false);
  const [tableLoader, setTableLoader] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('null');
  const [pagination, setPagination] = useState({
    pageNo: 1,
    startRecord: 0,
    endRecord: 0,
    totalCount: 0,
  });

  const lastPage = Math.ceil(pagination.totalCount / 10);
  let filterKey =
    selectedFilter && selectedFilter !== 'All' && selectedFilter !== 'null'
      ? JSON.stringify({
          transactionType: [selectedFilter],
        })
      : '';
  let searchKey = customerState?.ledgerSearchFilterInputs?.searchKey
    ? customerState?.ledgerSearchFilterInputs?.searchKey
    : '';

  const onNextPage = () => {
    if (pagination.pageNo < pagination.totalCount / lastPage) {
      setPagination({
        ...pagination,
        pageNo: pagination.pageNo + 1,
      });
    }
  };

  const onPreviousPage = () => {
    if (pagination.pageNo > 1) {
      setPagination({
        ...pagination,
        pageNo: pagination.pageNo - 1,
      });
    }
  };

  useEffect(() => {
    if (selectedFilter) {
      setTableLoader(true);
      let text =
        selectedFilter && selectedFilter !== 'All' && selectedFilter !== 'null'
          ? JSON.stringify({
              transactionType: [selectedFilter],
            })
          : '';

      let ledgerObj = searchKey
        ? {
            sellerWorkspaceId: workspaceId,
            inviteId: customerState.inviteId,
            startDate: '2022-04-01 00:00:00',
            endDate: `${moment().format('YYYY-MM-DD')} 23:59:59`,
            searchKey: searchKey,
            filter: text,
            pageNo: pagination.pageNo,
            pageSize: 10,
          }
        : {
            sellerWorkspaceId: workspaceId,
            inviteId: customerState.inviteId,
            startDate: `${customerState?.ledgerSearchFilterInputs?.startDate} 00:00:00`,
            endDate: `${customerState?.ledgerSearchFilterInputs?.endDate} 23:59:59`,
            searchKey: searchKey,
            filter: text,
            pageNo: pagination.pageNo,
            pageSize: 10,
          };
      console.log(ledgerObj, 'object printi');
      getLedgerTable(ledgerObj);
    }
  }, [
    selectedFilter,
    customerState?.ledgerSearchFilterInputs?.startDate,
    customerState?.ledgerSearchFilterInputs?.searchKey,
    pagination.pageNo,
  ]);

  const getLedgerSummary = async () => {
    setSummaryLoader(true);

    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const response = await getCustomerPartyAccount({
      workspaceId: workspaceId,
      inviteId: customerState.inviteId,
      dates: ledgerDate,
    });

    if (response) {
      setSummaryLoader(false);
    } else {
      setSummaryLoader(false);
    }
  };

  const getLedgerTable = async (ledgerObj) => {
    setTableLoader(true);

    const response = await getLedgerTableList(ledgerObj);

    if (response) {
      setTableLoader(false);
      setPagination({
        ...pagination,
        startRecord: response.startRecord,
        endRecord: response.endRecord,
        totalCount: response.totalPartyAccountBook,
      });
    } else {
      setTableLoader(false);
    }
  };

  useEffect(() => {
    setSummaryLoader(true);
    getLedgerSummary();
  }, [
    customerState?.ledgerSearchFilterInputs?.type,
    customerState?.ledgerSearchFilterInputs?.searchKey,
  ]);

  const downloadLedgerPdf = async () => {
    let obj = {
      sellerWorkspaceId: workspaceId,
      inviteId: customerState.inviteId,
      startDate: `${customerState?.ledgerSearchFilterInputs?.startDate} 00:00:00`,
      endDate: `${customerState?.ledgerSearchFilterInputs?.endDate} 23:59:59`,
      searchKey: searchKey,
      filter: filterKey,
      pageNo: pagination.pageNo ?? 1,
      pageSize: 10,
    };
    setPdfDownloading(true);
    const response = await downloadLedger(obj);
    DocumentDownloaderWeb.downloadPdf(response.data, `${workspaceId}.pdf`);
    setPdfDownloading(false);
  };

  return (
    <View style={styles.ledgerContainer}>
      <View style={styles.header}>
        <Header screenName={'ledger'} />
      </View>
      <View style={styles.customerDetails}>
        <View style={styles.customerListStyle}>
          <CustomersListView />
        </View>

        <View style={styles.detailsStyle}>
          <Details />
          <View
            style={{
              width: '100%',
              overflow: 'hidden',
              height: '82%',
            }}>
            <View style={styles.header}>
              <CustomerTabs
                onNextPage={onNextPage}
                onPreviousPage={onPreviousPage}
                pagination={pagination}
                lastPage={lastPage}
                downloadLedgerPdf={downloadLedgerPdf}
                pdfDownloading={pdfDownloading}
                setSelectedFilter={setSelectedFilter}
                setPagination={setPagination}
              />
            </View>
            <View style={styles.horizontalLine} />
            {!summaryLoader ? (
              <LedgerDetails
                selectedFilter={selectedFilter}
                tableLoader={tableLoader}
                searchKey={searchKey}
              />
            ) : (
              <View style={{ marginTop: '21%' }}>
                <ActivityIndicator size="large" color="#fff" {...props} />
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  ledgerContainer: {
    width: '100%',
    overflow: 'auto',
    height: '100%',
  },
  customerDetails: {
    width: '100%',
    height: '91%',
    display: 'flex',
    flexDirection: 'row',
  },
  customerListStyle: {
    width: '22%',
    height: '100%',
    display: 'flex',
  },
  detailsStyle: {
    width: '78%',
    height: '100%',
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
  },
  horizontalLine: {
    height: 2,
    backgroundColor: '#292933',
    marginBottom: 20,
  },
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '85%',
    paddingBottom: 10,
  },
});

const mapStateToProps = (state) => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';

  return {
    workspaceId,
    getCustomers: customerOperations.getCustomerState(state),
  };
};

const mapDispatchToProps = {
  getLedgerTableList: customerOperations.getLedgerTableList,
  getCustomerPartyAccount: customerOperations.getCustomerPartyAccount,
  downloadLedger: customerOperations.downloadLedger,
};
export default connect(mapStateToProps, mapDispatchToProps)(Ledger);
