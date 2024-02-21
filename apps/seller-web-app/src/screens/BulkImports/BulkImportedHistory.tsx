import React, { useContext, useEffect, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import _ from 'lodash';
import {
  ThemeContext,
  LinearGradientCard,
  AllInclusiveTable,
  colors,
  CustomSvg,
  CustomPopUp,
  CFA_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  TableSkeleton,
} from '@zonofi/shared';

import {
  useAppSelector,
  getWorkspaceId,
  useLazyGetNotificationsQuery,
  useUpdateNotificationsMutation,
  PartyType,
  NotificationType,
  AppId,
  Notification_,
  getConfigByTableKey,
  useLazyGetBulkImportsQuery,
  getWorkspace,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { useJsonToCsv } from 'react-json-csv';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { CustomerSearchCard } from '@zonofi/commerce-masters-stack';
import { SVGS } from '@zonofi/commerce-design-system';
import { Hoverable } from 'react-native-web-hover';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { Pressable } from 'react-native';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';

export const BulkImports: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getNotifications, notificationsResponse] =
    useLazyGetNotificationsQuery();
  const [updateNotifications] = useUpdateNotificationsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();
  const headers: any = {};

  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);

  const [getBulkImports, importsResponse] = useLazyGetBulkImportsQuery();
  const [getUploadedFileData, fileDataResponse] =
    useLazyGetuploadedFileDataQuery();

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

  const { saveAsCsv } = useJsonToCsv();

  const [editableData, setEditableData] = useState<any>([]);

  const workspaceDetails = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();

  const companyCode = workspaceDetails?.code;

  const isDistributor = userType === 'distributor';

  const columnConfig = useAppSelector(
    getConfigByTableKey('bulkUploadImportsConfig')
  );
  const selectedConfig = columnConfig;

  const defaultInitialDates = {
    startDate:
      loggedInUserType?.toLowerCase() === 'distributor'
        ? new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
        : new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  const [openCalender, setOpenCalender] = useState(false);

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const navigate = useNavigate();

  const handleNavigate = () => {
    // navigate(-1);
  };

  const columns = useReactTableCell(
    selectedConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  React.useEffect(() => {
    getNotifications({ workspaceId });
  }, []);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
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
        showViewDetail={false}
      />
    );
  };

  const getCustomerSearchList = (eventType: any) => {
    return;
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomerSearchList('keyEnter');
    // buildData()
  };

  useEffect(() => {
    getBulkImports({
      companyCode: companyCode,
    });
  }, []);

  useEffect(() => {
    if (importsResponse?.isSuccess) {
      setEditableData(importsResponse?.data);
    }
  }, [importsResponse]);

  useEffect(() => {
    if (fileDataResponse?.isSuccess) {
      let data = fileDataResponse?.data?.records ?? [];
      if (fileDataResponse?.data?.records[0]?.customerDetails) {
        data = fileDataResponse?.data?.records?.map((i) => {
          const newObj = {
            ...i,
            ...i?.customerDetails,
            ...i?.customerDetails?.physicalAddress,
            ...i?.customerDetails?.shippingAddress,
            cfa: `"${i?.cfa?.map((i) => i?.cfaCode)?.join(',')}"`,
          };

          delete newObj.creditLimitDetails;
          delete newObj.customerDetails;
          delete newObj.phone2;
          delete newObj.physicalAddress;
          delete newObj.shippingAddress;
          return newObj;
        });
      }

      if (fileDataResponse?.data?.records[0]?.productVariants) {
        data = fileDataResponse?.data?.records?.map((i) => {
          const newObj = {
            ...i,
            ...i?.productAttributes[0],
            ...i?.productVariants[0],
          };

          delete newObj.customFields;
          delete newObj.productAttributes;
          delete newObj.facets;
          delete newObj.productVariants;
          return newObj;
        });
      }

      const csvArray = data?.map(function (el) {
        const val = Object.assign({}, el);

        Object.keys(val).map(function (key) {
          if (key?.toLowerCase() !== 'workspaceid') {
            // eslint-disable-next-line no-self-assign
            val[key] = val[key];
            headers[key] = _.startCase(key);
          }
        });

        return val;
      });

      const csvReport = {
        data: csvArray ?? [],
        fields: headers,
        filename: 'uploadedFile',
      };

      saveAsCsv({ ...csvReport });
    }
  }, [fileDataResponse]);

  const CreateProductDropdown = () => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            icon={
              <View
                style={{
                  backgroundColor: '#E8F4FA',
                  borderWidth: 2,
                  borderColor: '#2C9AD9',
                  borderRadius: 4,
                  borderStyle: 'solid',
                  padding: 8,
                }}
              >
                <Text
                  style={{
                    color: '#2C9AD9',
                    fontSize: 15,
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    fontWeight: theme.fontConfig.semiBold.fontWeight,
                  }}
                >
                  + Import File&nbsp;
                  <CustomSvg
                    svg={SVGS.SmallDropdown}
                    colors={{
                      fill: '#2C9AD9',
                    }}
                  />
                </Text>
              </View>
            }
            iconStyles={{
              padding: 10,
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: hovered ? '#4481B41F' : 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom left', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                }}
              >
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Product Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMER_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Customer Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.CFA_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Cfa Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(CFA_COMMERCE_APP_ROUTES.DIVISIONS_BULK_FILE_UPLOAD)
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Division Masters
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() =>
                    navigate(
                      CFA_COMMERCE_APP_ROUTES.HEAD_DIVISIONS_BULK_FILE_UPLOAD
                    )
                  }
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Head Division Masters
                    </Text>
                  </View>
                </Pressable>
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

  const getTaskTag = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#CBC3E3',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#5100C6', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case 'failed':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#FFD6D2',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#C93631', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case 'successful':
        return (
          <View
            style={{
              padding: 2,
              backgroundColor: '#E0FFD2',
              borderRadius: 4,
              paddingHorizontal: 4,
            }}
          >
            <Text
              style={{ color: '#4F9E52', fontSize: 12, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      default:
        return <View style={{}}>-</View>;
    }
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item: any, index: any) => {
      return {
        sNO: index + 1,
        fileName: {
          title: item?.fileName ?? '',
          image: null,
          isHyperLink: true,
          navigate: () =>
            navigate(
              ALL_ROUTES_VARIABLES.BULK_IMPORT_DETAILS({
                id: item?.id,
                entity: item?.entity,
                fileName: item?.fileName,
                status: item?.status,
              })
            ),
        },
        timeOfUpload: item?.createdAt
          ? moment(item?.createdAt).format('DD/MM/YYYY hh:mm a')
          : '',
        taskType: item?.entity ? item?.entity : '',
        noOfRecords: item?.totalRecords?.toString() ? item?.totalRecords : '',
        processed: item?.processedRecords?.toString()
          ? item?.processedRecords
          : '',
        uploaded: item?.successfulRecords?.toString()
          ? item?.successfulRecords
          : '',
        failed: item?.failedRecords?.toString() ? item?.failedRecords : '',
        taskStatus: item?.status ? getTaskTag(item?.status) : '',
        actions: (
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
            <Popup
              trigger={
                <span
                  style={{
                    color: '#9295a5',
                    fontSize: 24,
                    cursor: 'pointer',
                  }}
                >
                  &#8942;
                </span>
              }
              position={['bottom right']}
              on={['click']}
              closeOnDocumentClick
              nested
            >
              <View style={styles.popupContainer}>
                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        {
                          backgroundColor: hovered ? '#4481B41F' : 'white',
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-around',
                        },
                        styles.paddingRow,
                      ]}
                      onPress={() => {
                        getUploadedFileData({
                          uploadBatchId: item?.id,
                          companyCode: companyCode,
                        });
                      }}
                    >
                      <Icon
                        type={'antdesign'}
                        name={'download'}
                        size={18}
                        style={{
                          marginTop: 2,
                          marginLeft: 3,
                          fontWeight: 'bold',
                        }}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            marginLeft: 4,
                            color: theme.text.primary,
                            ...theme.fontConfig.regular,
                          },
                        ]}
                      >
                        Download
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
              </View>
            </Popup>
          </View>
        ),
      };
    });
  };

  return (
    <LinearGradientCard cardStyle={[styles.modalContent]}>
      <>
        <View
          style={{
            paddingVertical: 5,
            paddingHorizontal: 12,
            backgroundColor: '#FFFFFF',
          }}
        >
          <CustomHeader
            left={['heading', 'customComponent']}
            right={[
              'search',
              'filter',
              'calendar',
              'other',
              'break',
              'pagination',
            ]}
            heading={{
              text: `Import Source`,
            }}
            headingStyle={{
              fontSize: 16,
              fontFamily: theme.fontConfig.bold.fontFamily,
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            filter={{
              listInputItemOptions: [],
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: renderSearchCard,
              searchData: searchData ?? [],
              showSearchCard: showSearchCard,
            }}
            customComponents={[
              <View style={[styles.flexRowCenter, { marginTop: 3 }]}>
                <View style={[styles.flexRowCenter]}>
                  <Text
                    style={{
                      color: '#5100C6',
                      fontSize: 12,
                      marginLeft: 3,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {`${
                      importsResponse?.data?.filter(
                        (i) => i?.status === 'PROCESSING'
                      )?.length ?? ''
                    } Processing`}
                  </Text>
                </View>
                <View style={[styles.flexRowCenter, { marginLeft: 5 }]}>
                  <Text
                    style={{
                      color: '#C93631',
                      fontSize: 12,
                      marginLeft: 3,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {`${
                      importsResponse?.data?.filter(
                        (i) => i?.status === 'FAILED'
                      )?.length ?? ''
                    } Failed`}
                  </Text>
                </View>
              </View>,
            ]}
            extraJSXElements={[<CreateProductDropdown />]}
          />
          <AppliedSmartFilterView />
        </View>
        {importsResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? []) ?? []}
            wrapperClassName="fixActionColumn"
          />
        )}
      </>
    </LinearGradientCard>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    marginLeft: 10,
    marginTop: 10,
    // paddingHorizontal: 20,
    width: '98.6%',
    maxHeight: '89.5vh',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
  flexRowCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  text2: {
    fontSize: 14,
    color: '#808285',
    marginBottom: 20,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    borderRadius: 5,
    marginTop: 20,
    width: '85.5%',
    marginBottom: '2%',
  },

  linearGradient: {
    borderRadius: 5,
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
  notificationsContainer: {
    // height: 364,
    width: '98%',
    display: 'flex',
    borderRadius: 4,
    borderColor: '#DFE0E0',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderStyle: 'solid',
    marginBottom: 20,
  },
  paddingRow: {
    paddingLeft: 8,
    paddingVertical: 6,
    paddingRight: 12,
  },
  popupContainer: {
    shadowColor: colors.black.color,
    shadowOpacity: 0.29,
    shadowRadius: 12,
    shadowOffset: { height: 4, width: 0 },
    backgroundColor: colors.white.color,
    borderWidth: 1,
    borderColor: '#C9CCD680',
    borderRadius: 4,
    paddingVertical: 6,
    minWidth: 100,
  },
});
