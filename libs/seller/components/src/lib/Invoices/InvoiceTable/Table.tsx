import React, { useEffect, useMemo, useState, useContext } from 'react';
import { useTable, useSortBy, HeaderGroup } from 'react-table';
import { Columns } from './Data';
import { Colors } from '../colors';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View,
  Pressable,
} from 'react-native';
import TableCellModified from './TableCell';
import { InvoiceColumnTypes, InvoiceSortDirection } from '../types/enum';
import Popup from 'reactjs-popup';
import { MoreOptionArray2 } from '../helpers';
import { STRINGS } from '../strings';
import { Table } from 'react-bootstrap';
import ShareModal from '../ShareModal';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import { SearchIcon } from '../../Icons';
import { AlertMessage } from '../../AlertMessage';
import { useNavigation } from '@react-navigation/native';
import { CustomerData, ProvideContactModal } from '../ProvideContactModal';
import _ from 'lodash';
import {
  Invoice,
  useLazyGetCommunicationTemplateQuery,
  useTriggerShareEventMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

interface InvoiceTableProps {
  loadingStatus: {
    loading: boolean;
    error: string;
  };
  tableData: any;
  getSortingDirection: (sortingDirection: string, columnId: string) => void;
  openCalendarSearch?: () => void;
  searchDate?: string;
  setSearchDate?: (value: any) => void;
  onSearchPress: (searchValue: string, type: string) => void;
  refreshSearchText: () => void;
  uploadInvoice: () => void;
  tBodyRef: any;
  setSelectState: any;
  getAllIds: any;
  selected: any;
  setSelected: any;
  selectAllCheckBoxState: any;
}

const TabledInvoice: React.FC<InvoiceTableProps> = ({
  loadingStatus,
  tableData,
  getSortingDirection,
  openCalendarSearch,
  searchDate,
  setSearchDate,
  onSearchPress,
  refreshSearchText,
  uploadInvoice,
  tBodyRef,
  setSelectState,
  getAllIds,
  selected,
  setSelected,
  selectAllCheckBoxState,
}) => {
  const [triggerShareEvent] = useTriggerShareEventMutation();
  const [isSearchView, setIsSearchView] = useState(false);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [getCommunicationTemplate, communicationTemplate] =
    useLazyGetCommunicationTemplateQuery();

  const [sortInvoiceDateTableHeader, setSortInvoiceDateTableHeader] =
    useState(false);
  const [sortInvoiceAmountTableHeader, setSortInvoiceAmountTableHeader] =
    useState(false);
  const [sortCreatedDateTableHeader, setSortCreatedDateTableHeader] =
    useState(false);

  const [invoiceTableD, setInvoiceTableD] = useState<Invoice[]>([]);
  const [filterInputDoc, setFilterInputDoc] = useState('');
  const [filterInputCustomerNameValue, setFilterInputCustomerNameValue] =
    useState('');
  const [showModal, setShowModal] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerData>();
  const [isShare, setIsShare] = useState(true);
  const [invoiceId, setInvoiceId] = useState('');
  const [communicationType, setCommunicationType] = useState('EMAIL');
  const [communicationEvent, setCommunicationEvent] = useState('');
  const [subjectText, setSubjectText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState('');
  const [showAddNumberModal, setShowAddNumberModal] = useState(false);
  useEffect(() => {
    if (isSearchView) {
      const searchViewTable = [
        {
          id: '',
          docNumber: '',
          customerName: '',
          invoiceDate: '',
          invoiceAmount: '',
          inviteId: '',
          workspaceId: '',
          status: '',
        },
        ...tableData,
      ];
      setInvoiceTableD(searchViewTable);
    } else {
      setInvoiceTableD(tableData);
    }
  }, [tableData, isSearchView]);

  const handleCheckBoxSelection = (selectedId) => {
    setSelectState((state) => {
      return state?.map((item) => {
        return item.value === selectedId
          ? { ...item, selected: !item.selected }
          : item;
      });
    });
  };

  const MemomizedColumns = useMemo(
    () => Columns(handleCheckBoxSelection, theme),
    [theme]
  );

  const { getTableProps, headerGroups, rows, prepareRow } = useTable(
    {
      columns: MemomizedColumns,
      data: invoiceTableD,
    },
    useSortBy
  );

  const closeSearchView = () => {
    setIsSearchView(false);
    refreshSearchText();
    setFilterInputCustomerNameValue('');
    setFilterInputDoc('');
  };

  const getSvgComponent = (flip: boolean) => {
    return flip ? (
      <img
        src={SVGS.SortByIcon}
        style={{ transform: 'rotate(180deg)', marginLeft: '5px' }}
      />
    ) : (
      <img src={SVGS.SortByIcon} style={{ marginLeft: '5px' }} />
    );
  };

  const getSortDirectionValue = (flip: boolean) => {
    if (flip) {
      return InvoiceSortDirection.ascending;
    } else {
      return InvoiceSortDirection.descending;
    }
  };

  const moreOptionsEventHandler = (eventName: string, customerData) => {
    if (eventName === STRINGS.SHARE) {
      setIsShare(true);
      setCommunicationEvent('SHARE');
    } else {
      setIsShare(false);
      setCommunicationEvent('REMINDER');
    }
    setInvoiceId(customerData.id);
    setCustomerDetails({
      name: customerData.customerName,
      inviteId: customerData.inviteId,
      workspaceId: customerData.workspaceId,
    });
    setShowModal(true);
  };

  const getCommunicationMessageData = async () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: customerDetails.workspaceId,
      invoiceId: invoiceId,
      communicationType: communicationType,
      communicationEvent: communicationEvent,
    };
    await getCommunicationTemplate(payloadObj);
  };

  useEffect(() => {
    if (communicationTemplate.isSuccess && communicationTemplate.data) {
      setSubjectText(communicationTemplate.data?.subject ?? '');
      setBodyText(communicationTemplate.data?.body ?? '');
    }
  }, [communicationTemplate]);

  const handleShareClick = async (canSend = true) => {
    if (canSend) {
      const payloadObj = {
        invoiceIds: [invoiceId],
        communicationType: communicationType,
        communicationEvent: communicationEvent,
        workspaceId: customerDetails.workspaceId,
      };
      try {
        const response = await triggerShareEvent(payloadObj).unwrap();
        if (response?.success) {
          setShowModal(false);
          setCommunicationType('EMAIL');
          AlertMessage('Success', 'Message sent successfully', true);
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  const navigation = useNavigation();

  const navigateDetailPage = (id: any, inviteId: string) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('invoices', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };

  const getTableHeaders = (columnId: string, column: HeaderGroup<object>) => {
    switch (columnId) {
      case 'createdDate':
        return (
          <View style={[styles.flexAlignCenter]}>
            <Pressable
              disabled={invoiceTableD?.length === 0}
              onPress={() => {
                getAllIds(!selected);
                setSelected(!selected);
              }}
            >
              <View style={styles.flextTenStart}>
                {selectAllCheckBoxState ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </View>
            </Pressable>
            <TouchableOpacity
              style={{ flexDirection: 'row', display: 'flex' }}
              onPress={() => {
                setSortCreatedDateTableHeader(!sortCreatedDateTableHeader);
                getSortingDirection(
                  getSortDirectionValue(sortCreatedDateTableHeader),
                  'invoiceDate'
                );
              }}
            >
              {column.render('Header')}
              {getSvgComponent(sortCreatedDateTableHeader)}
            </TouchableOpacity>
          </View>
        );
      case 'dueDate':
        return (
          <TouchableOpacity
            style={{ flexDirection: 'row', display: 'flex' }}
            onPress={() => {
              setSortInvoiceDateTableHeader(!sortInvoiceDateTableHeader);
              getSortingDirection(
                getSortDirectionValue(sortInvoiceDateTableHeader),
                column.id
              );
            }}
          >
            {column.render('Header')}
            {getSvgComponent(sortInvoiceDateTableHeader)}
          </TouchableOpacity>
        );
      case 'invoiceAmount':
        return (
          <TouchableOpacity
            style={{ flexDirection: 'row', display: 'flex' }}
            onPress={() => {
              setSortInvoiceAmountTableHeader(!sortInvoiceAmountTableHeader);
              getSortingDirection(
                getSortDirectionValue(sortInvoiceAmountTableHeader),
                column.id
              );
            }}
          >
            {column.render('Header')}
            {getSvgComponent(sortInvoiceAmountTableHeader)}
          </TouchableOpacity>
        );
      default:
        return (
          <Text style={{ flexDirection: 'row', display: 'flex' }}>
            {column.render('Header')}
          </Text>
        );
    }
  };

  const getTableBody = () => {
    if (loadingStatus.loading) {
      return (
        <View style={styles.loadingStatus}>
          <ActivityIndicator
            color={Colors.zonoDarkGrey}
            size={'large'}
            style={styles.activityIndicator}
          />
        </View>
      );
    } else {
      if (loadingStatus.error?.length > 0 && !isSearchView) {
        return (
          <View style={styles.uploadContainer}>
            <img
              src={SVGS.LargeGreyInvoicesDoc}
              style={{
                height: '50px',
                width: '50px',
              }}
            />
            <Text style={styles.errorText}>{loadingStatus.error}</Text>
            <TouchableOpacity
              onPress={uploadInvoice}
            >
              <LinearGradient
                colors={Object.values(theme.gradientFilter)}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.uploadButton,
                ]}
              >
                <View style={styles.fileUpload}>
                  <img src={SVGS.FileUploadSVG} />
                </View>
                <Text
                  style={[
                    styles.uploadText,
                    {
                      color:'#ffffff',
                    },
                  ]}
                >
                  {'Upload Invoices'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        );
      } else {
        return (
          <tbody
            ref={tBodyRef}
            style={{
              overflowY: 'scroll',
              overflowX: 'hidden',
              display: 'block',
              justifyContent: 'center',
            }}
          >
            {rows.map((row, i) => {
              prepareRow(row);
              return (
                <tr
                  {...row.getRowProps()}
                  onClick={() => {
                    if (row.original['id']) {
                      navigateDetailPage(
                        row.original['id'],
                        row.original['inviteId']
                      );
                    }
                  }}
                  onMouseEnter={() => {
                    setHoveredItemId(row.original['id']);
                  }}
                  onMouseLeave={() => {
                    if (hoveredItemId === row.original['id']) {
                      setHoveredItemId('');
                    }
                  }}
                  style={{
                    borderBottom: 'none',
                    borderRadius: 6,
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '98%',
                    height: isSearchView && i === 0 ? '6rem' : '4rem',
                    display: 'flex',
                    backgroundColor:
                      row.original['id'] && hoveredItemId === row.original['id']
                        ? theme.table.firstRow
                        : i % 2 === 1
                          ? theme.table.secondRow
                          : '',
                    cursor: 'pointer',
                    marginLeft: '1%',
                  }}
                >
                  {row.cells.map((cell) => {
                    return isSearchView ? (
                      <TableCellModified
                        cell={cell}
                        row={row}
                        closeSearchView={closeSearchView}
                        index={i}
                        onSearchPress={(inputText, type) => {
                          onSearchPress(inputText, type);
                          if (type === InvoiceColumnTypes.InvoiceNumber) {
                            setFilterInputDoc(inputText);
                          } else if (type === InvoiceColumnTypes.CustomerName) {
                            setFilterInputCustomerNameValue(inputText);
                          }
                        }}
                        openCalendarSearch={openCalendarSearch}
                        searchDate={searchDate}
                        setSearchDate={setSearchDate}
                        filterInputCustomerName={filterInputCustomerNameValue}
                        filterInputDoc={filterInputDoc}
                        getFilterInputCustomerValue={(inputText) =>
                          setFilterInputCustomerNameValue(inputText)
                        }
                        getFilterInputDocValue={(inputText) =>
                          setFilterInputDoc(inputText)
                        }
                        moreOptionsEventHandler={moreOptionsEventHandler}
                      />
                    ) : cell.column.id === 'search' ? (
                      <td
                        {...cell.getCellProps()}
                        onClick={() => { }}
                        style={{
                          borderBottom: 'none',
                          padding: '16px',
                          display: 'flex',
                          justifyContent: 'center',
                          flex: 1,
                        }}
                      >
                        <View
                          style={{
                            flex: 1,
                            flexDirection: 'row',
                            padding: 12,
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          {MoreOptionArray2.map((value) => {
                            const check = ['PD', 'C'].includes(
                              //@ts-ignore
                              cell.row.original?.invoiceStatus
                            );
                            return (
                              <Popup
                                position={'bottom right'}
                                trigger={
                                  <TouchableOpacity
                                    style={{
                                      padding: '3px',
                                      marginHorizontal: 10,
                                    }}
                                    onPress={() =>
                                      moreOptionsEventHandler(
                                        value.text,
                                        row.original
                                      )
                                    }
                                    disabled={check}
                                  >
                                    {!check ? value.icon : <View />}
                                  </TouchableOpacity>
                                }
                                on={'hover'}
                              >
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    flex: 1,
                                    height: 35,
                                    width: 150,
                                    backgroundColor: theme.button.primary,
                                    padding: 15,
                                    borderRadius: 5,
                                    justifyContent: 'flex-start',
                                  }}
                                >
                                  {value.icon}
                                  <Text
                                    style={{
                                      fontFamily: 'Fira Sans',
                                      fontSize: 14,
                                      color: theme.text.primary,
                                    }}
                                  >
                                    {value.text}
                                  </Text>
                                </View>
                              </Popup>
                            );
                          })}
                        </View>
                      </td>
                    ) : (
                      <td
                        {...cell.getCellProps()}
                        onClick={() => {
                          console.log(row);
                        }}
                        style={{
                          borderBottom: 'none',
                          padding: '16px',
                          paddingRight:
                            cell.column.id === 'status' ? 0 : '16px',
                          marginRight:
                            (cell.column as any)?.alignment === 'flex-end'
                              ? '3%'
                              : 0,
                          display: 'flex',
                          justifyContent:
                            (cell.column as any)?.alignment ?? 'center',
                          flex: 1,
                        }}
                      >
                        {cell.render('Cell')}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        );
      }
    }
  };

  return (
    <>
      <Table
        {...getTableProps()}
        style={{
          backgroundColor: 'transparent',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          marginLeft: 10

        }}
      >
        <thead
          style={{
            borderTopColor: theme.table.highlight,
            borderTopWidth: '0px',
            borderTopStyle: 'solid',
            borderBottomColor: theme.table.highlight,
            borderBottomWidth: '2px',
            borderBottomStyle: 'solid',
            height: '3.5rem',
            width: '98%',
            marginLeft: '1%',

          }}
        >
          {headerGroups.map((headerGroup) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                display: 'flex',
                height: '100%',
              }}
            >
              {headerGroup.headers.map((column) =>
                column.id === 'search' ? (
                  <th
                    {...column.getHeaderProps()}
                    style={{
                      borderBottom: 'none',
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'center',
                      flex: 1,
                    }}
                  >
                    <SearchIcon
                      onClick={() => setIsSearchView(true)}
                      style={{ cursor: 'pointer' }}
                    />
                  </th>
                ) : (
                  <th
                    {...column.getHeaderProps()}
                    style={{
                      borderBottom: 'none',
                      padding: '16px',
                      marginRight:
                        (column as any)?.alignment === 'flex-end' ? '3%' : 0,
                      display: 'flex',
                      justifyContent: (column as any)?.alignment ?? 'center',
                      flex: 1,
                    }}
                  >
                    {getTableHeaders(column.id, column)}
                  </th>
                )
              )}
            </tr>
          ))}
        </thead>
        {getTableBody()}
      </Table>
      {showModal && (
        <ShareModal
          customerDetails={customerDetails}
          setCommunicationType={setCommunicationType}
          communicationType={communicationType}
          getCommunicationMessageData={getCommunicationMessageData}
          handleShareClick={handleShareClick}
          showShareModal={showModal}
          setShowShareModal={setShowModal}
          isShare={isShare}
          subjectText={subjectText}
          bodyText={bodyText}
          isLoading={communicationTemplate.isFetching}
          setShowAddNumberModal={setShowAddNumberModal}
        />
      )}
      {showAddNumberModal && (
        <ProvideContactModal
          showModal={showAddNumberModal}
          setShowModal={setShowAddNumberModal}
          handleShareClick={handleShareClick}
          customerData={customerDetails}
        />
      )}
    </>
  );
};

const styles = EStyleSheet.create({
  fileUpload: {
    height: '24rem',
    width: '24rem',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    padding: 10,
    borderRadius: 4,
  },
  uploadText: {
    fontFamily: 'Fira Sans',
    fontSize: 12,
    paddingHorizontal: 10,
  },
  uploadContainer: {
    flex: 1,
    position: 'absolute',
    marginTop: '25vh',
    marginLeft: '38vw',
    zIndex: 9999,
    flexDirection: 'column',
    alignItems: 'center',
  },
  errorText: {
    color: Colors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: 20,
    marginTop: 5,
  },
  loadingStatus: {
    flex: 1,
    position: 'absolute',
    marginTop: '30vh',
    marginLeft: '42vw',
    zIndex: 9999,
  },
  activityIndicator: {
    height: 74,
    alignSelf: 'center',
  },
  flextTenStart: {
    width: '18px',
    display: 'flex',
    justifyContent: 'center',
    marginRight: 10,
  },
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
});

export default TabledInvoice;
