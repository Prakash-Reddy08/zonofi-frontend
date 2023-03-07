import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from './colors';
import LinearGradient from 'react-native-linear-gradient';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import ZonoMoneyHeader from '../ZonoMoney/ZonoMoneyHeader';
import { connect } from 'react-redux';
import {
  // userOperations,
  paymentInvoiceOperations,
  useAppSelector,
  customerOperations,
  getCustomerState,
  onBoardingOperations,
  dispatch,
  clearSelectedCustomers,
  store,
} from '@zonofi/seller-store';
import Header from './Header';
import CustomerList from './CustomerList';
import CustomersFloatingNav from './CustomersFloatingNav';
import { useNavigation, useLinkTo } from '@react-navigation/native';
import { AlertMessage } from '../AlertMessage';
import {
  getPrincipalWorkspaceDetails,
  useLazyGetCustomerSearchRecordsQuery,
  useGetCustomerInvoicesMutation,
  
} from '@zonofi/seller-rtk-store'
import {
  DocumentDownloader,
  DocumentPickerWeb as DocumentPicker,
} from '@zonofi/seller-helpers';
import { envConfig } from '@zonofi/seller-helpers';
import { FilterInputs, AppliedFiltersView } from '../InvoiceFilter';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import {
  ReminderMethodModal,
  ReminderFrequencyModal,
  ReminderTimeModal,
  ReminderConfirmModal,
  ReminderSuccessModal,
  ReminderHeader,
  SendTemplateModal,
} from './Reminders';

