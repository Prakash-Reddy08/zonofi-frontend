import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, Platform, Modal } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect } from 'react-redux';
import moment from 'moment-timezone';
import axios from 'axios';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import _isEmpty from 'lodash/isEmpty';
import UploadView from './UploadView';
import Header from './header';
import RenderTableList from './RenderTableList';
import DateInput from './DatePicker';
import RenderUploadLogModal from './RenderUploadLogModal';
import { AlertMessage } from '@zonofi/shared';
import { bugsnagService } from '@zonofi/seller-utilities';
import {
  userOperations,
  workspacesOperations,
  invoicesOperations,
} from '@zonofi/seller-store';
import {
  DocumentPickerWeb as DocumentPicker,
  DocumentDownloader,
  envConfig,
} from '@zonofi/seller-helpers';
import NoInvoices from './NoInvoices';
import SubHeader from './SubHeader';
import { useLinkTo } from '@react-navigation/native';
import { BlurView } from '../BlurView';
import { 
  addProgressInvoices,
  getPrincipalWorkspaceDetails,
  useLazyUploadInvoicesQuery,
  getSelectedPrincipal,
  useAppSelector,
  dispatch,
  getUserData
} from '@zonofi/seller-rtk-store';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');

const Invoices = (props) => {
  const {
    user,
    getInvoicesList,
    // uploadInvoices,
    invoicesList,
    isGSTCredentialProvided,
    getAuthorizationToken,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails).customerId;
  const [showUploadView, setShowUploadView] = useState(true);
  const [uploadInvoices, uploadInvoicesResponse] = useLazyUploadInvoicesQuery()
  // const date = new Date();
  // date.setDate(date.getDate() - 7);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal).clientWorkspaceId;
  const [startDate, setStartDate] = useState(moment().format('DD/MM/YYYY'));
  const [endDate, setEndDate] = useState(moment().format('DD/MM/YYYY'));
  const [pageNo, setPageNo] = useState(1);
  const [selectedRows, setSelectedRows] = useState(new Map());
  const [showModal, setShowModal] = useState(false);
  const [uploadItem, setUploadItem] = useState();
  const [sortBy, setSortBy] = useState('');
  const [sortType, setSortType] = useState('');
  const [showGSTToast, setShowGSTToast] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');

  // Search Params
  const [searchCustomer, setSearchCustomer] = useState('');
  const [searchInvoiceDate, setSearchInvoiceDate] = useState('');
  const [searchInvoiceNumber, setSearchInvoiceNumber] = useState('');
  const [searchStatus, setSearchStatus] = useState(null);
  const [token, setToken] = useState(false);
  const [totalInvoices, setTotalInvoices] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [isSwitchOn, setIsSwitchOn] = useState(false);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const userId = dispatch(getUserData).id

  useEffect(() => {
    if (token) {
      if (startDate && endDate) {
        dateFilter();
      } else {
        buildData();
      }
    } else {
      handleAuthToken();
    }
  }, [startDate, endDate, token]);

  useEffect(() => {
    if (token) {
      searchInvoice();
    }
  }, [searchCustomer, searchInvoiceNumber, searchInvoiceDate, searchStatus]);

  useEffect(() => {
    setShowUploadView(true);
  }, [props.progressInvoices.length]);

  useEffect(() => {
    if (!isGSTCredentialProvided) {
      setShowGSTToast(true);
    } else {
      setShowGSTToast(false);
    }
  }, [isGSTCredentialProvided]);

  const handleAuthToken = async () => {
    let userToken = user.integrationToken;
    if (!userToken) {
      userToken = await getAuthorizationToken({
        workspaceId: user.workspaceId,
      });
    }
    if (userToken) {
      setToken(true);
    }
  };

  const buildData = async () => {
    setPageNo(1);
    const payloadObj: any = {
      pageNo: 1,
      pageSize: 10,
      status: searchStatus?.status === 'ALL' ? '' : searchStatus?.status,
      eInvoice: true,
    };
    if (startDate && endDate) {
      if (startDate !== 'Invalid date' && endDate !== 'Invalid date') {
        payloadObj.startDate = moment(startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD 00:00:00'
        );
        payloadObj.endDate = moment(endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD 23:59:59'
        );
      }
    }
    if (sortBy && sortType) {
      payloadObj.sortBy = sortBy;
      payloadObj.sortDirection = sortType;
    }
    if (searchCustomer !== '') {
      payloadObj.customerName = searchCustomer;
    }
    if (searchInvoiceNumber !== '') {
      payloadObj.docNumber = searchInvoiceNumber;
    }
    if (searchInvoiceDate) {
      payloadObj.invoiceDate = moment(searchInvoiceDate).format('DD/MM/YYYY');
    }
    const response = await getInvoicesList(user.workspaceId, payloadObj);
    setStartRecord(response?.data?.startRecord ?? 0);
    setEndRecord(response?.data?.endRecord ?? 0);
    setTotalInvoices(response?.data?.totalInvoices ?? 0);
  };

  const dateFilter = async () => {
    setSelectedStatus('');
    setSelectedRows(new Map());
    setPageNo(1);
    const payloadObj: any = {
      pageNo: 1,
      pageSize: 10,
      sortBy: 'invoiceDate',
      sortDirection: 'DESC',
      status: searchStatus?.status === 'ALL' ? '' : searchStatus?.status,
      eInvoice: true,
    };
    if (startDate && endDate) {
      if (startDate !== 'Invalid date' && endDate !== 'Invalid date') {
        payloadObj.startDate = moment(startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD 00:00:00'
        );
        payloadObj.endDate = moment(endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD 23:59:59'
        );
      }
    }
    if (sortBy && sortType) {
      payloadObj.sortBy = sortBy;
      payloadObj.sortDirection = sortType;
    }
    if (searchCustomer !== '') {
      payloadObj.customerName = searchCustomer;
    }
    if (searchInvoiceNumber !== '') {
      payloadObj.docNumber = searchInvoiceNumber;
    }
    if (searchInvoiceDate) {
      payloadObj.invoiceDate = moment(searchInvoiceDate).format('DD/MM/YYYY');
    }
    const response = await getInvoicesList(user.workspaceId, payloadObj);
    setStartRecord(response?.data?.startRecord ?? 0);
    setEndRecord(response?.data?.endRecord ?? 0);
    setTotalInvoices(response?.data?.totalInvoices ?? 0);
  };

  const searchInvoice = async () => {
    setIsSelectAll(false);
    setSelectedStatus('');
    setSelectedRows(new Map());
    setPageNo(1);
    const payloadObj: any = {
      pageNo: 1,
      pageSize: 10,
      status: searchStatus?.status === 'ALL' ? '' : searchStatus?.status,
      eInvoice: true,
    };
    if (startDate && endDate) {
      payloadObj.startDate = moment(startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD 00:00:00'
      );
      payloadObj.endDate = moment(endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD 23:59:59'
      );
    }
    if (sortBy && sortType) {
      payloadObj.sortBy = sortBy;
      payloadObj.sortDirection = sortType;
    }
    if (searchCustomer !== '') {
      payloadObj.customerName = searchCustomer;
    }
    if (searchInvoiceNumber !== '') {
      payloadObj.docNumber = searchInvoiceNumber;
    }
    if (searchInvoiceDate) {
      payloadObj.invoiceDate = moment(searchInvoiceDate).format('DD/MM/YYYY');
    }
    const response = await getInvoicesList(user.workspaceId, payloadObj);
    setStartRecord(response?.data?.startRecord ?? 0);
    setEndRecord(response?.data?.endRecord ?? 0);
    setTotalInvoices(response?.data?.totalInvoices ?? 0);
  };

  const onNextPage = () => {
    const payloadObj: any = {
      eInvoice: true,
      pageNo: pageNo + 1,
      pageSize: 10,
      status: searchStatus?.status === 'ALL' ? '' : searchStatus?.status,
    };
    onPagination(payloadObj);
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    const payloadObj: any = {
      eInvoice: true,
      pageNo: pageNo - 1,
      pageSize: 10,
      status: searchStatus?.status === 'ALL' ? '' : searchStatus?.status,
    };
    onPagination(payloadObj);
    setPageNo(pageNo - 1);
  };

  const onPagination = async (payloadObj) => {
    if (startDate && endDate) {
      payloadObj.startDate = moment(startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD 00:00:00'
      );
      payloadObj.endDate = moment(endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD 23:59:59'
      );
    }
    if (sortBy && sortType) {
      payloadObj.sortBy = sortBy;
      payloadObj.sortDirection = sortType;
    }
    if (searchCustomer !== '') {
      payloadObj.customerName = searchCustomer;
    }
    if (searchInvoiceNumber !== '') {
      payloadObj.docNumber = searchInvoiceNumber;
    }
    if (searchInvoiceDate) {
      payloadObj.invoiceDate = moment(searchInvoiceDate).format('DD/MM/YYYY');
    }
    const response = await getInvoicesList(user.workspaceId, payloadObj);
    setStartRecord(response?.data?.startRecord ?? 0);
    setEndRecord(response?.data?.endRecord ?? 0);
    setTotalInvoices(response?.data?.totalInvoices ?? 0);
  };

  const onStartDateChange = (e) => {
    setStartDate(e);
  };

  const onEndDateChange = (e) => {
    setEndDate(e);
  };

  const handleUpload = async () => {
    const files = await pickDocuments();
    uploadInvoiceFiles(files);
    setShowUploadView(true);
  };

  const pickDocuments = async () => {
    const result = await DocumentPicker.getJSONDocumentAsync({
      type: '.json',
      multiple: true,
    });
    console.log('pick image result', result);

    return result.output;
  };

  const handleSortBy = async (sortName, type) => {
    // setPageNo(1);
    setSortBy(sortName);
    setSortType(type);
    setSelectedStatus('');
    setSearchStatus('');
    setSelectedRows(new Map());
    const payloadObj: any = {
      pageNo,
      pageSize: 10,
      isSort: true,
      eInvoice: true,
    };
    if (startDate && endDate) {
      payloadObj.startDate = moment(startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD 00:00:00'
      );
      payloadObj.endDate = moment(endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD 23:59:59'
      );
    }
    if (sortName && type) {
      payloadObj.sortBy = sortName;
      payloadObj.sortDirection = type;
    }
    const response = await getInvoicesList(user.workspaceId, payloadObj);
    setStartRecord(response?.data?.startRecord ?? 0);
    setEndRecord(response?.data?.endRecord ?? 0);
    setTotalInvoices(response?.data?.totalInvoices ?? 0);
  };

  const onRefresh = () => {
    buildData();
  };

  const onUploadSuccess = () => {
    onRefresh();
    setTimeout(() => {
      onRefresh();
    }, 10000);
  };
  const getValidatedInvoices = (files) => {
    const progressInvoices = [];
    let process = false;
    files.map((file) => {
      if (Array.isArray(file.data)) {
        file.data.map((inv) => {
          if (inv.DocDtls.No) {
            progressInvoices.push({
              id: `${file.name}_${inv.DocDtls.No}`,
              invoiceNo: inv.DocDtls.No,
              filename: file.name,
              data: inv,
              status: 'P',
            });
          }
        });
        process = true;
      } else if (typeof file.data === 'object' && file?.data?.DocDtls?.No) {
        const inv = file.data;
        progressInvoices.push({
          id: `${file.name}_${inv.DocDtls.No}`,
          invoiceNo: inv.DocDtls.No,
          filename: file.name,
          data: inv,
          status: 'P',
        });
        process = true;
      } else {
        progressInvoices.push({
          id: `${file.name}`,
          filename: file.name,
          data: file.data,
          status: 'F',
          errors: {
            file: {
              message: 'file is not in right format',
            },
          },
        });
      }
    });
  
    return [progressInvoices, process];
  };

  const uploadInvoiceFiles = (files) => {
    const [progressInvoices, proceedToUpload] = getValidatedInvoices(files);
    //@ts-ignore
    dispatch(addProgressInvoices(progressInvoices));
    if (proceedToUpload) {
      files.forEach(async (file) => {
        if (file.data) {
          uploadInvoices({workspaceId, onSuccess: onUploadSuccess, ...file.data})
        }
      });
    }
  };
   
  React.useEffect(() => {
    if (uploadInvoicesResponse?.isError) {
      //@ts-ignore
      if (uploadInvoicesResponse?.error?.status === 401) {
        dispatch(getAuthorizationToken({ workspaceId }));
        handleUpload()
      } else {
        console.log('32432', uploadInvoicesResponse?.error);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in uploading invoices' });
      }
  } 
  },[uploadInvoicesResponse])

  const downloadInvoiceFiles = async (ids, status, format) => {
    console.log('invoices to download', ids);
    const obj = {
      invoiceIds: ids,
      downloadType: status === 'F' ? 'E' : 'I',
      downloadFormat: format ?? 'text/csv',
      startDate: moment(startDate, 'DD/MM/YYYY').format('YYYY-MM-DD 00:00:00'),
      endDate: moment(endDate, 'DD/MM/YYYY').format('YYYY-MM-DD 23:59:59'),
    };
    const { workspaceId } = user;
    const url = `${API_ENDPOINT}invoiceservice/invoices/download/${workspaceId}`;
    const response = await axios({
      method: 'post',
      url: url,
      responseType: format === 'application/json' ? 'json' : 'arraybuffer',
      data: obj,
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    });
    // const response: any = await API_ENDPOINT.post('invoices/download', ids);
    const fileName =
      format === 'text/csv'
        ? `eInvoice_${moment().format('DDMM_HHmmss')}.csv`
        : format === 'application/xlsx'
        ? `eInvoice_${moment().format('DDMM_HHmmss')}.xlsx`
        : `eInvoice_${moment().format('DDMM_HHmmss')}.json`;
    if (format === 'text/csv') {
      DocumentDownloader.downloadText(response.data, fileName);
    } else if (format === 'application/xlsx') {
      DocumentDownloader.downloadExcel(response.data, fileName);
    } else {
      DocumentDownloader.downloadJSON(response.data, fileName);
    }

    console.log('download response', response.data);
  };

  const renderLog = (item) => {
    setUploadItem(item);
    setShowModal(true);
  };

  const onToggleSwitch = () => {
    if (isSwitchOn) {
      setSearchCustomer('');
      setSearchInvoiceDate('');
      setSearchInvoiceNumber('');
      setSearchStatus('');
      setIsSwitchOn(!isSwitchOn);
    } else {
      setIsSwitchOn(!isSwitchOn);
    }
  };

  console.log('invoiceLength', invoicesList.length);

  const renderModal = () => {
    console.log('renderModal', 12345);
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showGSTToast}
        onRequestClose={() => {
          setShowGSTToast(false);
        }}
      >
        <BlurView />
        <View style={styles.modal}>
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              margin: 20,
            }}
          >
            <Text
              style={[
                fontSize.h6,
                fonts.bold,
                { color: colors.white, letterSpacing: 0.5 },
              ]}
            >
              {
                'ZONO e-invoicing Module allows you to upload your invoices to the GST Portal directly and get the QR Code. To enable this functionality you have to provide us your GST portal credentials. Kindly click below to proceed.'
              }
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.loginButton, { backgroundColor: colors.blue }]}
            onPress={() => {
              setShowGSTToast(false);
              linkTo('/admin/settings');
            }}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              GSTDetails
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        onRefresh={onRefresh}
        text={'Invoices'}
        downloadInvoiceFiles={(format) => {
          downloadInvoiceFiles(
            Array.from(selectedRows.keys()),
            selectedStatus,
            format
          );
        }}
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={onStartDateChange}
        onEndDateChange={onEndDateChange}
      />
      <div style={{ position: 'absolute', right: 310, top: 15 }}>
        <DateInput
          startDate={moment(startDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}
          endDate={moment(endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}
          onStartDateChange={onStartDateChange}
          onEndDateChange={onEndDateChange}
        />
      </div>
      <SubHeader
        onNextPage={onNextPage}
        onPreviousPage={onPreviousPage}
        totalInvoices={totalInvoices}
        startRecord={startRecord}
        endRecord={endRecord}
        pageNo={pageNo}
        isSwitchOn={isSwitchOn}
        onToggleSwitch={onToggleSwitch}
      />
      <View style={{ paddingHorizontal: 25, flex: 1 }}>
        {invoicesList?.length > 0 ? (
          <div className="tooltipBoundary">
            <RenderTableList
              customersList={invoicesList}
              sortBy={handleSortBy}
              // loadNextPage={loadNextPage}
              // hasNextPage={hasNextPage}
              // isNextPageLoading={isNextPageLoading}
              downloadInvoiceFiles={downloadInvoiceFiles}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              selectedStatus={selectedStatus}
              setSelectedStatus={setSelectedStatus}
              renderLog={renderLog}
              handleRefresh={onRefresh}
              searchCustomer={searchCustomer}
              setSearchCustomer={setSearchCustomer}
              searchInvoiceDate={searchInvoiceDate}
              setSearchInvoiceDate={setSearchInvoiceDate}
              searchInvoiceNumber={searchInvoiceNumber}
              setSearchInvoiceNumber={setSearchInvoiceNumber}
              setSearchStatus={setSearchStatus}
              searchStatus={searchStatus}
              totalInvoices={totalInvoices}
              isSwitchOn={isSwitchOn}
              isGSTCredentialProvided={isGSTCredentialProvided}
              deleteAllProgressInvoices={
                invoicesOperations.deleteAllProgressInvoices
              }
              handleUpload={handleUpload}
              isSelectAll={isSelectAll}
              setIsSelectAll={setIsSelectAll}
            />
          </div>
        ) : (
          <NoInvoices
            isGSTCredentialProvided={isGSTCredentialProvided}
            deleteAllProgressInvoices={
              invoicesOperations.deleteAllProgressInvoices
            }
            handleUpload={handleUpload}
          />
        )}
      </View>
      <TouchableOpacity
        style={styles.iconView}
        disabled={!isGSTCredentialProvided}
        onPress={() => {
          dispatch(invoicesOperations.deleteAllProgressInvoices());
          handleUpload();
        }}
      >
        <Icon type="ionicon" name="ios-add-outline" style={styles.iconStyle} />
      </TouchableOpacity>
      <View style={{ position: 'absolute', bottom: 20, right: 90 }}>
        {props.progressInvoices.length && showUploadView && (
          <UploadView
            handleUpload={handleUpload}
            progressInvoices={props.progressInvoices}
            handleShowUploadView={setShowUploadView}
          />
        )}
      </View>
      {showModal && (
        <RenderUploadLogModal
          isModalVisible={showModal}
          item={uploadItem}
          id={user.workspaceId}
          token={user.token}
          oncloseModal={() => setShowModal(false)}
        />
      )}
      {showGSTToast && renderModal()}
    </View>
  );
};

