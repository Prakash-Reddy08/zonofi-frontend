import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getConfigByTableKey,
  useAppSelector,
  useBulkUploadMutation,
  getWorkspace,
  getSearchKey,
  showToast,
  ErrorVariants,
  getPaginationKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { getFormattedAmount } from '@zonofi/common';
import { isUndefined } from 'lodash';

interface LedgerUpload {
  id: number;
  customerCode: string;
  customerFirmName: string;
  transactionType: string;
  transactionDate: string;
  docNumber: string;
  transactionAmount?: number;
  narration: string;
  docReferenceNumber: string;
  transactionReferenceCode: string;
  invoiceReferenceNumber: string;
  clearingDocNumber: string;
  clearingDate: string;
  docNumberAmountClearedList?: any[];
  chequeReferenceNumber: string;
  amountCleared: string;
  dueDate: string;
  erpOrderNumber: string;
}

export const BulkUploadLedger = ({ fileData, fileName, screen }: any) => {
  const navigate = useNavigate();
  const [postLedgerBulk, ledgersResponse] = useBulkUploadMutation();

  const columnConfig = useAppSelector(getConfigByTableKey('bulkLedgerUpload'));
  const searchText = useAppSelector(getSearchKey);
  const pagination = useAppSelector(getPaginationKey);
  const workspaceDetails = useAppSelector(getWorkspace);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedConfig = columnConfig;
  const companyCode = workspaceDetails?.code;

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [pageSize, setPageSize] = useState(pagination || 0);
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(1);
  const [endRecord, setEndRecord] = useState(pageSize);
  const [totalRecords, setTotalRecords] = useState(fileData?.length);
  const [convertedData, setConvertedData] = useState<LedgerUpload[]>([]);
  const [editableData, setEditableData] = useState<LedgerUpload[]>([]);
  const [proceedModal, setProceedModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [isSearchShow, setIsSearchShow] = useState(false);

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

  const parseData = async (
    data: LedgerUpload[],
    startRecord?: number,
    endRecord?: number
  ) => {
    if (startRecord && endRecord) {
      data = data?.slice(startRecord - 1, endRecord);
    }
    return data?.map((item: any) => {
      return {
        ...item,
        country: 'IN',
      };
    });
  };

  useEffect(() => {
    setConvertedData(fileData);
    setTotalRecords(fileData?.length);
  }, [fileData]);

  useEffect(() => {
    setTotalRecords(convertedData?.length);
    parseData(convertedData, startRecord, endRecord).then((res) =>
      setEditableData(res)
    );
  }, [convertedData]);

  useEffect(() => {
    setProceedModal(false);
    if (ledgersResponse?.isSuccess) {
      setSuccessModal(true);
    }
  }, [ledgersResponse]);

  React.useEffect(() => {
    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const handleDelete = (id: number) => {
    const newData = convertedData?.filter(
      (i: LedgerUpload, index: number) => i?.id !== id
    );
    setConvertedData(newData);
    parseData(newData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  };

  const getRowCellDataMap = (data: LedgerUpload[]) => {
    return data?.map((item: any, index: number) => {
      return {
        customerCode: item?.customerCode ? item?.customerCode : '',
        customerFirmName: item?.customerFirmName ? item?.customerFirmName : '',
        transactionType: item?.transactionType ? item?.transactionType : '',
        docNumber: item?.docNumber ? item?.docNumber : '',
        transactionAmount: item?.transactionAmount
          ? getFormattedAmount(item?.transactionAmount)
          : 0,
        transactionDate: item?.transactionDate ? item?.transactionDate : '',
        docReferenceNumber: item?.docReferenceNumber
          ? item?.docReferenceNumber
          : '',
        narration: item?.narration ? item?.narration : '',
        transactionReferenceCode: item?.transactionReferenceCode
          ? item?.transactionReferenceCode
          : '',
        invoiceReferenceNumber: item?.invoiceReferenceNumber
          ? item?.invoiceReferenceNumber
          : '',
        clearingDocNumber: item?.clearingDocNumber
          ? item?.clearingDocNumber
          : '',
        clearingDate: item?.clearingDate ?? '',
        chequeReferenceNumber: item?.chequeReferenceNumber
          ? item?.chequeReferenceNumber
          : '',
        amountCleared: item?.amountCleared ? item?.amountCleared : '',
        dueDate: item?.dueDate ?? '',
        erpOrderNumber: item?.erpOrderNumber ? item?.erpOrderNumber : '',
        actions: (
          <View style={{ display: 'flex', flexDirection: 'row' }}>
            <TouchableOpacity
              style={[
                {
                  display: 'flex',
                  flexDirection: 'row',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 4,
                  alignItems: 'center',
                  backgroundColor: 'inherit',
                },
              ]}
              onPress={() => handleDelete(item?.id)}
            >
              <Icon
                type={'antdesign'}
                name={'delete'}
                size={18}
                style={{
                  color: '#C93532',
                  marginTop: 2,
                  marginLeft: 3,
                  fontWeight: 'bold',
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: 5,
                    color: '#C93532',
                    marginTop: 3,
                  },
                ]}
              >
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        ),
      };
    });
  };

  const postLedger = () => {
    parseData(convertedData)?.then((res) => {
      const records = res?.map((item: LedgerUpload) => {
        return {
          ledgerDetails: [
            {
              customerCode: item?.customerCode ? item?.customerCode : '',
              customerFirmName: item?.customerFirmName
                ? item?.customerFirmName
                : '',
              transactionType: item?.transactionType
                ? item?.transactionType
                : '',
              transactionAmount: item?.transactionAmount
                ? item?.transactionAmount
                : '',
              transactionDate: item?.transactionDate
                ? item?.transactionDate
                : '',
              transactionReferenceCode: item?.transactionReferenceCode
                ? item?.transactionReferenceCode
                : '',
              narration: item?.narration ? item?.narration : '',
              cfaCode: '',
              clearingDocNumber: item?.clearingDocNumber
                ? item?.clearingDocNumber
                : '',
              invoiceReferenceNumber: item?.invoiceReferenceNumber
                ? item?.invoiceReferenceNumber
                : '',
              divisionCode: '',
              clearingDate: item?.clearingDate ?? '',
              chequeReferenceNumber: item?.chequeReferenceNumber
                ? item?.chequeReferenceNumber
                : '',
              docNumber: item?.docNumber ? item?.docNumber : '',
              docNumberAmountClearedList:
                item?.docReferenceNumber || item?.amountCleared
                  ? [
                      {
                        docNumber: item?.docReferenceNumber
                          ? item?.docReferenceNumber
                          : '',
                        amountCleared: item?.amountCleared
                          ? item?.amountCleared
                          : '',
                      },
                    ]
                  : [],
              dueDate: item?.dueDate ?? '',
              erpOrderNumber: item?.erpOrderNumber ? item?.erpOrderNumber : '',
              division: '',
            },
          ],
        };
      });

      const payload = {
        entity: 'LEDGER_DETAILS',
        records: records?.length > 0 ? records : [],
        companyCode: companyCode,
        fileName: fileName ?? '',
        workspaceId: workspaceDetails?.id ?? '',
      };

      postLedgerBulk(payload);
    });
  };

  const onChangePageNo = (newPageNo: number) => {
    if (newPageNo > pageNo) {
      setStartRecord(startRecord + pageSize);
      setEndRecord(endRecord + pageSize);
    } else {
      setStartRecord(startRecord - pageSize);
      setEndRecord(endRecord - pageSize);
    }
    setPageNo(newPageNo);
  };

  const onChangePageSize = (newPageSize: number) => {
    setPageNo(1);
    setStartRecord(1);
    setEndRecord(newPageSize);
    setPageSize(newPageSize);
  };

  useEffect(() => {
    if (ledgersResponse?.isSuccess) {
      dispatch(
        showToast({
          message: 'Bulk Ledger Uploaded!',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setTimeout(() => {
        navigate(CFA_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMERS_LIST);
      }, 1500);
    }
  }, [ledgersResponse]);

  useEffect(() => {
    let filteredData = [...convertedData];

    if (searchText?.length !== 0 && !isUndefined(searchText)) {
      onChangePageSize(20);
      const customerCode = 'customerCode';
      const customerFirmName = 'customerFirmName';
      const transactionReferenceCode = 'transactionReferenceCode';

      filteredData = filteredData.filter(
        (data) =>
          data?.[customerCode]
            ?.toLowerCase()
            ?.includes(searchText?.toLowerCase()) ||
          data?.[customerFirmName]
            ?.toLowerCase()
            .includes(searchText?.toLowerCase()) ||
          data?.[transactionReferenceCode]
            ?.toLowerCase()
            ?.includes(searchText?.toLowerCase())
      );
    }

    parseData(filteredData, startRecord, endRecord)?.then((res) =>
      setEditableData(res)
    );
  }, [convertedData, searchText, convertedData, pageNo, pageSize]);

  return (
    <>
      <View
        style={{
          paddingVertical: 5,
          paddingHorizontal: 12,
          backgroundColor: '#FFFFFF',
        }}
      >
        <CustomHeader
          left={['heading', 'other']}
          right={['search', 'filter', 'pagination']}
          heading={{
            text: `Imported ${fileData?.length} ${
              fileData?.length > 1 ? 'Transactions' : 'Transaction'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: [],
            placeholderText:
              'Search by Customer Code, Firm Name or Transaction Reference Code',
            showSearchCard: false,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalRecords,
            setPageNo: onChangePageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: onChangePageSize,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {convertedData?.length === 0 ? (
        <EmptyView
          minHeight={'0'}
          image={SVGS.NoProducts}
          header={`No ${screen} available.`}
          subHeader={''}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? [])}
            wrapperClassName="fixActionColumn"
          />
          <View
            style={{ marginRight: 5, alignSelf: 'flex-end', marginBottom: 10 }}
          >
            <Button
              variant={'gradient'}
              text={`Upload ${convertedData?.length} Transactions`}
              onPress={() => postLedger()}
              outerStyle={{ width: 180 }}
              disabled={convertedData?.length === 0}
              gradientColors={
                convertedData?.length === 0
                  ? [colors.grey.color, colors.grey.color]
                  : Object?.values(theme.gradientButton)
              }
              plainColor={theme.disabledButton.background}
              textStyle={[
                theme.fontConfig.bold,
                {
                  textAlign: 'center',
                  color: colors.white.color,
                },
              ]}
            />
          </View>
        </View>
      )}
    </>
  );
};
