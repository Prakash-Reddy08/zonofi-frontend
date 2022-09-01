import React, {useEffect, useState} from 'react';
import {View, ActivityIndicator} from 'react-native';
import {Colors} from './colors';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import ZonoMoneyHeader from 'Features/ZonoMoney/ZonoMoneyHeader';
import {connect} from 'react-redux';
import {userOperations} from '../../State/Ducks/User';
import Header from './Header';
import CustomerList from './CustomerList';
import CustomersFloatingNav from './CustomersFloatingNav';
import { useNavigation, useLinkTo } from '@react-navigation/native';
import { AlertMessage } from '../../Common/Components/AlertMessage';
import { DocumentDownloader, DocumentPicker } from '../../Common/Utils';
import { paymentInvoiceOperations } from '../../State/Ducks/Invoices';
import { envConfig } from '../../Config/envConfig';
import { useAppSelector } from '../../Hooks/useReduxHook';
import { customerOperations } from '../../State/Ducks/Customers';
import { getCustomerState } from '../../State/Ducks/Customers/Operations';
import { onBoardingOperations } from '../../State/Ducks/OnBoarding';
import { FilterInputs } from '../../Common/Components/InvoiceFilter/InvoiceFilter';
import { AppliedFiltersView } from '../../Common/Components/InvoiceFilter/AppliedFiltersView';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';

