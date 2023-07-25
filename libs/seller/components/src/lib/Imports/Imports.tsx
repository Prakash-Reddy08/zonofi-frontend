import React, { useState, useEffect, useRef, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import _isEmpty from 'lodash/isEmpty';
import EStyleSheet from 'react-native-extended-stylesheet';
import DateInput from '../EInvoices/DatePicker';
import Header from '../EInvoices/header';
import moment from 'moment';
import RenderTableList from './RenderTableList';
import Popover from './Popover';
import RenderActions from './RenderActions';
import _groupBy from 'lodash/groupBy';
import { useRoute } from '@react-navigation/native';
import { SVGS } from '../Assets';
import {
  getAllImports,
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetBatchesListQuery,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  ThemeContext,
  getCSVDocumentAsync,
} from '@zonofi/shared';

const width = Dimensions.get('window').width;
const taskStatus = {
  P: 'Pending',
  C: 'Completed',
  F: 'Failed',
  R: 'Retry',
  CR: 'Created',
};
const Imports = (props: { uploadFile: any }) => {
  const { uploadFile } = props;
  const theme2 = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme2;
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [sortBy, setSortBy] = useState('');
  const [sortType, setSortType] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);
  const [sortByName, setSortByName] = useState(true);
  const [loading, setLoading] = useState(true);
  const [showUploadView, setShowUploadView] = useState(true);
  const [recordRanges, setRecordRanges] = useState({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  // const route = useRoute();
  const taskType =
    // route.params ? route.params['taskType'] :
    '';
  const [pageLimit, setPageLimit] = useState(20);
  const [getBatchesList, getBatchesListResponse] = useLazyGetBatchesListQuery();
  const user = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isGSTCredentialProvided = !_isEmpty(
    workspaceData?.businessDetails?.gstPortalUserName
  );
  const tableBodyRef = useRef(null);
  const buildData = async (payloadObj) => {
    await getBatchesList({
      ...payloadObj,
      workspaceId: workspaceData.id,
      pageNo: pageNo,
      pageSize: pageLimit,
      taskType: taskType,
    });
  };

  useEffect(() => {
    console.log('rensponse index', getBatchesListResponse);
    if (getBatchesListResponse?.isSuccess) {
      if (tableBodyRef.current) tableBodyRef.current.scrollTo(0, 0);
      setRecordRanges({
        endRecord: getBatchesListResponse.data.endRecord,
        startRecord: getBatchesListResponse.data.startRecord,
        totalRecords: getBatchesListResponse.data.totalRecord,
      });
    }
    setLoading(false);
  }, [getBatchesListResponse]);

  const importsList = getAllImports();

  const [data, setData] = useState(importsList);

  console.log(data, importsList, 'rensponse');

  useEffect(() => {
    setData(importsList);
  }, [importsList, sortBy]);

  useEffect(() => {
    console.log('endDate', endDate);
    if (startDate && endDate) {
      dateFilter();
    } else {
      //@ts-ignore
      buildData();
    }
  }, [
    startDate,
    endDate,
    pageNo,
    // route
  ]);

  const onRefresh = () => {
    setPageNo(1);
    //@ts-ignore
    setEndDate();
    //@ts-ignore
    setStartDate();
    //@ts-ignore
    buildData();
  };

  const dateFilter = async () => {
    setPageNo(1);
    await buildData({
      workspaceId: workspaceData.id,
      sortBy: 'creationTime',
      sortDirection: 'DESC',
      startDate: moment(startDate).format('DD/MM/YYYY'),
      endDate: moment(endDate).format('DD/MM/YYYY'),
      pageNo: 1,
      pageSize: pageLimit,
      taskType: taskType,
    });
  };

  const onStartDateChange = (e) => {
    setStartDate(e);
  };

  const onEndDateChange = (e) => {
    setEndDate(e);
  };

  const loadNextPage = (...args) => {
    setIsNextPageLoading(true);
    setTimeout(() => {
      let isNextPage = importsList.length < 200;
      setPageNo(pageNo + 1);
      setHasNextPage(isNextPage);
      console.log('loadNextPage', ...args, isNextPage, pageNo);
      setIsNextPageLoading(false);
      let payloadObj = {
        workspaceId: workspaceData.id,
        pageNo: pageNo === 1 ? pageNo + 1 : pageNo,
        pageSize: pageLimit,
        taskType: taskType,
      };
      if (startDate && endDate) {
        //@ts-ignore
        payloadObj.startDate = moment(startDate).format('DD/MM/YYYY');
        //@ts-ignore
        payloadObj.endDate = moment(endDate).format('DD/MM/YYYY');
      }
      if (sortBy && sortType) {
        //@ts-ignore
        payloadObj.sortBy = sortBy;
        //@ts-ignore
        payloadObj.sortDirection = sortType;
      }
      buildData(payloadObj);
    }, 2500);
  };

  const handleSortBy = async (sortName, type) => {
    setPageNo(1);
    setSortBy(sortName);
    setSortType(type);
    let payloadObj = {
      workspaceId: workspaceData.id,
      pageNo: 1,
      pageSize: pageLimit,
      taskType: taskType,
    };
    if (startDate && endDate) {
      //@ts-ignore
      payloadObj.startDate = moment(startDate).format('DD/MM/YYYY');
      //@ts-ignore
      payloadObj.endDate = moment(endDate).format('DD/MM/YYYY');
    }
    if (sortName && type) {
      //@ts-ignore
      payloadObj.sortBy = sortName;
      //@ts-ignore
      payloadObj.sortDirection = type;
    }
    await buildData(payloadObj);
  };

  const handleUpload = async (name) => {
    let files = await pickDocuments();
    if (files) {
      switch (name) {
        case 'Orders':
          files = await getModfiedOrdersData(files);
          break;
        case 'Claims':
          files = await getModfiedClaimsData(files);
          break;
        case 'Payments':
          files = await getModfiedPaymentsData(files);
          break;
        default:
          break;
      }
      uploadImportsFiles(files, name);
      setShowUploadView(true);
    }
  };

  const pickDocuments = async () => {
    let result = await getCSVDocumentAsync({
      type: 'text/csv',
      multiple: true,
    });
    console.log('pick image result', result);
    // @ts-ignore
    if (result.type === 'fail') {
      console.error('Invoice Upload Issue', 'Please upload csv file only');
    }
    // @ts-ignore
    return result.output;
  };

  const getModfiedOrdersData = async (files) => {
    files.forEach(async (file) => {
      if (file.data) {
        const groupedOrders = _groupBy(file.data, 'orderRefNumber');
        const values = Object.values(groupedOrders);
        file.data = values.map((orders) => {
          const modifiedOrders = {
            distributorCode: orders[0].distributorCode,
            orderRefNumber: orders[0].orderRefNumber,
            orderDate: orders[0].orderDate,
            orderStatus: orders[0].orderStatus,
            erpOrderNumber: orders[0].erpOrderNumber,
            erpOrderDate: orders[0].erpOrderDate,
            realTimeOrderGenerated: orders[0].realTimeOrderGenerated,
            erpOutstandingDate: orders[0].erpOutstandingDate,
            erpOutstandingAmount: orders[0].erpOutstandingAmount,
            orderDetails: [],
          };
          orders.map((order) => {
            return modifiedOrders.orderDetails.push({
              skuType: order.orderDetails__skuType,
              skuCode: order.orderDetails__skuCode,
              skuName: order.orderDetails__skuName,
              UOM: order.orderDetails__UOM,
              franchise: order.orderDetails__franchise,
              brand: order.orderDetails__brand,
              mrp: order.orderDetails__mrp,
              suggestedOrderQty: order.orderDetails__suggestedOrderQty,
              suggestedOrderValue: order.orderDetails__suggestedOrderValue,
              correctedOrderQty: order.orderDetails__correctedOrderQty,
              correctedOrderValue: order.orderDetails__correctedOrderValue,
              erpConfirmedOrderQty: order.orderDetails__erpConfirmedOrderQty,
              erpConfirmedOrderValue:
                order.orderDetails__erpConfirmedOrderValue,
              averageSales: order.orderDetails__averageSales,
              aslValue: order.orderDetails__aslValue,
              closingStockQty: order.orderDetails__closingStockQty,
              closingStockValue: order.orderDetails__closingStockValue,
              inTransitQty: order.orderDetails__inTransitQty,
              inTransitValue: order.orderDetails__inTransitValue,
              lowerToleranceQty: order.orderDetails__lowerToleranceQty,
              upperToleranceQty: order.orderDetails__upperToleranceQty,
              billingReferenceNumber:
                order.orderDetails__billingReferenceNumber,
              billingDate: order.orderDetails__billingDate,
              billedQty: order.orderDetails__billedQty,
              billedValue: order.orderDetails__billedValue,
              allocationType: order.orderDetails__allocationType,
              offerQtyMultiplier: order.orderDetails__offerQtyMultiplier,
              schemeBaseQty: order.orderDetails__schemeBaseQty,
              schemeMultiplierQty: order.orderDetails__schemeMultiplierQty,
              schemeStartDate: order.orderDetails__schemeStartDate,
              schemeEndDate: order.orderDetails__schemeEndDate,
            });
          });
          return modifiedOrders;
        });
      }
    });
    return files;
  };

  const getModfiedClaimsData = async (files) => {
    files.forEach(async (file) => {
      if (file.data) {
        const groupedClaims = _groupBy(file.data, 'claimCode');
        const values = Object.values(groupedClaims);
        file.data = values.map((claims) => {
          const modifiedClaims = {
            claimMonth: claims[0].claimMonth,
            claimYear: claims[0].claimYear,
            createdOn: claims[0].createdOn,
            distributorCode: claims[0].distributorCode,
            claimCode: claims[0].claimCode,
            claimStatus: claims[0].claimStatus,
            claimMasterActivityItems: [],
          };
          claims.map((claim) => {
            return modifiedClaims.claimMasterActivityItems.push({
              activityName: claim.claimActivity__activityName,
              activityCode: claim.claimActivity___activityCode,
              products: claim.claimActivity___products.split('/'),
              activityBudgetYear: claim.claimActivity___activityBudgetYear,
              requiredDetails: claim.claimActivity___requiredDetails,
              productWise: claim.claimActivity___productWise,
              sequenceNo: claim.claimActivity___sequenceNo,
              taxInfo: {
                SGSTRate: claim.claimActivity___SGSTRate,
                CGSTRate: claim.claimActivity___CGSTRate,
                IGSTRate: claim.claimActivity___IGSTRate,
                taxCode: claim.claimActivity___taxCode,
                effectiveDate: claim.claimActivity___effectiveDate,
              },
            });
          });
          return modifiedClaims;
        });
      }
    });
    return files;
  };

  const getModfiedPaymentsData = async (files) => {
    files.forEach(async (file) => {
      if (file.data) {
        const groupedClaims = _groupBy(file.data, 'paymentRefCode');
        const values = Object.values(groupedClaims);
        file.data = values.map((payments) => {
          const modifiedPayments = {
            ...payments[0],
          };
          modifiedPayments.invoices = payments.map((payment) => {
            return {
              docNumber: payment.docNumber,
              amountCleared: parseInt(payment.amountCleared),
            };
          });
          delete modifiedPayments.docNumber;
          delete modifiedPayments.amountCleared;
          return modifiedPayments;
        });
      }
    });
    return files;
  };
  const uploadImportsFiles = (files, type) => {
    uploadFile(
      {
        workspaceId: workspaceData.id,
        files,
        onSuccess: onUploadSuccess,
      },
      type
    );
  };

  const onUploadSuccess = () => {
    onRefresh();
    setTimeout(() => {
      onRefresh();
    }, 10000);
  };

  const columns = [
    {
      id: 'Sr.No',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (5 * width) / 100,
                paddingVertical: 15,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              Sr.No
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        let id = row?.id;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (5 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {Number(id) + 1 + (pageNo - 1) * pageLimit}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Task Type',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (8 * width) / 100,
                paddingVertical: 15,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              Task Type
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const taskType = row?.original?.taskType;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (6 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  // marginLeft: -15,
                },
              ]}
            >
              {taskType}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Time of Upload',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (12 * width) / 100,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
              onPress={() => {
                setSortByName(!sortByName);
                let type = sortByName ? 'DESC' : 'ASC';
                handleSortBy('creationTime', type);
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    textAlign: 'left',
                  },
                ]}
              >
                Time of Upload
              </Text>
              {sortByName ? (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-up"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={theme.text.primary}
                />
              ) : (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-down-alt"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={theme.text.primary}
                />
              )}
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let uploadTime = row?.original?.creationTime;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 11,
                width: (16 * width) / 100,
                // marginLeft: -15,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'justify',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {moment(uploadTime).format('Do MMM, yyyy • hh:mm A ')}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'File Name',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (22 * width) / 100,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              File Name
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        let fileName = row?.original?.uploadedFileName;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (18 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {fileName}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'No.of Records',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (8 * width) / 100 }]}>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              No.of Records
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const totalRecords = row?.original?.totalRecords ?? 0;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (10 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {totalRecords}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Processed',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (10 * width) / 100 }]}>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              Processed
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const processedRecords = row?.original?.processedRecords ?? 0;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (6 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {processedRecords}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Uploaded',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (6 * width) / 100 }]}>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              Uploaded
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const Uploaded = row?.original?.successfulRecords ?? 0;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (10 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {Uploaded}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Failed',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (10 * width) / 100 }]}>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              Failed
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const failedRecords = row?.original?.failedRecords ?? 0;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (5 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {failedRecords}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Task Status',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (8 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                },
              ]}
            >
              Task Status
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const status = row?.original?.status ?? taskStatus.P;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (10 * width) / 100,
                alignItems: 'center',
              },
            ]}
          >
            {status === taskStatus.C && (
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: theme.enableEdit
                    ? '#e85b49'
                    : theme.linearGradient.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon
                  type="ionicon"
                  name="checkmark"
                  size={15}
                  color={theme.text.primary}
                />
              </View>
            )}
            {status === taskStatus.F && (
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: theme.enableEdit
                    ? '#e85b49'
                    : theme.linearGradient.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon
                  type="ionicon"
                  name="close-outline"
                  size={15}
                  color={theme.text.primary}
                />
              </View>
            )}
            {status === taskStatus.R && (
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: theme.enableEdit
                    ? '#e85b49'
                    : theme.linearGradient.primary,
                }}
              >
                <Icon
                  type="ionicon"
                  name="alert"
                  size={15}
                  //@ts-ignore
                  color={theme.text.primary}
                />
              </View>
            )}
            {status === taskStatus.CR && (
              <ActivityIndicator size={25} color={theme.text.primary} />
            )}
          </View>
        );
      },
    },
    {
      id: 'id',
      Header: () => {
        return <View style={[styles.headerRows, { width: 35 }]}></View>;
      },
      Cell: ({ row }) => {
        return (
          <TouchableOpacity style={[styles.rowStyle, { marginLeft: -20 }]}>
            <Popover row={row} />
          </TouchableOpacity>
        );
      },
    },
  ];

  const previosPage = () => {
    if (pageNo > 1) {
      setPageNo(pageNo - 1);
    }
  };

  const nextPage = () => {
    if (pageNo < recordRanges.totalRecords / 20) {
      setPageNo(pageNo + 1);
    }
  };

  console.log('imports props', data);
  return (
    <View style={{ flex: 1 }}>
      <Header
        onRefresh={onRefresh}
        text={'Imports'}
        haveBackButton={taskType?.length > 0}
      />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '91%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 10,
        }}
      >
        <View style={{ paddingHorizontal: 25, flex: 1 }}>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <DateInput
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={onStartDateChange}
              onEndDateChange={onEndDateChange}
              path={'imports'}
              setEndDate={setEndDate}
              setStartDate={setStartDate}
            />
            {recordRanges.startRecord && (
              <View style={styles.paginationView}>
                <Text
                  style={[styles.paginationText, { color: theme.text.primary }]}
                >
                  {recordRanges.startRecord} - {recordRanges.endRecord} of{' '}
                  {recordRanges.totalRecords}
                </Text>

                <TouchableOpacity
                  style={styles.marginRightOneHalf}
                  onPress={previosPage}
                >
                  <img
                    src={
                      pageNo > 1
                        ? SVGS.LeftArrowCircleIconActive
                        : SVGS.LeftArrowCircleIcon
                    }
                    style={{ marginRight: '0.3rem', width: '90%' }}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={nextPage}>
                  <img
                    src={
                      pageNo < recordRanges.totalRecords / pageLimit
                        ? SVGS.RightArrowCircleIconActive
                        : SVGS.RightArrowCircleIcon
                    }
                    style={{ marginRight: '0.3rem', width: '90%' }}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
          <RenderTableList
            user={user}
            screen={'Imports'}
            onRefresh={onRefresh}
            columns={
              taskType ? columns.filter((c) => c.id !== 'Task Type') : columns
            }
            data={data}
            loadNextPage={loadNextPage}
            hasNextPage={hasNextPage}
            isNextPageLoading={isNextPageLoading}
            loading={loading}
            isGSTCredentialProvided={isGSTCredentialProvided}
            handleUpload={handleUpload}
            tableBodyRef={tableBodyRef}
          />
        </View>
        <RenderActions handleUpload={handleUpload} />
      </LinearGradientCard>
    </View>
  );
};

const styles = EStyleSheet.create({
  headerRows: {
    height: 50,
    borderBottomWidth: 2,
    borderColor: '#292933',
    borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -4,
    marginTop: 20,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginLeft: '-2%',
    width: '18%',
  },
  paginationText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: '#FFFFFF',
    marginRight: 10,
    marginBottom: 2,
  },
});
// const mapStateToProps = () => {
//   const user = userOperations.getUser();
//   //@ts-ignore
//   const workspaceData = workspacesOperations.getWorkspaceById(workspaceData.id);
//   const isGSTCredentialProvided = !_isEmpty(
//     workspaceData?.businessDetails?.gstPortalUserName
//   );
//   //@ts-ignore
//   const importsList = importOperations.getAllImports();
//   console.log('importsList', importsList);
//   return {
//     user,
//     workspaceData,
//     isGSTCredentialProvided,
//     importsList: importsList,
//   };
// };
// const mapDispatchToProps = {
//   getAuthorizationToken: importOperations.getAuthorizationToken,
//   getBatchesList: importOperations.getBatchesList,
//   uploadFile: importOperations.uploadFile,
// };

// export default connect(mapStateToProps, mapDispatchToProps)(Imports);

export default Imports;
