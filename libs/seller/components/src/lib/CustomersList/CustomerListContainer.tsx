import React, { useEffect, useState } from 'react';
import { useTheme } from 'react-native-paper';
import { Text, TouchableOpacity, View, Modal } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import LoadingOverlay from '../LoadingOverlay';
import HeaderWeb from './CustomersListHeaderWeb';
import HeaderMobile from './CustomersListHeaderMobile';
import CustomersListMobile from './renderCustomerFlatList.native';
import CustomerListGrid from './CustomerListGrid.web';
import CustomersFloatingNav from './CustomersFloatingNav';
import { AlertMessage } from '../AlertMessage';
import { TabledUploadHistory } from '../UploadHistoryTable';
import { BlurView } from '../BlurView';
import { AnalyticsService, isWeb } from '@zonofi/seller-utilities';
import {
  downloadFile,
  downloadText,
  getConfigValue,
  getCSVDocumentAsync,
} from '@zonofi/shared';
import {
  getWorkspace,
  UploadTypes,
  useAppSelector,
  useLazyGetBatchLogsQuery,
  useLazyGetCustomerListQuery,
  useUploadCSVFileMutation,
} from '@zonofi/seller-rtk-store';

const Container = () => {
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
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
  const [senderIdState, setSenderIdState] = useState('');
  const [text, setText] = useState('');
  const [fetchedAll, setFetchedAll] = useState(false);
  const [customerList, setCustomerList] = useState([]);
  const [getCustomersList, response] = useLazyGetCustomerListQuery();
  const route = useRoute();
  const workspaceData = useAppSelector(getWorkspace);
  const [uploadCustomers, uploadResponse] = useUploadCSVFileMutation();
  const [getBatchLogs, batchLog] = useLazyGetBatchLogsQuery();
  const workspaceId = workspaceData.id;
  const lastPage = Math.ceil(totalRecords / 10);
  //@ts-ignore
  const searchedKeyCustomerPage = route?.params?.searchKey;
  const [showUploadCustomerModal, setShowUploadCustomerModal] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    buildData();
  }, [pageNo]);

  const buildData = async (count = 1) => {
    let workspaceId = workspaceData?.id;

    if (isWeb()) {
      setSenderIdState('');
      /// to remove filter for data
      await getCustomersList({
        workspaceId,
        pageNo: count,
        pageSize: 10,
      });
    } else {
      setIsLoader(true);
      if (!text && !senderIdState) {
        await getCustomersList({
          workspaceId,
          pageNo: count,
          pageSize: 10,
        });
      }
    }
  };

  const removeFilter = async () => {
    let workspaceId = workspaceData?.id;
    setSenderIdState('');
    setCount(1);

    await getCustomersList({
      workspaceId,
      pageNo: 1,
      pageSize: 10,
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      if (response?.data?.customers?.length) {
        setStopFetching(true);
        setStartRecord(response?.data?.startRecord);
        setEndRecord(response?.data?.endRecord);
        setTotalRecords(response?.data?.totalCount);
        setCustomerList(response.data?.customers);
      } else {
        setStopFetching(false);
      }
      setIsLoader(false);
      if (isWeb()) {
        if (searchedKeyCustomerPage) {
          linkTo(
            `/admin/invites/customers?searchKey=${searchedKeyCustomerPage}`
          );
        } else {
          linkTo(`/admin/invites/customers`);
        }
      }
    }
  }, [response]);

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const onPagination = () => {
    /// mobile Api calls customerList

    if (count <= lastPage && !text && !senderIdState) {
      // props.updatePageNumber(lastPage);
      setCount((prev) => prev + 1);
      buildData(count);
    }
  };

  const onAddCustomerClick = () => {
    AnalyticsService.logEvent({
      category: 'Customer',
      action: 'add_cunstomer',
    });
    linkTo(`/admin/invites/addcustomers?pageNo=${pageNo}`);
  };

  const navigateToCustomerHelpSection = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'invites' }],
    });
    //@ts-ignore
    navigation.navigate('invites', { screen: 'helpCustomer' });
  };

  const navigateToCustomerImports = () => {
    //@ts-ignore
    navigation.navigate('imports', {
      taskType: 'DistributorMaster',
    });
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

  useEffect(() => {
    if (uploadResponse.isSuccess) {
      onSuccess();
    }
  }, [uploadResponse]);

  const onSuccess = () => {
    setIsUploaded(!isUploaded);
    AlertMessage('Customer Upload', 'Upload Started', true);
  };

  const pickCustomersDocuments = async () => {
    let result = await getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
    });
    return result;
  };

  const downloadBatchLogCsv = async (batchId) => {
    await getBatchLogs({ batchId: batchId, workspaceId: workspaceId });
    let logs = Object.keys(batchLog.data).map((r) => batchLog.data[r]);
    const csvData = await convertToCsv([].concat(...logs));
    downloadText(csvData, `${batchId}.csv`);
  };

  const convertToCsv = async (json) => {
    const heading = Object.keys(json[0]).join(',');
    const body = json
      .map((j) =>
        Object.values(j)
          .map((d) =>
            typeof d === 'string'
              ? `"${d.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}"`
              : d
          )
          .join(',')
      )
      .join('\n');
    return `${heading}\n${body}`;
  };

  const onEdit = (item) => {
    linkTo(`/admin/invites/addcustomers?id=${item?.id}`);
  };

  const onNavigationToGroup = (item) => {
    linkTo(
      `/admin/invites/selectionhiearachy?id=${item?.id}&senderWorkspaceId=${item.senderWorkspaceId}&clientWorkspaceId=${item?.invitedWorkspaceId}`
    );
  };

  const downloadSampleFile = () => {
    const publicLink = getConfigValue('S3_BUCKET_PUBLIC');
    downloadFile(
      `${publicLink}${'assets/templates/customerUpload.csv'}`,
      'SampleCustomerUploadFile.csv'
    );
  };

  ///Search requ
  const onSearch = async (searchCustomer) => {
    let workspaceId = workspaceData?.id;
    await getCustomersList({
      workspaceId,
      searchKey: searchCustomer,
    });

    if (response?.data?.customers?.length) {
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
        }}
      >
        <BlurView />
        <View style={styles.modalUploadHistory}>
          <TabledUploadHistory
            label={'Customer Upload Log'}
            taskType={'DistributorMaster'}
            onClose={setShowUploadCustomerModal}
            handleUpload={handleCustomerUpload}
            downloadBatchLogCsv={downloadBatchLogCsv}
            workspaceId={workspaceId}
            buttonText={'Upload Customers'}
            isUploaded={isUploaded}
          />
        </View>
      </Modal>
    );
  };

  const renderEmptyScreen = () => {
    return (
      <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <Icon type="font-awesome" name="group" size={60} color="#9295a5" />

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
            ]}
          >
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
            ]}
          >
            There are no customers. {'\n'} To get started, add a customer.
          </Text>
        )}
        {workspaceData?.role === 'admin' && (
          <TouchableOpacity style={styles.button} onPress={onAddCustomerClick}>
            <Icon
              type="ionicon"
              name="add-outline"
              size={22}
              //@ts-ignore
              color={colors.white}
              style={{ paddingRight: 2, paddingTop: 3 }}
            />
            <Text
              style={[
                //@ts-ignore
                fonts.semiBold,
                fontSize.p1,
                //@ts-ignore
                { color: colors.white, paddingTop: isWeb() ? 3 : 0 },
              ]}
            >
              {isWeb() ? 'Add Customer' : 'Send Invite'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      {isWeb() ? (
        <HeaderWeb
          avatarTitle={'Mahesh'}
          goBack={() => {
            if (isWeb()) {
              window.history.back();
            } else {
              navigation.goBack();
            }
          }}
          workspaceData={workspaceData}
          onSearch={onSearch}
          searchText={searchText}
          setSearchText={setSearchText}
          buildData={buildData}
          route={route}
          removeFilter={removeFilter}
          senderIdState={senderIdState}
          setSenderIdState={setSenderIdState}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          totalRecords={totalRecords}
          endRecord={endRecord}
          startRecord={startRecord}
          searchedKeyCustomerPage={searchedKeyCustomerPage}
          lastPage={lastPage}
          pageNo={pageNo}
          text={text}
          setText={setText}
        />
      ) : (
        <HeaderMobile
          avatarTitle={'Mahesh'}
          goBack={() => {
            navigation.goBack();
          }}
          workspaceData={workspaceData}
          onSearch={onSearch}
          searchText={searchText}
          setSearchText={setSearchText}
          buildData={buildData}
          route={route}
          removeFilter={removeFilter}
          senderIdState={senderIdState}
          setSenderIdState={setSenderIdState}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          totalRecords={totalRecords}
          endRecord={endRecord}
          startRecord={startRecord}
          searchedKeyCustomerPage={searchedKeyCustomerPage}
          lastPage={lastPage}
          text={text}
          setText={setText}
        />
      )}
      {isLoader && <LoadingOverlay />}
      {totalRecords === 0 && renderEmptyScreen()}
      {customerList?.length > 0 && (
        <View style={{ flex: 1 }}>
          {!isWeb() ? (
            <CustomersListMobile
              customersList={customerList}
              onEdit={onEdit}
              onPagination={onPagination}
              isLoading={isLoader}
              onNavigationToGroup={onNavigationToGroup}
              fetchedAll={fetchedAll}
            />
          ) : (
            <CustomerListGrid
              customersList={customerList}
              onEdit={onEdit}
              setInviteSuccessModal={setInviteSuccessModal}
              inviteSuccessModal={inviteSuccessModal}
              onNavigationToGroup={onNavigationToGroup}
              onNextPage={onNextPage}
              pageNo={pageNo}
              onPreviousPage={onPreviousPage}
              totalRecords={totalRecords}
              endRecord={endRecord}
              startRecord={startRecord}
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
          }}
        >
          <Text style={{ fontSize: 14, color: '#fff' }}>Loading ...</Text>
        </View>
      )}
      {workspaceData?.role === 'admin' && customerList?.length > 0 && (
        <CustomersFloatingNav
          navigateToImports={navigateToCustomerImports}
          onAddCustomerClick={onAddCustomerClick}
          handleCustomerUpload={handleCustomerUpload}
          downloadFile={downloadSampleFile}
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

export default Container;
