import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getConfigByTableKey,
  useAppSelector,
  useBulkUploadMutation,
  getWorkspaceId,
  getWorkspace,
  getSearchKey,
  showToast,
  LedgerFormDetails,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Button,
  CFA_COMMERCE_APP_ROUTES,
  ErrorVariants,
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
import { CustomerSearchCard } from '@zonofi/commerce-customers-stack';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

interface LedgerUpload {
  customerCode: string;
  customerFirmName: string;
  transactionType: string;
  transactionDate: string;
  docNumber: string;
  transactionAmount?: number;
  narration: string;
  transactionReferenceCode: string;
  invoiceReferenceNumber: string;
  clearingDocNumber: string;
  clearingDate: string;
  chequeReferenceNumber: string;
  amountCleared: string;
  dueDate: string;
  erpOrderNumber: string;
}

export const BulkUploadLedger = ({ convertedData, fileName }: any) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [postLedgerBulk, ledgersResponse] = useBulkUploadMutation();

  const columnConfig = useAppSelector(getConfigByTableKey('bulkLedgerUpload'));
  const selectedConfig = columnConfig;
  const workspaceId = useAppSelector(getWorkspaceId);

  const [sortBy, setSortBy] = useState('');

  const searchText = useAppSelector(getSearchKey);

  const [editableData, setEditableData] = useState<LedgerUpload[]>([]);

  const [currentEdit, setCurrentEdit] = useState<LedgerFormDetails>({
    customerCode: '',
    customerFirmName: '',
    transactionType: '',
    docNumber: '',
    transactionAmount: 0,
    narration: '',
    transactionRefCode: '',
    invoiceRefNumber: '',
    clearingDocNumber: '',
    clearingDate: '',
    chequeRefNumber: '',
    amountCleared: '',
    dueDate: '',
    rpOrderNumber: '',
  });

  const [currentEditIndex, setCurrentEditIndex] = useState<number>();

  const [proceedModal, setProceedModal] = useState<boolean>(false);

  const [successModal, setSuccessModal] = useState<boolean>(false);

  const [showSearchCard, setShowSearchCard] = useState(true);
  const [searchData, setSearchData] = useState([]);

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

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomerSearchList('keyEnter');
    // buildData()
  };

  React.useEffect(() => {
    setShowSearchCard(true);
    getCustomerSearchList('searchTerm');
  }, [searchText]);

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

  const handleEdit = (data: LedgerUpload) => {
    const newData = editableData?.map((i: any, index: any) => {
      if (index === currentEditIndex) {
        return data;
      } else {
        return i;
      }
    });
    parseData(newData);
  };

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
            {/* <TouchableOpacity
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
              onPress={() => {
                // setIsOpenDrawer({ open: true, type: 'edit' });
                setCurrentEditIndex(index);
                // setCurrentEdit({
                //   name: item?.cfaName,
                //   code: item?.cfaCode,
                //   phone: item?.mobileNumber,
                //   email: item.email,
                //   pin: item?.pinCode,
                //   city: item?.city,
                //   address: item?.address,
                //   state: item?.state,
                //   country: item?.country ?? 'IN',
                //   divisions: item?.noOfDivisions ?? '',
                //   customers: item?.noOfCustomers ?? '',
                //   businessPan: item?.businessPan ?? '',
                //   gstNumber: item?.gstNumber ?? '',
                // });
              }}
            >
              <CustomSvg
                svg={SVGS.CreateIcon}
                colors={{
                  fill: isPharmConnect
                    ? colors.steelBlue.color
                    : theme.secondary,
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: 5,
                    color: isPharmConnect
                      ? colors.steelBlue.color
                      : theme.secondary,
                    ...theme.fontConfig.regular,
                  },
                ]}
              >
                Edit
              </Text>
            </TouchableOpacity> */}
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
            docNumberAmountClearedList: [
              {
                docNumber: item?.docNumber ? item?.docNumber : '',
                amountCleared: item?.amountCleared ? item?.amountCleared : '',
              },
            ],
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
          filter={{
            listInputItemOptions: [],
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: searchData ?? [],
            showSearchCard: showSearchCard,
          }}
        />
        <AppliedSmartFilterView />
      </View>
      {ledgersResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <View
          // @ts-ignore
          style={{ height: '100%', maxHeight: '81.5vh', overflow: 'scroll' }}
        >
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(editableData ?? []) ?? []}
            wrapperClassName="fixActionColumn"
          />
          <View style={{ marginTop: 5, marginRight: 5, alignSelf: 'flex-end' }}>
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