const styles = EStyleSheet.create({
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ce4837',
    bottom: 22,
    left: 24,
    borderRadius: 4,
    width: '452rem',
    height: '79rem',
    position: 'absolute',
  },
  textView: {
    flexBasis: '65%',
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'white',
    fontSize: 12,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  message: {
    fontSize: 14,
    marginTop: 5,
    color: 'white',
    marginLeft: 10,
    marginBottom: 11,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 14,
    justifyContent: 'center',
    flexBasis: '20%',
  },
  dismissText: {
    color: 'white',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    //paddingBottom: 20,
  },
  modal: {
    width: '412px',
    // height: '200px',
    //height: '60%',
    margin: 'auto',
    borderRadius: 12,
    // paddingHorizontal: 60,
    backgroundColor: '#21222b',
    justifyContent: 'space-between',
    alignItems: 'center',
    // shadowColor: '#000',
  },
  loginButton: {
    // backgroundColor: '#34353e',
    width: '280rem',
    height: '56rem',
    borderRadius: '6rem',
    border: 'none',
    marginHorizontal: '15rem',
    marginVertical: '25rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  linearGradient: {
    // flex: 1,
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  modalUploadHistory: {
    width: '71vw',
    height: '90vh',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspaceData = workspacesOperations.getWorkspaceById(
    user.workspaceId
  ) as any;
  const isGSTCredentialProvided = !_isEmpty(
    workspaceData?.businessDetails?.gstPortalUserName
  );

  return {
    //@ts-ignore
    invoicesList: invoicesOperations.getAllInvoices(),
    //@ts-ignore
    progressInvoices: invoicesOperations.getAllProgressInvoices(),
    user,
    isGSTCredentialProvided,
  };
};

const mapDispatchToProps = {
  getInvoicesList: invoicesOperations.getInvoicesFromServer,
  uploadInvoices: invoicesOperations.uploadInvoices,
  getAuthorizationToken: invoicesOperations.getAuthorizationToken,
  getUploadInvoiceHistory: invoicesOperations.getUploadInvoiceHistoryFromServer,
};

export default connect(mapStateToProps, mapDispatchToProps)(Invoices);
