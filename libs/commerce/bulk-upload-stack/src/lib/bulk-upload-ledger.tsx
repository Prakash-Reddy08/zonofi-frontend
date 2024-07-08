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
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  TableSkeleton,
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

interface LedgerUpload {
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

export const BulkUploadLedger = ({ convertedData, fileName, screen }: any) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [postLedgerBulk, ledgersResponse] = useBulkUploadMutation();

  const columnConfig = useAppSelector(getConfigByTableKey('bulkLedgerUpload'));
  const selectedConfig = columnConfig;

  const [sortBy, setSortBy] = useState('');

  const searchText = useAppSelector(getSearchKey);

  const [editableData, setEditableData] = useState<LedgerUpload[]>([]);

  const [proceedModal, setProceedModal] = useState<boolean>(false);

  const [successModal, setSuccessModal] = useState<boolean>(false);

  const [searchedData, setSearchedData] = useState<LedgerUpload[]>([]);

  const [filterEmpty, setFilterEmpty] = useState<boolean>(false);
  const [isSearchShow, setIsSearchShow] = useState(false);

  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;

  const navigate = useNavigate();

  const [sortDirection, setSortDirection] = useState('ASC');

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

  const parseData = async (data: LedgerUpload[]) => {
    const temp = data?.map((item: any) => {
      return {
        ...item,
        country: 'IN',
      };
    });
    setEditableData(temp);
  };

  useEffect(() => {
    parseData(convertedData);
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

  const getCustomerSearchList = (eventType: any) => {
    return;
  };

  React.useEffect(() => {
    getCustomerSearchList('searchTerm');
  }, [searchText]);

  const handleDelete = (ind: number) => {
    const newData = editableData?.filter(
      (i: LedgerUpload, index: number) => index !== ind
    );
    setEditableData(newData);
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
              onPress={() => handleDelete(index)}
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
    const ledgers = editableData?.map((item: LedgerUpload) => {
      return {
        ledgerDetails: [
          {
            customerCode: item?.customerCode ? item?.customerCode : '',
            customerFirmName: item?.customerFirmName
              ? item?.customerFirmName
              : '',
            transactionType: item?.transactionType ? item?.transactionType : '',
            transactionAmount: item?.transactionAmount
              ? item?.transactionAmount
              : '',
            transactionDate: item?.transactionDate ? item?.transactionDate : '',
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
      records: ledgers?.length > 0 ? ledgers : [],
      companyCode: companyCode,
      fileName: fileName ?? '',
      workspaceId: workspaceDetails?.id ?? '',
    };

    postLedgerBulk(payload);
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
    let filteredData = [...editableData];

    if (searchText) {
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

    if (searchText?.length && filteredData?.length === 0) {
      setFilterEmpty(true);
    } else {
      setFilterEmpty(false);
      setSearchedData(filteredData);
    }
  }, [editableData, searchText]);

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
          right={['search', 'filter']}
          heading={{
            text: `Imported ${editableData?.length} ${
              editableData?.length > 1 ? 'Transactions' : 'Transaction'
            }`,
          }}
          headingStyle={{
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: () => <></>,
            searchData: searchedData,
            placeholderText:
              'Search by Customer Code, Firm Name or Transaction Reference Code',
            showSearchCard: false,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {ledgersResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : filterEmpty ? (
        <EmptyView
          minHeight={'85.5vh'}
          image={SVGS.NoProducts}
          header={`No ${screen} available.`}
          subHeader={''}
        />
      ) : (
        <View
          // @ts-ignore
          style={{ height: '100%', maxHeight: '80vh' }}
        >
          <AllInclusiveTable
            columns={columns}
            data={
              getRowCellDataMap(
                searchedData?.length > 0 ? searchedData : editableData ?? []
              ) ?? []
            }
            wrapperClassName="fixActionColumn"
          />
          <View
            style={{ marginRight: 5, alignSelf: 'flex-end', marginBottom: 10 }}
          >
            <Button
              variant={'gradient'}
              text={`Upload ${editableData?.length} Transactions`}
              onPress={() => postLedger()}
              outerStyle={{ width: 180 }}
              disabled={editableData?.length === 0}
              gradientColors={
                editableData?.length === 0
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