const Customers = (props) => {
  const [pageNo, setPageNo] = useState(1);
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const linkTo = useLinkTo();
  const {
    // workspaceId,
    getCustomerList,
    getOutstandingCustomerList,
    inviteViaEmail,
    
    getCustomerPartyAccount,
    getCustomerSearchList,
    createCustomerReminder,
    sendSMSToCustomers,
    removeCustomerReminder,
    getReminders,
    getCustomerSMSTemplate,
  } = props;
  const [selectedFilters, setSelectedFilters] = useState<FilterInputs>();
  const [appliedFilters, setAppliedFilters] = useState<FilterInputs>();
  const [customerGroupId, setCustomerGroupId] = useState([]);
  const [customerCode, setCustomerCode] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [customerIds, setCustomerIds] = useState([]);
  const [outstandingAmount, setOutstandingAmount] = useState('');
  const [outstandingAmountOperator, setOutstandingAmountOperator] =
    useState('');
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails).customerId;  
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 20);
  const customerState = useAppSelector(() => getCustomerState(store.getState()));
  const isAllCustomersTab = customerState?.isAllCustomersTab;
  const data = Object.values(customerState?.data);
  const outstandingData = customerState?.outStandingCustomers;
  const reminderPayload = customerState?.reminderPayload;
  const customerList = data.slice(
    startRecord - 1,
    Math.ceil(endRecord / 20) * 20
  );
  const searchList =
    customerState.searchedCustomer &&
    Object.values(customerState?.searchedCustomer);
  const customerFilterInfo = customerState.customerFilterInfo;
  const [isSendReminder, setIsSendReminder] = useState(false);
  const [showReminderMethod, setShowReminderMethod] = useState(false);
  const [showReminderFrequency, setShowReminderFrequency] = useState(false);
  const [showReminderTime, setShowReminderTime] = useState(false);
  const [showReminderConfirm, setShowReminderConfirm] = useState(false);
  const [showReminderSuccess, setShowReminderSuccess] = useState(false);
  const [isManageReminders, setIsManageReminders] = useState(false);
  const [isSendSMS, setIsSendSMS] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [isTemplateLoading, setIsTemplateLoading] = useState(false);
  const [templateBody, setTemplatebody] = useState('');
  const [showSearchedCustomers, setShowSearchedCustomers] = useState(false);
  const [fetchCustomersList, customersListRes] =  useLazyGetCustomerSearchRecordsQuery()

  useEffect(() => {
    isAllCustomersTab
      ? showSearchedCustomers
        ? buildSearchData()
        : buildData()
      : buildOutstandingCustomerData();
  }, [
    pageNo,
    isAllCustomersTab,
    workspaceId,
    customerGroupId,
    customerIds,
    mobileNumber,
    customerCode,
    outstandingAmountOperator,
    outstandingAmount,
  ]);

  useEffect(() => {
    if (showSearchedCustomers) {
      setPageNo(1);
      setStartRecord(customerState?.customerFilterInfo?.startRecord ?? 0);
      setEndRecord(customerState?.customerFilterInfo?.endRecord ?? 0);
      setTotalCount(customerState?.customerFilterInfo?.totalCount ?? 0);
    } else {
      setPageNo(1);
      setEndRecord(
        customerState?.totalCount > 19 ? 20 : customerState?.totalCount ?? 0
      );
      setTotalCount(customerState?.totalCount ?? 0);
    }
  }, [customerFilterInfo]);

  const buildData = async () => {
    const payloadObj = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
    };
    await fetchCustomersList(payloadObj);
    if (customersListRes?.data) {
      setStartRecord(customersListRes?.data?.startRecord);
      setEndRecord(customersListRes?.data?.endRecord);
      setTotalCount(customersListRes?.data?.totalCount);
    }
  };


  console.log('customers27', customersListRes)
  const buildOutstandingCustomerData = async () => {
    setIsLoading(true);
    let payloadObj: any = {
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
      includeOverDue: true,
      includeLastPayment: true,
      includeDueInvoice: true,
      status: 'D',
    };
    if (customerGroupId?.length > 0) {
      payloadObj = { ...payloadObj, customerGroupIds: customerGroupId };
    }
    if (customerIds?.length > 0) {
      payloadObj = { ...payloadObj, inviteIds: customerIds };
    }
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, mobileNumber: mobileNumber };
    }
    if (outstandingAmount?.length > 0) {
      payloadObj = { ...payloadObj, outstandingAmount: outstandingAmount };
    }
    if (outstandingAmountOperator?.length > 0) {
      payloadObj = {
        ...payloadObj,
        outstandingAmountOperator: outstandingAmountOperator,
      };
    }
    const response = await getOutstandingCustomerList(payloadObj);
    if (response) {
      setIsLoading(false);
      setStartRecord(response?.startRecord);
      setEndRecord(response?.endRecord);
      pageNo === 1 && setTotalCount(response?.totalRecords);
    }
  };

  const buildSearchData = async () => {
    setIsLoading(true);
    let payloadObj: any = {
      workspaceId: workspaceId,
    };
    if (customerGroupId?.length > 0) {
      payloadObj = { ...payloadObj, customerGroupIds: customerGroupId };
    }
    if (customerIds?.length > 0) {
      payloadObj = { ...payloadObj, inviteIds: customerIds };
    }
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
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
      routes: [{ name: 'invites' }],
    });
    //@ts-ignore
    navigation.navigate('invites', { screen: 'helpCustomer' });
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
        'Customer'
      );
    } else {
      AlertMessage('Customer Upload Issue', 'Please upload csv file only');
    }
  };

  const pickCustomersDocuments = async () => {
    const result = await DocumentPicker.getCSVDocumentAsync({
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
      'SampleCustomerUploadFile.csv'
    );
  };

  const getCustomerData = async (id: string) => {
    const ledgerDate = {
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
    const state =
      !_.isNil(filters) &&
      (!_.isEmpty(filters.customerCode) ||
        !_.isEmpty(filters.mobileNumber) ||
        filters.customers.length > 0 ||
        filters.routes.length > 0 ||
        parseFloat(filters.pendingAmount.value) > 0);
    return state;
  };

  useEffect(() => {
    if (appliedFilters) {
      const customerCode = !_.isEmpty(appliedFilters?.customerCode)
        ? appliedFilters?.customerCode
        : '';
      const mobileNumber = !_.isEmpty(appliedFilters?.mobileNumber)
        ? appliedFilters?.mobileNumber
        : '';
      const customerIds = appliedFilters?.customers?.map((x) => {
        return x.id;
      });
      const customerGroupId = appliedFilters?.routes?.map((x) => {
        return x.id;
      });
      const outstandingAmount =
        appliedFilters?.pendingAmount?.value === '0' &&
        appliedFilters?.pendingAmount?.key === 'lt'
          ? ''
          : appliedFilters?.pendingAmount?.value;
      const outstandingAmountOperator =
        appliedFilters?.pendingAmount?.value === '0' &&
        appliedFilters?.pendingAmount?.key === 'lt'
          ? ''
          : appliedFilters?.pendingAmount?.key;
      setIsLoading(true);
      setPageNo(1);
      setCustomerGroupId(customerGroupId);
      setCustomerIds(customerIds);
      setCustomerCode(customerCode);
      setMobileNumber(mobileNumber);
      setOutstandingAmount(outstandingAmount);
      setOutstandingAmountOperator(outstandingAmountOperator);
      setShowSearchedCustomers(
        customerGroupId?.length > 0 ||
          customerIds?.length > 0 ||
          mobileNumber?.length > 0 ||
          customerCode?.length > 0
      );
    }
  }, [appliedFilters]);

  const createReminder = async (payloadObject) => {
    const response = await createCustomerReminder(payloadObject);
    if (response?.statusCode === 200) {
      setShowReminderSuccess(true);
    }
  };

  const deleteReminder = async () => {
    const ids = reminderPayload?.inviteIds?.map((x) => x.inviteId);
    const payloadObj = {
      workspaceId: workspaceId,
      inviteId: ids,
    };
    const response = await removeCustomerReminder(payloadObj);
    if (response?.statusCode === 200) {
      buildReminderData();
    }
  };

  const buildReminderData = async () => {
    const payloadObj = { workspaceId: workspaceId };
    const response = await getReminders(payloadObj);
  };

  const sendSMS = async () => {
    const inviteIds = customerState?.reminderPayload?.inviteIds?.map(
      (x) => x.inviteId
    );
    const payload = {
      workspaceId,
      inviteIds,
      communicationType: 'SMS',
    };
    const response = await sendSMSToCustomers(payload);
    if (response?.statusCode === 200) {
      dispatch(clearSelectedCustomers());
      AlertMessage('Success', 'SMS sent Successfully', true);
    }
  };

  const getSMSTemplate = async () => {
    setIsTemplateLoading(true);
    const inviteIds = customerState?.reminderPayload?.inviteIds?.map(
      (x) => x.inviteId
    );
    const payload = {
      workspaceId,
      inviteId: [inviteIds[0]],
      communicationType: 'SMS',
    };
    const response = await getCustomerSMSTemplate(payload);
    if (response?.statusCode === 200) {
      setTemplatebody(response?.body ?? '');
      setIsTemplateLoading(false);
    }
  };

  return (
    <>
      <LinearGradient
        colors={[Colors.zonoPrimaryDark, Colors.zonoBlack]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          width: '100%',
          overflow: 'hidden',
          height: '100%',
        }}
      >
        {!isManageReminders ? (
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
              setPageNo={setPageNo}
              screenName={'list'}
              setSelectedFilters={setSelectedFilters}
              workspaceId={workspaceId}
              appliedFilters={appliedFilters}
              isAllCustomersTab={isAllCustomersTab}
              isSendReminder={isSendReminder}
              setIsSendReminder={setIsSendReminder}
              setShowReminderMethod={setShowReminderMethod}
              isSendSMS={isSendSMS}
              setIsSendSMS={setIsSendSMS}
              setShowTemplateModal={setShowTemplateModal}
              isDisabledNextButton={
                customerState?.reminderPayload?.inviteIds?.length <= 0
              }
            />
          </View>
        ) : (
          <ReminderHeader
            setIsManageReminders={setIsManageReminders}
            setShowReminderMethod={setShowReminderMethod}
            deleteReminder={deleteReminder}
          />
        )}
        {customersListRes?.isLoading && (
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
            display: customersListRes?.isLoading ? 'none' : 'flex',
            height: '91%',
            width: '100%',
          }}
        >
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
            ]}
          >
            <CustomerList
              customersList={
                showSearchedCustomers
                  ? isAllCustomersTab
                    ? searchList
                    : outstandingData
                  : isAllCustomersTab
                  ? customerList
                  : outstandingData
              }
              pageNo={pageNo}
              inviteViaEmail={inviteViaEmail}
              getCustomer={getCustomerData}
              getCustomerList={getCustomerList}
              isAllCustomersTab={isAllCustomersTab}
              isSendReminder={isSendReminder}
              isManageReminders={isManageReminders}
              setIsManageReminders={setIsManageReminders}
              setShowReminderMethod={setShowReminderMethod}
            />
          </View>
          {customerList?.length > 0 && !isManageReminders && (
            <CustomersFloatingNav
              navigateToImports={navigateToCustomerImports}
              onAddCustomerClick={onAddCustomerClick}
              handleCustomerUpload={handleCustomerUpload}
              downloadFile={downloadFile}
              navigateToCustomerHelpSection={navigateToCustomerHelpSection}
              setIsManageReminders={setIsManageReminders}
            />
          )}
        </View>
        )
      </LinearGradient>
      {showReminderMethod && (
        <ReminderMethodModal
          showReminderMethod={showReminderMethod}
          setShowReminderMethod={setShowReminderMethod}
          setShowReminderFrequency={setShowReminderFrequency}
        />
      )}
      {showReminderFrequency && (
        <ReminderFrequencyModal
          showReminderFrequency={showReminderFrequency}
          setShowReminderFrequency={setShowReminderFrequency}
          setShowReminderTime={setShowReminderTime}
        />
      )}
      {showReminderTime && (
        <ReminderTimeModal
          showReminderTime={showReminderTime}
          setShowReminderTime={setShowReminderTime}
          setShowReminderConfirm={setShowReminderConfirm}
        />
      )}
      {showReminderConfirm && (
        <ReminderConfirmModal
          showReminderConfirm={showReminderConfirm}
          setShowReminderConfirm={setShowReminderConfirm}
          setShowReminderMethod={setShowReminderMethod}
          setShowReminderFrequency={setShowReminderFrequency}
          setShowReminderTime={setShowReminderTime}
          createReminder={createReminder}
          workspaceId={workspaceId}
        />
      )}
      {showReminderSuccess && (
        <ReminderSuccessModal
          showReminderSuccess={showReminderSuccess}
          setShowReminderSuccess={setShowReminderSuccess}
          setIsManageReminders={setIsManageReminders}
          isManageReminders={isManageReminders}
          buildReminderData={buildReminderData}
        />
      )}
      {showTemplateModal && (
        <SendTemplateModal
          showTemplateModal={showTemplateModal}
          setShowTemplateModal={setShowTemplateModal}
          sendSMS={sendSMS}
          getSMSTemplate={getSMSTemplate}
          isTemplateLoading={isTemplateLoading}
          body={templateBody}
        />
      )}
    </>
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
  // const user = userOperations.getUser();
  // const workspaceId = user?.workspaceId ?? '';
  return {
    //getCustomers: customerOperations.getCustomerState(state),
    // workspaceId,
  };
};

const mapDispatchToProps = {
  getCustomerList: customerOperations.getCustomerList, //hit
  getOutstandingCustomerList: customerOperations.getOutstandingCustomerList, // hit
  getCustomerSearchList: customerOperations.getCustomerSearchList, //hit
  getCustomerPartyAccount: customerOperations.getCustomerPartyAccount, //hit
  uploadCustomers: paymentInvoiceOperations.uploadCSVFile,
  inviteViaEmail: onBoardingOperations.InviteViaEmail,
  createCustomerReminder: customerOperations.createCustomerReminder,
  sendSMSToCustomers: customerOperations.sendSMSToCustomers,
  removeCustomerReminder: customerOperations.removeCustomerReminder,
  getReminders: customerOperations.getReminders,
  getCustomerSMSTemplate: customerOperations.getCustomerSMSTemplate,
};
export default connect(mapStateToProps, mapDispatchToProps)(Customers);
