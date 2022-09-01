import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';
import { Text, TouchableOpacity, View, Modal } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import { invitesOperations } from '../../State/Ducks/Invites';
import { userOperations } from '../../State/Ducks/User';
import LoadingOverlay from '../../Common/Components/LoadingOverlay';
import HeaderWeb from './CustomersListHeaderWeb';
import HeaderMobile from './CustomersListHeaderMobile';
import CustomersListMobile from './renderCustomerFlatList.native';
import { isWeb } from '../../Common/Utils/config';
import CustomerListGrid from './CustomerListGrid.web';
import { workspacesOperations } from '../../State/Ducks/Workspaces';
import { onBoardingOperations } from '../../State/Ducks/OnBoarding';
import { AnalyticsService } from '../../Analytics';
import { channelsOperations } from '../../State/Ducks/Channels';
import {
  endRecordsStore,
  filterIdStore,
  getPageNoChannels,
  startRecordsStore,
  totalRecordsStore,
} from '../../State/Ducks/Channels/Selectors';
import CustomersFloatingNav from './CustomersFloatingNav';
import { envConfig } from '../../Config/envConfig';
import { DocumentDownloader, DocumentPicker } from '../../Common/Utils';
import { AlertMessage } from '../../Common/Components/AlertMessage';
import { importOperations } from '../../State/Ducks/Imports';
import { BlurView } from 'expo-blur';
import TabledUploadHistory from '../../Common/UploadHistoryTable/Table';
import DocumentDownloaderWeb from '../../Common/Utils/Documents/DocumentDownloader/DocumentDownloader.web';
import { paymentInvoiceOperations } from '../../State/Ducks/Invoices';