const Customers = (props) => {
  const [pageNo, setPageNo] = useState(1);
  const [customerSearch, setCustomerSearch] = useState('');
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const linkTo = useLinkTo();
  const {
    workspaceId,
    getCustomerList,
    inviteViaEmail,
    getCustomerPartyAccount,
    getCustomerSearchList,
  } = props;
  const [selectedFilters, setSelectedFilters] = useState<FilterInputs>();
  const [appliedFilters, setAppliedFilters] = useState<FilterInputs>();
  const [customerGroupId, setCustomerGroupId] = useState([]);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 10);
  const customerState = useAppSelector(getCustomerState);
  const data = Object.values(customerState?.data);
  const customerList = data.slice(
    startRecord - 1,
    Math.ceil(endRecord / 10) * 10,
  );
  const searchList =
    customerState.searchedCustomer &&
    Object.values(customerState?.searchedCustomer);
  const customerFilterInfo = customerState.customerFilterInfo;

  useEffect(() => {
    !(customerGroupId?.length > 0) && buildData();
  }, [pageNo]);

  useEffect(() => {
    customerSearch?.length >= 3 &&
      buildSearchData({workspaceId: workspaceId, searchKey: customerSearch});
  }, [customerSearch]);

  useEffect(() => {
    if (customerGroupId?.length > 0) {
      setPageNo(1);
      setStartRecord(customerState?.customerFilterInfo?.startRecord ?? 0);
      setEndRecord(customerState?.customerFilterInfo?.endRecord ?? 0);
      setTotalCount(customerState?.customerFilterInfo?.totalCount ?? 0);
    } else {
      setPageNo(1);
      setEndRecord(
        customerState?.totalCount > 9 ? 10 : customerState?.totalCount ?? 0,
      );
      setTotalCount(customerState?.totalCount ?? 0);
    }
  }, [customerFilterInfo]);

  const buildData = async () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 10,
    };
    const response = await getCustomerList(payloadObj);
    if (response) {
      setIsLoading(false);
      setStartRecord(response?.startRecord);
      setEndRecord(response?.endRecord);
      setTotalCount(response?.totalCount);
    }
  };

  const buildSearchData = async payloadObj => {
    setIsLoading(true);
    const response = await getCustomerSearchList(payloadObj);
    if (response) {
      setIsLoading(false);
    }
  };

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const navigateToCustomerImports = () => {
    //@ts-ignore
    navigation.navigate('imports', {
      taskType: 'DistributorMaster',
    });
  };

  const navigateToCustomerHelpSection = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{name: 'invites'}],
    });
    //@ts-ignore
    navigation.navigate('invites', {screen: 'helpCustomer'});
  };

  const onAddCustomerClick = () => {
    linkTo(`/admin/invites/addcustomers?pageNo=${pageNo}`);
  };

  const handleCustomerUpload = async () => {
    const fileUploadResult = await pickCustomersDocuments();
    if (fileUploadResult.type !== 'fail') {
      await props.uploadCustomers(
        {
          files: fileUploadResult.output,
          onSuccess: () => {},
        },
        'Customer',
      );
    } else {
      AlertMessage('Customer Upload Issue', 'Please upload csv file only');
    }
  };

  const pickCustomersDocuments = async () => {
    let result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
      mapper: [],
    });
    return result;
  };

  const downloadFile = () => {
    const publicLink = envConfig.getConfigValue('S3_BUCKET_PUBLIC');
    DocumentDownloader.downloadFile(
      `${publicLink}${'assets/templates/customerUpload.csv'}`,
      'SampleCustomerUploadFile.csv',
    );
  };

  const getCustomerData = async (id: string) => {
    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      workspaceId: workspaceId,
      inviteId: id,
      dates: ledgerDate,
    };

    getCustomerPartyAccount(payloadObj);
  };

  const appliedFilterState = (filters: FilterInputs) => {
    const state = filters?.routes?.length > 0;
    return state;
  };

  useEffect(() => {
    if (appliedFilters) {
      async function fetchData(customerGroupId: string[]) {
        const response = await getCustomerSearchList({
          workspaceId: workspaceId,
          customerGroupIds: customerGroupId,
        });
        if (response?.payload) {
          setIsLoading(false);
        }
      }
      const Ids = appliedFilters?.routes?.map((x) => {
        return x.id;
      });
      setIsLoading(true);
      fetchData(Ids);
      setPageNo(1);
      setCustomerGroupId(Ids);
    }
  }, [appliedFilters]);

  return (
    <LinearGradient
      colors={[Colors.zonoPrimaryDark, Colors.zonoBlack]}
      start={{y: 0.0, x: 0.0}}
      end={{y: 1.0, x: 0.0}}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}>
      <View style={styles.header}>
        <ZonoMoneyHeader />
        <Header
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          totalRecords={totalCount}
          endRecord={endRecord}
          startRecord={startRecord}
          lastPage={lastPage}
          pageNo={pageNo}
          screenName={'list'}
          customerSearch={customerSearch}
          setCustomerSearch={setCustomerSearch}
          setSelectedFilters={setSelectedFilters}
          workspaceId={workspaceId}
          appliedFilters={appliedFilters}
        />
      </View>
      {isLoading && (
        <ActivityIndicator
          color={Colors.zonoDarkGrey}
          size={'large'}
          style={{
            height: '9.25vh',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      )}
      <View
        style={{
          display: isLoading ? 'none' : 'flex',
          height: '91%',
          width: '100%',
        }}>
        {selectedFilters && (
          <View style={styles.filterView}>
            <AppliedFiltersView
              setAppliedFilters={setAppliedFilters}
              selectedFilters={selectedFilters}
            />
          </View>
        )}
        <View
          style={[
            styles.detailsContainer,
            { height: appliedFilterState(appliedFilters) ? '95%' : '100%' },
          ]}>
          <CustomerList
            customersList={
              customerSearch?.length >= 3 || customerGroupId.length > 0
                ? searchList
                : customerList
            }
            pageNo={pageNo}
            inviteViaEmail={inviteViaEmail}
            getCustomer={getCustomerData}
            getCustomerList={getCustomerList}
          />
        </View>
        {customerList?.length > 0 && (
          <CustomersFloatingNav
            navigateToImports={navigateToCustomerImports}
            onAddCustomerClick={onAddCustomerClick}
            handleCustomerUpload={handleCustomerUpload}
            downloadFile={downloadFile}
            navigateToCustomerHelpSection={navigateToCustomerHelpSection}
          />
        )}
      </View>
      )
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    width: '100%',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    //getCustomers: customerOperations.getCustomerState(state),
    workspaceId,
  };
};

const mapDispatchToProps = {
  getCustomerList: customerOperations.getCustomerList,
  getCustomerSearchList: customerOperations.getCustomerSearchList,
  getCustomerPartyAccount: customerOperations.getCustomerPartyAccount,
  uploadCustomers: paymentInvoiceOperations.uploadCSVFile,
  inviteViaEmail: onBoardingOperations.InviteViaEmail,
};
export default connect(mapStateToProps, mapDispatchToProps)(Customers);
