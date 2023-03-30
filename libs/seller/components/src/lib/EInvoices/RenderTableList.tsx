import React, { useState } from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { useTheme, TouchableRipple } from 'react-native-paper';
import Popup from 'reactjs-popup';
import _isEmpty from 'lodash/isEmpty';
import moment from 'moment';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import ReactTable from './ReactTable';
import CustomAvatar from '../CustomAvatar';
import { imageTitle } from '@zonofi/seller-helpers';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDeleteInvoiceMutation,
  useRetryInvoiceMutation,
  useCancelInvoiceMutation,
} from '@zonofi/seller-rtk-store'
import { AlertMessage } from '@zonofi/shared';
import { bugsnagService } from '@zonofi/seller-utilities';
import _ from 'lodash';

const width = Dimensions.get('window').width;

const RenderTableList = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const [sortByName, setSortByName] = useState(true);
  const [sortByDate, setSortByDate] = useState(true);
  const [sortByInvoice, setSortByInvoice] = useState(true);
  const [sortByTotal, setSortByTotal] = useState(true);
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails).customerId;
  const [deleteInvoice, deleteInvoiceRes] = useDeleteInvoiceMutation()
  const [retryInvoice, retryInvoiceRes] = useRetryInvoiceMutation() 
  const [cancelInvoice, cancelInvoiceRes] = useCancelInvoiceMutation()
  const [selectedId, setSelectedId] = useState()

  React.useEffect(() => {
    if (deleteInvoiceRes?.isError){
      //@ts-ignore
      if (deleteInvoiceRes?.error?.status === 401) {
        props.getAuthorizationToken({ workspaceId });
        !_.isUndefined(selectedId) &&
        deleteInvoice({workspaceId, id: selectedId})
      } else {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in deleting invoice' });
      }
    }
  },[deleteInvoiceRes])

  React.useEffect(() => {
    if (retryInvoiceRes?.isSuccess){
      props.handleRefresh()
    }
    //@ts-ignore
    if (retryInvoiceRes?.error?.status === 401) {
      props.getAuthorizationToken({ workspaceId });
      !_.isUndefined(selectedId) &&
      retryInvoice({workspaceId, id: selectedId})
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in retry invoice' });
    }
  },[retryInvoiceRes])

  React.useEffect(() => {
    if (cancelInvoiceRes?.isError){
      //@ts-ignore
      if (cancelInvoiceRes?.error?.status === 401) {
        props.getAuthorizationToken({ workspaceId });
        !_.isUndefined(selectedId) &&
        cancelInvoice({workspaceId, id: selectedId})
      } else {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in cancelling invoice' });
      }
    }
  },[cancelInvoiceRes])

  const {
    selectedRows,
    setSelectedRows,
    setSelectedStatus,
    selectedStatus,
    totalInvoices,
    isSelectAll,
    setIsSelectAll,
  } = props;

  const itemClicked = (item) => {
    const selectedRow = new Map(selectedRows);
    if (selectedRow.get(`${item.id}`)) {
      if (selectedRow.size === 1) {
        setSelectedStatus('');
      }
      selectedRow.delete(`${item.id}`);
    } else {
      selectedRow.set(`${item.id}`, item);
    }
    setSelectedRows(selectedRow);
  };

  const selectAllProducts = (data) => {
    const selectedRow = new Map(selectedRows);
    if (isSelectAll) {
      setSelectedStatus('');
      data.map((item) => {
        selectedRow.delete(`${item.id}`);
      });
    } else {
      setSelectedStatus('U');
      data.map((item) => {
        if (item.status === 'U') {
          selectedRow.set(`${item.id}`, item);
        } else {
          selectedRow.delete(`${item.id}`);
        }
      });
    }
    setSelectedRows(selectedRow);
  };

  const renderItem = (item, text, type) => {
    const textColor = type === 'delete' ? '#e85b49' : colors.white;
    return (
      <TouchableRipple
        onPress={() => onHandleMsgType(item, type)}
        rippleColor="rgba(0, 0, 0, .32)"
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 8,
          }}
        >
          {type === 'log' && (
            <Icon
              type="entypo"
              name="back-in-time"
              size={18}
              color={textColor}
            />
          )}
          {type === 'download' && (
            <Icon
              type="antdesign"
              name="download"
              size={18}
              color={textColor}
            />
          )}
          {type === 'delete' && (
            <Icon
              type="material"
              name="delete-outline"
              size={18}
              color={textColor}
            />
          )}
          {type === 'retry' && (
            <Icon type="antdesign" name="retweet" size={18} color={textColor} />
          )}
          {type === 'cancel' && (
            <Icon
              type="antdesign"
              name="closecircleo"
              size={16}
              color={textColor}
            />
          )}
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              { color: textColor, paddingLeft: 8 },
            ]}
          >
            {text}
          </Text>
        </View>
      </TouchableRipple>
    );
  };

  const onHandleMsgType = (item, type) => {
    const { id } = item;
    switch (type) {
      case 'delete':
        setSelectedId(id)
        deleteInvoice({workspaceId, id });
        break;
      case 'log':
        props.renderLog(item);
        // props.handleReply();
        break;
      case 'retry':
        setSelectedId(id)
        retryInvoice({id, workspaceId})
        break;
      case 'download':
        props.downloadInvoiceFiles([id], item.status);
        break;
      case 'cancel':
        setSelectedId(id)
        cancelInvoice({id, workspaceId});
        break;
      default:
        break;
    }
  };

  const renderPopOver = (item) => {
    const status = item.original.status ?? 'F';
    return (
      <View>
        <Popup
          trigger={
            <Text
              style={{
                marginLeft: 'auto',
                color: '#9295a5',
                fontSize: 24,
              }}
              onPress={() => {}}
            >
              {' '}
              &#8942;{' '}
            </Text>
          }
          position={['top center', 'bottom right', 'bottom left']}
          on={['hover', 'focus']}
          closeOnDocumentClick
        >
          <View
            style={{
              backgroundColor: '#34353e',
              paddingLeft: 15,
              paddingRight: 15,
              paddingBottom: 15,
              borderRadius: 4,
              width: 188,
            }}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p10,
                {
                  color: '#9295a5',
                  marginTop: 15,
                  marginBottom: 10,
                  letterSpacing: 1,
                },
              ]}
            >
              MORE OPTIONS
            </Text>
            <TouchableOpacity>
              {renderItem(item.original, 'View Upload Log', 'log')}
              {['P', 'F'].includes(status) &&
                renderItem(item.original, 'Retry', 'retry')}
              {['P', 'F'].includes(status) &&
                renderItem(item.original, 'Delete', 'delete')}
              {['U', 'C', 'F'].includes(status) &&
                renderItem(item.original, 'Download', 'download')}
              {status === 'U' && renderItem(item.original, 'Cancel', 'cancel')}
            </TouchableOpacity>
          </View>
        </Popup>
      </View>
    );
  };

  const columns = [
    {
      id: 'selectedId',
      Header: (header) => {
        const data = header.data;
        return (
          <View style={[styles.headerRows, { paddingRight: 15, width: 50 }]}>
            <TouchableOpacity
              onPress={() => {
                if (['U', 'ALL'].includes(props?.searchStatus?.status)) {
                  setIsSelectAll(!isSelectAll);
                  selectAllProducts(data);
                } else if (_isEmpty(props?.searchStatus)) {
                  setIsSelectAll(!isSelectAll);
                  selectAllProducts(data);
                }
              }}
              style={{
                width: 18,
                height: 18,
                borderColor: _isEmpty(props?.searchStatus)
                  ? '#4a4c58'
                  : ['U', 'ALL'].includes(props?.searchStatus?.status)
                  ? '#4a4c58'
                  : 'transparent',
                borderWidth: isSelectAll ? 0 : 1,
                backgroundColor: isSelectAll ? '#00b174' : null,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 4,
              }}
            >
              {isSelectAll && (
                <Icon
                  type="ionicon"
                  name="checkmark"
                  size={15}
                  color={colors.white}
                />
              )}
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        const item = row.original;
        const isSelected = selectedRows.get(`${item.id}`);
        return (
          <TouchableOpacity
            onPress={() => {
              if (selectedStatus === item.status) {
                itemClicked(item);
              } else if (selectedStatus === '') {
                setSelectedStatus(item.status);
                itemClicked(item);
              }
            }}
            style={{
              width: 18,
              height: 18,
              marginRight: 25,
              borderColor:
                selectedStatus === item.status
                  ? '#4a4c58'
                  : selectedStatus === ''
                  ? '#4a4c58'
                  : 'transparent',
              borderWidth: isSelected ? 0 : 1,
              backgroundColor: isSelected ? '#00b174' : null,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 4,
            }}
          >
            {isSelected && (
              <Icon
                type="ionicon"
                name="checkmark"
                size={15}
                color={colors.white}
              />
            )}
          </TouchableOpacity>
        );
      },
    },
    {
      id: 'name',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (22 * width) / 100 }]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
              onPress={() => {
                setSortByName(!sortByName);
                const type = sortByName ? 'DESC' : 'ASC';
                props.sortBy('customerName', type);
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Name of the customer
              </Text>
              {sortByName ? (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-up"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              ) : (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-down-alt"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              )}
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        const profilePic = row.original?.inviteDetails?.profilePic ?? '';
        const name = row.original?.customerName ?? '';
        return (
          <View
            style={{
              flexDirection: 'row',
              height: 70,
              alignItems: 'center',
              width: (22 * width) / 100,
              paddingBottom: 10,
              paddingTop: 10,
            }}
          >
            <CustomAvatar
              style={[styles.imageStyle]}
              userName={name}
              source={profilePic}
              title={imageTitle(name, 1)}
            />
            <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
              {name}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'date',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (16 * width) / 100 }]}>
            <TouchableOpacity
              onPress={() => {
                setSortByDate(!sortByDate);
                const type = sortByDate ? 'ASC' : 'DESC';
                props.sortBy('invoiceDate', type);
              }}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                paddingLeft: 5,
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: colors.textColor2,
                    alignItems: 'center',
                  },
                ]}
              >
                Invoice Date
              </Text>
              {!sortByDate ? (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-up"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              ) : (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-down-alt"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              )}
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        const invoiceDate = row.original?.invoiceDate ?? '-';
        // let location = address.substring(0, address.length - 1);
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (15 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                { color: colors.white, alignItems: 'center' },
              ]}
            >
              {moment(invoiceDate).format('Do MMM yyyy')}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'invoiceNumber',
      sortKey: 'invoiceNumber',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (16 * width) / 100 }]}>
            <TouchableOpacity
              onPress={() => {
                setSortByInvoice(!sortByInvoice);
                const type = sortByInvoice ? 'DESC' : 'ASC';
                props.sortBy('docNumber', type);
              }}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  { color: colors.textColor2, textAlign: 'center' },
                ]}
              >
                Invoice number
              </Text>
              {sortByInvoice ? (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-up"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              ) : (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-down-alt"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              )}
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        const invoiceNumber = row?.original?.docNumber ?? '-';
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (16 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  color: colors.white,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {invoiceNumber}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'total',
      sortKey: 'Total',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (16 * width) / 100 }]}>
            <TouchableOpacity
              onPress={() => {
                setSortByTotal(!sortByTotal);
                const type = sortByTotal ? 'DESC' : 'ASC';
                props.sortBy('invoiceAmount', type);
              }}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  { color: colors.textColor2, textAlign: 'center' },
                ]}
              >
                Total
              </Text>
              {sortByTotal ? (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-up"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              ) : (
                <Icon
                  type="font-awesome5"
                  name="sort-amount-down-alt"
                  size={15}
                  style={{ marginLeft: 5 }}
                  color={colors.textColor2}
                />
              )}
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        const invoiceAmount = row.original?.invoiceAmount ?? 0;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (15 * width) / 100,
              },
            ]}
          >
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              ₹{invoiceAmount}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'status',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              { width: (16 * width) / 100, marginLeft: -10 },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                { color: colors.textColor2, textAlign: 'center' },
              ]}
            >
              GST Sync Status
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        const status = row.original?.status ?? 'P';
        return (
          <View
            style={{
              alignItems: 'center',
              width: (15 * width) / 100,
              minHeight: 50,
              justifyContent: 'center',
              marginTop: 15,
            }}
          >
            {status === 'U' && (
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: '#1ec17f',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon
                  type="ionicon"
                  name="checkmark"
                  size={15}
                  color={colors.white}
                />
              </View>
            )}
            {status === 'C' && (
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: '#e85b49',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon
                  type="ionicon"
                  name="close-outline"
                  size={15}
                  color={colors.white}
                />
              </View>
            )}
            {status === 'F' && (
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#e85b49',
                }}
              >
                <Icon
                  type="ionicon"
                  name="alert"
                  size={15}
                  color={colors.white}
                />
              </View>
            )}
            {status === 'P' && <ActivityIndicator size={25} color="#fff" />}
          </View>
        );
      },
    },
    {
      id: 'id',
      Header: () => {
        return <View style={[styles.headerRows, { width: 50 }]} />;
      },
      Cell: ({ row }) => {
        return (
          <TouchableOpacity style={[styles.rowStyle, { marginLeft: -20 }]}>
            {/* <Icon type='material-community'
              name="dots-vertical"
              size={24}
              color="#fff"
            /> */}
            {renderPopOver(row)}
          </TouchableOpacity>
        );
      },
    },
  ];

  // const loadNextPage = (...args) => {
  //   props.loadNextPage(...args);
  // };

  return (
    <ReactTable
      columns={columns}
      data={props.customersList}
      // hasNextPage={props.hasNextPage}
      // isNextPageLoading={props.isNextPageLoading}
      // loadNextPage={loadNextPage}
      searchCustomer={props.searchCustomer}
      setSearchCustomer={props.setSearchCustomer}
      searchInvoiceDate={props.searchInvoiceDate}
      setSearchInvoiceDate={props.setSearchInvoiceDate}
      searchInvoiceNumber={props.searchInvoiceNumber}
      setSearchInvoiceNumber={props.setSearchInvoiceNumber}
      isGSTCredentialProvided={props.isGSTCredentialProvided}
      deleteAllProgressInvoices={props.deleteAllProgressInvoices}
      handleUpload={props.handleUpload}
      searchStatus={props.searchStatus}
      setSearchStatus={props.setSearchStatus}
      totalInvoices={totalInvoices}
      isSwitchOn={props.isSwitchOn}
    />
  );
};

const styles = EStyleSheet.create({
  imageStyle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRows: {
    height: 40,
    justifyContent: 'center',
    // borderBottomWidth: 2,
    // borderColor: '#292933',
    // borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -4,
    // marginTop: 20,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RenderTableList;
