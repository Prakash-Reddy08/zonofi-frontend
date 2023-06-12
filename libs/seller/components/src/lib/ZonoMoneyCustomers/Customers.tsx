import React, { useContext, useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from './colors';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import ZonoMoneyHeader from '../ZonoMoney/ZonoMoneyHeader';
import Header from './Header';
import CustomerList from './CustomerList';
import CustomersFloatingNav from './CustomersFloatingNav';
import { useNavigation, useLinkTo } from '@react-navigation/native';
import { AlertMessage } from '../AlertMessage';
import {
  dispatch,
  useAppSelector,
  getCustomerState,
  getWorkspaceId,
  useLazyGetCustomerListQuery,
  useGetCustomerInvoicesMutation,
  useLazyGetCustomerListSearchQuery,
  useLazyGetCustomerPartyAccountQuery,
  useCreateCustomerReminderMutation,
  useSendSMSToCustomersMutation,
  useLazyRemoveCustomerReminderQuery,
  useLazyGetRemindersQuery,
  useLazyGetCustomerSMSTemplateQuery,
  clearSelectedCustomers,
  useUploadCSVFileMutation,
  UploadTypes,
  getAppliedFilters,
  StringInputItemOptions,
  InputItem,
  ListInputItemOptions,
  ArithmeticOperatorInputOptions,
  getOutStandingCustomers,
} from '@zonofi/seller-rtk-store';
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
import {
  downloadFile,
  getConfigValue,
  getCSVDocumentAsync,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';
import { CustomHeader } from '../CustomHeader/customHeader';
 
import CustomerSearchCard from './customerSearchCard/customerSearchCard';

const Customers = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const linkTo = useLinkTo();
  const [customerGroupId, setCustomerGroupId] = useState([]);
  const [customerCode, setCustomerCode] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [customerIds, setCustomerIds] = useState([]);
  const [outstandingAmount, setOutstandingAmount] = useState('');
  const [outstandingAmountOperator, setOutstandingAmountOperator] =
    useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 20);
  const customerState = useAppSelector(getCustomerState);
  const isAllCustomersTab = customerState?.isAllCustomersTab;
  const data = Object.values(customerState?.customers);
  const outstandingData = customerState?.outStandingCustomers;
  const reminderPayload = customerState?.reminderPayload;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isFilterApplied, setIsFilterApplied] = useState(false);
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
  const [uploadCustomers, uploadResponse] = useUploadCSVFileMutation();
  const [fetchCustomerList, customerListRes] = useLazyGetCustomerListQuery();
  const outStandingCustomers = useAppSelector(getOutStandingCustomers);
  const [fetchOutstandingCustomerList, outstandingCustomerListRes] =
    useGetCustomerInvoicesMutation();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const [fetchCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const [createCustomerReminder, customerReminderRes] =
    useCreateCustomerReminderMutation();
  const [sendSMSToCustomers, sendSMSToCustomersRes] =
    useSendSMSToCustomersMutation();
  const [removeCustomerReminder, removeCustomerReminderRes] =
    useLazyRemoveCustomerReminderQuery();
  const [fetchCustomerSMSTemplate, customerSMSTemplateRes] =
    useLazyGetCustomerSMSTemplateQuery();
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [fetchReminders] = useLazyGetRemindersQuery();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
  };

  React.useEffect(() => {
    return () => { 
      setSearchText('')
    }
  },[])

  useEffect(() => {
    isAllCustomersTab
      ? showSearchedCustomers
        ? buildSearchData()
        : buildData()
      : buildOutstandingCustomerData();
  }, [
    pageNo,
    pageSize,
    isAllCustomersTab,
    workspaceId,
    customerGroupId,
    customerIds,
    mobileNumber,
    customerCode,
    outstandingAmountOperator,
    outstandingAmount,
    appliedFilters,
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

  const handleKeyEnter = () => {
    buildData();
  };

  // const buildData = async () => {
  //   setIsLoading(true);
  //   const payloadObj = {
  //     workspaceId: workspaceId,
  //     pageNo: pageNo,
  //     pageSize: pageSize,
  //     includeWorkspaceMembers: 1,
  //     includeCustomerGroupAssignments: 1,
  //   };
  //   await fetchCustomerList(payloadObj);
  //   setIsLoading(false);
  // };

  // React.useEffect(() => {
  //   if (customerListRes?.data) {
  //     setStartRecord(customerListRes?.data?.startRecord);
  //     setEndRecord(customerListRes?.data?.endRecord);
  //     setTotalCount(customerListRes?.data?.totalCount);
  //   }
  // }, [customerListRes?.data]);

  React.useEffect(() => {
    if (outstandingCustomerListRes?.data) {
      setIsLoading(false);
      setStartRecord(outstandingCustomerListRes?.data?.startRecord);
      setEndRecord(outstandingCustomerListRes?.data?.endRecord);
      pageNo === 1 &&
        setTotalCount(outstandingCustomerListRes?.data?.totalRecords);
    }
  }, [outstandingCustomerListRes?.data]);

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
    await fetchOutstandingCustomerList(payloadObj);
  };

  const buildSearchData = async () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      searchKey: searchText,
    };
    fetchCustomerSearchList(payloadObj);
    setIsLoading(false);
  };

  React.useEffect(() => {
    buildSearchData();
  }, [searchText]);

  React.useEffect(() => {
    if (customerSearchListRes?.data) {
      setIsLoading(false);
      setStartRecord(customerSearchListRes?.data?.startRecord);
      setEndRecord(customerSearchListRes?.data?.endRecord);
      pageNo === 1 && setTotalCount(customerSearchListRes?.data?.totalCount);
    }
  }, [customerSearchListRes?.data]);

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
    //@ts-ignore
    if (fileUploadResult.type !== 'fail') {
      //@ts-ignore
      fileUploadResult.output.forEach(async (file) => {
        await uploadCustomers({
          workspaceId: workspaceId,
          records: file.data,
          fileName: file.name,
          uploadType: UploadTypes.customers,
        });
      });
    } else {
      AlertMessage('Customer Upload Issue', 'Please upload csv file only');
    }
  };

  const onSuccess = () => {
    AlertMessage('Customer Upload', 'Upload Started', true);
  };

  useEffect(() => {
    if (uploadResponse.isSuccess) {
      onSuccess();
    }
  }, [uploadResponse]);

  const pickCustomersDocuments = async () => {
    const result = await getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
      mapper: [],
    });
    return result;
  };

  const downloadSampleFile = () => {
    const publicLink = getConfigValue('S3_BUCKET_PUBLIC');
    downloadFile(
      `${publicLink}${'assets/templates/customerUpload.csv'}`,
      'SampleCustomerUploadFile.csv'
    );
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <CustomerSearchCard
        companyName={item?.companyName ?? '-'}
        customerCode={item?.distributorCode}
        mobile={item?.phone ?? '-'}
        status={item?.status ?? '-'}
        cityName={item?.cityName ?? '-'}
        isActive={item?.isActive === 1 ? true : false}
      />
    );
  };

  const getCustomerData = async (id: string) => {
    const ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: id,
      startDate: `${ledgerDate.startDate} 00:00:00`,
      endDate: `${ledgerDate.endDate} 23:59:59`,
      includeLastPayment: true,
      pageSize: 20,
      pageNo: 1,
      includeDueInvoice: true,
      includeOpeningBalance: true,
    };

    fetchCustomerPartyAccount(payloadObj);
  };

  const buildData = async () => {
    setIsLoading(true);
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
    };

    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.routes]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );
    const customerCode =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    const mobileNumber =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

    if (
      !(
        selectedRoutes?.length > 0 ||
        selectedDivisions?.length > 0 ||
        customerCode?.length > 0 ||
        mobileNumber?.length > 0
      )
    ) {
      payloadObj = {
        ...payloadObj,
        pageNo: pageNo,
        pageSize: pageSize,
      };
    }
    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
    if (searchText?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: searchText };
    }
    const response = await fetchCustomerList(payloadObj);

    if (response) {
      setIsLoading(false);
      setStartRecord(response.data?.startRecord);
      setEndRecord(response.data?.endRecord);
      setTotalCount(response.data?.totalCount);
    }
  };

  useEffect(() => {
    if (appliedFilters) {
      const customerIds: InputItem[] =
        appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.customers]
          ?.filter((x) => x.selected)
          ?.map((x) => x.id);
      const outstandingAmount =
        appliedFilters?.arithmeticOperatorInputItem &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.outstandingPayment
        ]?.value === 0 &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.outstandingPayment
        ]?.operator === 'lt'
          ? ''
          : appliedFilters?.arithmeticOperatorInputItem
          ? appliedFilters?.arithmeticOperatorInputItem[
              ArithmeticOperatorInputOptions.outstandingPayment
            ]?.value.toString()
          : '';
      const outstandingAmountOperator =
        appliedFilters?.arithmeticOperatorInputItem &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.outstandingPayment
        ]?.value === 0 &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.outstandingPayment
        ]?.operator === 'lt'
          ? ''
          : appliedFilters?.arithmeticOperatorInputItem
          ? appliedFilters?.arithmeticOperatorInputItem[
              ArithmeticOperatorInputOptions.outstandingPayment
            ]?.operator
          : '';
      setIsLoading(true);
      setPageNo(1);
      setCustomerIds(customerIds);
      setOutstandingAmount(outstandingAmount);
      setOutstandingAmountOperator(outstandingAmountOperator);
      setShowSearchedCustomers(
        customerGroupId?.length > 0 ||
          customerIds?.length > 0 ||
          mobileNumber?.length > 0 ||
          customerCode?.length > 0
      );
      setIsFilterApplied(
        customerCode?.length > 0 ||
          mobileNumber?.length > 0 ||
          customerIds?.length > 0 ||
          customerGroupId?.length > 0 ||
          outstandingAmount?.length > 0
      );
    }
  }, [appliedFilters]);

  const createReminder = async (payloadObject) => {
    await createCustomerReminder(payloadObject);
  };

  React.useEffect(() => {
    if (customerReminderRes?.data?.statusCode === 200) {
      setShowReminderSuccess(true);
    }
  }, [customerReminderRes?.data]);

  const deleteReminder = async () => {
    const ids = reminderPayload?.inviteIds?.map((x) => x.inviteId);
    const payloadObj = {
      workspaceId: workspaceId,
      inviteId: ids,
    };
    await removeCustomerReminder(payloadObj);
  };

  React.useEffect(() => {
    if (removeCustomerReminderRes?.data?.statusCode === 200) {
      buildReminderData();
    }
  }, [removeCustomerReminderRes?.data]);

  const buildReminderData = async () => {
    const payloadObj = { workspaceId: workspaceId };
    await fetchReminders(payloadObj);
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
    await sendSMSToCustomers(payload);
  };

  React.useEffect(() => {
    if (sendSMSToCustomersRes?.data?.statusCode === 200) {
      dispatch(clearSelectedCustomers);
      AlertMessage('Success', 'SMS sent Successfully', true);
    }
  }, [sendSMSToCustomersRes?.data]);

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
    await fetchCustomerSMSTemplate(payload);
  };

  React.useEffect(() => {
    if (customerSMSTemplateRes?.data?.statusCode === 200) {
      setTemplatebody(customerSMSTemplateRes?.data?.body ?? '');
      setIsTemplateLoading(false);
    }
  }, [customerSMSTemplateRes?.data]);

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {!isManageReminders ? (
        <>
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
          {/* <View
            style={{
              marginLeft: 'auto',
              marginRight: -90,
              height: 40,
            }}
          >
            <CustomerFilters
              onNextPage={onNextPage}
              onPreviousPage={onPreviousPage}
              startRecord={startRecord}
              endRecord={endRecord}
              totalRecords={totalCount}
            />
          </View> */}
        </>
      ) : (
        <ReminderHeader
          setIsManageReminders={setIsManageReminders}
          setShowReminderMethod={setShowReminderMethod}
          deleteReminder={deleteReminder}
        />
      )}
      <View
        style={{
          height: '90%',
          width: '100%',
          marginTop: 13,
        }}
      >
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: '97.5%',
            borderRadius: 4,
            marginHorizontal: 10,
            // marginTop: appliedFilters ? 0 : 10,
            position: 'relative',
            zIndex: 0,
          }}
        >
          <View style={[styles.detailsContainer, { height: '95%' }]}>
            <CustomHeader
              heading={'Customers'}
              includeFilter={true}
              includePagination={true}
              includeSearch={true}
              startRecord={startRecord}
              endRecord={endRecord}
              totalRecords={totalCount}
              setPageNo={setPageNo}
              pageNo={pageNo}
              lastPage={Math.ceil(totalCount / pageSize)}
              listInputItemOptions={[
                ListInputItemOptions.divisions,
                ListInputItemOptions.groups,
              ]}
              stringInputItemOptions={[
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ]}
              onSelect={onSelectPage}
              searchText={searchText}
              setSearchText={setSearchText}
              handleKeyEnter={handleKeyEnter}
              handleSearch={setSearch}
              data={customerSearchListRes?.data?.customers ?? []}
              pageDetails={pageSize}
              sales={false}
              renderSearchCard={renderSearchCard}
            />
            <AppliedSmartFilterView />
            {isLoading ? (
              <View style={{ flex: 1, height: '100vh' }}>
                <ActivityIndicator
                  color={'#9295A5'}
                  animating
                  size={'large'}
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                />
              </View>
            ) : (
              <CustomerList
                customersList={
                  showSearchedCustomers
                    ? isAllCustomersTab
                      ? customerSearchListRes.data?.customers ?? []
                      : outStandingCustomers ?? []
                    : isAllCustomersTab
                    ? customerListRes.data?.customers ?? []
                    : outstandingCustomerListRes.data?.customers ?? []
                }
                pageNo={pageNo}
                getCustomer={getCustomerData}
                isAllCustomersTab={isAllCustomersTab}
                isSendReminder={isSendReminder}
                isManageReminders={isManageReminders}
                setIsManageReminders={setIsManageReminders}
                setShowReminderMethod={setShowReminderMethod}
                build={buildData}
              />
            )}
          </View>
        </LinearGradientCard>

        <View>
          {customerList?.length > 0 && !isManageReminders && (
            <CustomersFloatingNav
              navigateToImports={navigateToCustomerImports}
              onAddCustomerClick={onAddCustomerClick}
              handleCustomerUpload={handleCustomerUpload}
              downloadFile={downloadSampleFile}
              navigateToCustomerHelpSection={navigateToCustomerHelpSection}
              setIsManageReminders={setIsManageReminders}
            />
          )}
        </View>
      </View>
      )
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
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '7.75%',
    flexDirection: 'row',
    zIndex: 9999,
    width: '98.5%',
    marginTop: 10,
    marginLeft: 10,
    borderRadius: '4px',
  },
  detailsContainer: {
    display: 'flex',
    width: '100%',
  },
});

export default Customers;