const Container = (props) => {
  const linkTo = useLinkTo();
  const theme = useTheme();
  const { fonts, fontSize, colors } = theme;
  const [stopFetching, setStopFetching] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [isLoader, setIsLoader] = useState(false);
  const [inviteSuccessModal, setInviteSuccessModal] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [count, setCount] = useState(1);
  const [senderIdState, setSenderIdState] = useState();
  const [text, setText] = useState('');
  const [fetchedAll, setFetchedAll] = useState(false);
  const {
    customersList,
    getCustomersList,
    isLoading,
    route,
    workspaceData,
    reInviteCustomer,
    inviteUploadedCustomer,
    inviteViaEmail,
    uploadCustomers,
    workspaceId,
    getUploadCustomerHistory,
    getBatchLogs,
  } = props;

  const lastPage = Math.ceil(totalRecordsStore() / 10);
  const senderID = filterIdStore();
  const searchedKeyCustomerPage = route?.params?.searchKey;
  const [showUploadCustomerModal, setShowUploadCustomerModal] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    setSenderIdState(senderID);
  }, [senderID]);

  useEffect(() => {
    buildData();
  }, [getPageNoChannels()]);

  const buildData = async (count) => {
    const pageNoCurrent = getPageNoChannels();
    let workspaceId = workspaceData?.id;

    if (isWeb()) {
      props.updateFilter('');
      /// to remove filter for data
      const response = await getCustomersList({
        workspaceId,
        pageNo: pageNoCurrent,
        pageSize: 10,
      });

      if (response?.data?.records?.length) {
        setStopFetching(true);
        setFetchedAll(false);
        props.updateStartRecord(response?.data?.startRecord);
        props.updateEndRecord(response?.data?.endRecord);
        props.updateTotalRecord(response?.data?.totalCount);
      } else {
        setStopFetching(false);
        setFetchedAll(true);
      }
      setIsLoader(false);
    } else {
      setIsLoader(true);
      const response =
        !text &&
        !senderID &&
        (await getCustomersList({
          workspaceId,
          pageNo: count,
          pageSize: 10,
        }));
      if (response?.data?.records?.length) {
        setStopFetching(true);
        setFetchedAll(false);
        props.updateStartRecord(response?.data?.startRecord);
        props.updateEndRecord(response?.data?.endRecord);
        props.updateTotalRecord(response?.data?.totalCount);
      } else {
        setStopFetching(false);
        setFetchedAll(true);
      }
      setIsLoader(false);
    }
    setIsLoader(false);
    isWeb() && linkTo(`/admin/invites/customers?&searchKey`);
  };

  const removeFilter = async () => {
    const pageNoCurrent = getPageNoChannels();
    let workspaceId = workspaceData?.id;
    props.updateFilter('');
    setCount(1);
    isWeb() && linkTo(`/admin/invites/customers`);

    const response = await getCustomersList({
      workspaceId,
      pageNo: isWeb() ? pageNoCurrent : 1,
      pageSize: 10,
    });

    if (response?.data?.records?.length) {
      setStopFetching(true);
      props.updateStartRecord(response?.data?.startRecord);
      props.updateEndRecord(response?.data?.endRecord);
      props.updateTotalRecord(response?.data?.totalCount);
    } else {
      setStopFetching(false);
    }
    setIsLoader(false);
  };

  useEffect(() => {
    setTotalRecords(totalRecordsStore());
    setStartRecord(startRecordsStore());
    setEndRecord(endRecordsStore());
  }, [totalRecordsStore(), startRecordsStore(), endRecordsStore()]);

  const onNextPage = () => {
    props.updatePageNumber(lastPage);
  };

  const onPreviousPage = () => {
    props.updatePageNumber2(lastPage);
  };

  const onPagination = () => {
    /// mobile Api calls customerList

    if (count <= lastPage && !text && !senderID) {
      props.updatePageNumber(lastPage);
      setCount((prev) => prev + 1);
      buildData(count);
    }
  };

  // TODO: Replace this with linkTo
  const onAddCustomerClick = () => {
    console.log('ADD_CUSTOMER', 12345);
    AnalyticsService.logEvent({
      category: 'Customer',
      action: 'add_cunstomer',
    });
    linkTo(`/admin/invites/addcustomers?pageNo=${pageNo}`);
  };

  const navigateToCustomerHelpSection = () => {
    navigation.reset({
      routes: [{ name: 'invites' }],
    });
    navigation.navigate('invites', { screen: 'helpCustomer' });
  };

  const navigateToCustomerImports = () => {
    navigation.navigate('imports', {
      taskType: 'DistributorMaster',
    });
  };

  const handleCustomerUpload = async () => {
    const fileUploadResult = await pickCustomersDocuments();
    if (fileUploadResult.type !== 'fail') {
      await uploadCustomers(
        {
          files: fileUploadResult.output,
          onSuccess: onSuccess,
        },
        'Customer',
      );
    } else {
      AlertMessage('Customer Upload Issue', 'Please upload csv file only');
    }
  };

  const onSuccess = () => {
    setIsUploaded(!isUploaded);
    AlertMessage('Customer Upload', 'Upload Started', true);
  };

  const pickCustomersDocuments = async () => {
    let result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
    });
    return result;
  };

  const downloadBatchLogCsv = async (batchId) => {
    const response = await getBatchLogs({ batchId: batchId });
    let logs = Object.keys(response).map((r) => response[r]);
    const csvData = await convertToCsv([].concat(...logs));
    DocumentDownloaderWeb.downloadText(csvData, `${batchId}.csv`);
  };

  const convertToCsv = async (json) => {
    const heading = Object.keys(json[0]).join(',');
    const body = json
      .map((j) =>
        Object.values(j)
          .map((d) =>
            typeof d === 'string'
              ? `"${d.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}"`
              : d,
          )
          .join(','),
      )
      .join('\n');
    return `${heading}\n${body}`;
  };

  const onEdit = (item) => {
    linkTo(`/admin/invites/addcustomers?id=${item?.id}`);
  };

  const onNavigationToGroup = (item) => {
    linkTo(
      `/admin/invites/selectionhiearachy?id=${item?.id}&senderWorkspaceId=${item.senderWorkspaceId}&clientWorkspaceId=${item?.invitedWorkspaceId}`,
    );
  };

  const downloadFile = () => {
    const publicLink = envConfig.getConfigValue('S3_BUCKET_PUBLIC');
    DocumentDownloader.downloadFile(
      `${publicLink}${'assets/templates/customerUpload.csv'}`,
      'SampleCustomerUploadFile.csv',
    );
  };

  ///Search requ
  const onSearch = async (searchCustomer) => {
    let workspaceId = workspaceData?.id;
    const response = await getCustomersList({
      workspaceId,
      searchKey: searchCustomer,
    });

    if (response?.data?.records?.length) {
      isWeb() &&
        linkTo(`/admin/invites/customers?&searchKey=${searchCustomer}`);
      setStopFetching(true);
      setTotalRecords(1);
      setStartRecord(1);
      setEndRecord(response?.data?.endRecord);
    } else {
      setStopFetching(false);
    }

    setIsLoader(false);
  };

  const renderUploadCustomerHistoryModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showUploadCustomerModal}
        onRequestClose={() => {
          setShowUploadCustomerModal(false);
        }}>
        <BlurView intensity={100} style={styles.modalBackground}>
          <View style={styles.modalUploadHistory}>
            <TabledUploadHistory
              label={'Customer Upload Log'}
              taskType={'DistributorMaster'}
              onClose={setShowUploadCustomerModal}
              handleUpload={handleCustomerUpload}
              downloadBatchLogCsv={downloadBatchLogCsv}
              workspaceId={workspaceId}
              getUploadHistory={getUploadCustomerHistory}
              buttonText={'Upload Customers'}
              isUploaded={isUploaded}
            />
          </View>
        </BlurView>
      </Modal>
    );
  };

  const renderEmptyScreen = () => {
    if (!customersList?.length) {
      return (
        <View
          style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
          <FontAwesome name="group" size={60} color="#9295a5" />

          {text ? (
            <Text
              style={[
                fonts.regular,
                fontSize.p2,
                {
                  color: '#9295a5',
                  marginVertical: 15,
                  textAlign: 'center',
                  lineHeight: 24,
                },
              ]}>
              Sorry no Search result Found.
            </Text>
          ) : (
            <Text
              style={[
                fonts.regular,
                fontSize.p2,
                {
                  color: '#9295a5',
                  marginVertical: 15,
                  textAlign: 'center',
                  lineHeight: 24,
                },
              ]}>
              There are no customers. {'\n'} To get started, add a customer.
            </Text>
          )}
          {workspaceData?.role === 'admin' && (
            <TouchableOpacity
              style={styles.button}
              onPress={onAddCustomerClick}>
              <Ionicons
                name="add-outline"
                size={22}
                color={colors.white}
                style={{ paddingRight: 2, paddingTop: 3 }}
              />
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p1,
                  { color: colors.white, paddingTop: isWeb() ? 3 : 0 },
                ]}>
                {isWeb() ? 'Add Customer' : 'Send Invite'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}>
      {isWeb() ? (
        <HeaderWeb
          avatarTitle={'Mahesh'}
          goBack={() => {
            if (isWeb()) {
              window.history.back();
            } else {
              props.navigation.goBack();
            }
          }}
          workspaceData={workspaceData}
          onSearch={onSearch}
          searchText={searchText}
          setSearchText={setSearchText}
          buildData={buildData}
          route={route}
          senderID={senderID}
          removeFilter={removeFilter}
          senderIdState={senderIdState}
          setSenderIdState={setSenderIdState}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          totalRecords={totalRecordsStore()}
          endRecord={endRecordsStore()}
          startRecord={startRecordsStore()}
          searchedKeyCustomerPage={searchedKeyCustomerPage}
          lastPage={lastPage}
          getPageNoChannels={getPageNoChannels}
          text={text}
          setText={setText}
        />
      ) : (
        <HeaderMobile
          avatarTitle={'Mahesh'}
          goBack={() => {
            props.navigation.goBack();
          }}
          workspaceData={workspaceData}
          onSearch={onSearch}
          searchText={searchText}
          setSearchText={setSearchText}
          buildData={buildData}
          route={route}
          senderID={senderID}
          removeFilter={removeFilter}
          senderIdState={senderIdState}
          setSenderIdState={setSenderIdState}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          totalRecords={totalRecordsStore()}
          endRecord={endRecordsStore()}
          startRecord={startRecordsStore()}
          searchedKeyCustomerPage={searchedKeyCustomerPage}
          lastPage={lastPage}
          getPageNoChannels={getPageNoChannels}
          text={text}
          setText={setText}
        />
      )}
      {isLoading && <LoadingOverlay />}
      {renderEmptyScreen()}
      {customersList?.length > 0 && (
        <View style={{ flex: 1 }} className="tooltipBoundary">
          {!isWeb() ? (
            <CustomersListMobile
              customersList={customersList}
              reInviteCustomer={reInviteCustomer}
              inviteUploadedCustomer={inviteUploadedCustomer}
              onEdit={onEdit}
              onPagination={onPagination}
              isLoading={isLoader}
              onNavigationToGroup={onNavigationToGroup}
              inviteViaEmail={inviteViaEmail}
              fetchedAll={fetchedAll}
            />
          ) : (
            <CustomerListGrid
              customersList={customersList}
              reInviteCustomer={reInviteCustomer}
              inviteUploadedCustomer={inviteUploadedCustomer}
              onEdit={onEdit}
              inviteViaEmail={inviteViaEmail}
              setInviteSuccessModal={setInviteSuccessModal}
              inviteSuccessModal={inviteSuccessModal}
              onNavigationToGroup={onNavigationToGroup}
              onNextPage={onNextPage}
              pageNo={getPageNoChannels()}
              onPreviousPage={onPreviousPage}
              totalRecords={totalRecordsStore()}
              endRecord={endRecordsStore()}
              startRecord={startRecordsStore()}
              searchedKeyCustomerPage={searchedKeyCustomerPage}
              getCustomersList={getCustomersList}
            />
          )}
        </View>
      )}
      {isWeb() && isLoader && (
        <View
          style={{
            width: '100%',
            height: 50,
            alignSelf: 'center',
            position: 'absolute',
            bottom: 15,
            right: 0,
            left: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={{ fontSize: 14, color: '#fff' }}>Loading ...</Text>
        </View>
      )}
      {workspaceData?.role === 'admin' && customersList?.length > 0 && (
        <CustomersFloatingNav
          navigateToImports={navigateToCustomerImports}
          onAddCustomerClick={onAddCustomerClick}
          handleCustomerUpload={handleCustomerUpload}
          downloadFile={downloadFile}
          navigateToCustomerHelpSection={navigateToCustomerHelpSection}
        />
      )}
      {showUploadCustomerModal && renderUploadCustomerHistoryModal()}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    // bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  button: {
    backgroundColor: '#34353e',
    height: '44rem',
    width: '210rem',
    borderRadius: '4rem',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '10rem',
    flexDirection: 'row',
    alignSelf: 'center',
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
});

const mapStateToProps = (state) => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  let workspaceData = workspacesOperations.getWorkspaceById(workspaceId);
  return {
    isLoading: invitesOperations.isSentPrincipalInvitesLoading(),
    workspaceData,
    customersList: invitesOperations.getSentPrincipalInvites(),
    state,
    workspaceId,
  };
};

const mapDispatchToProps = {
  getCustomersList: invitesOperations.getCustomersList,
  reInviteCustomer: invitesOperations.reInviteCustomer,
  inviteViaEmail: onBoardingOperations.InviteViaEmail,
  inviteUploadedCustomer: invitesOperations.inviteUploadedCustomer,
  searchCustomerReports: invitesOperations.searchCustomerReports,
  updatePageNumber: channelsOperations.updatePageNumber,
  updatePageNumber2: channelsOperations.updatePageNumber2,
  updateStartRecord: channelsOperations.updateStartRecord,
  updateEndRecord: channelsOperations.updateEndRecord,
  updateTotalRecord: channelsOperations.updateTotalRecord,
  uploadCustomers: paymentInvoiceOperations.uploadCSVFile,
  getUploadCustomerHistory: paymentInvoiceOperations.getUploadHistoryFromServer,
  getBatchLogs: importOperations.getBatchLogs,
  updateFilter: channelsOperations.filterCustomerGroupId,
};
export default connect(mapStateToProps, mapDispatchToProps)(Container);
