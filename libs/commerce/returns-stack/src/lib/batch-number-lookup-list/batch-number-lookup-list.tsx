import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  Button,
  colors,
  ThemeContext,
  AllInclusiveTable,
  SHARED_SVGS,
} from '@zonofi/shared';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  BatchSearchResponse,
  ReturnOrderLine,
  UploadReturnFileResponse,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCategory,
  getSelectedCustomerDetails,
  ErrorVariants,
  getSelectedHeadDivision,
  showToast,
  useAppSelector,
  useBatchSearchMutation,
} from '@zonofi/seller-rtk-store';
import { CustomHeader } from '@zonofi/seller-design-system';
import _ from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import BatchNumberLookup, {
  BatchFlatList,
} from '../batch-number-lookup/batch-number-lookup';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getFormattedAmount } from '@zonofi/common';

export interface BatchNumberLookupListProps {
  uploadFileResponse: UploadReturnFileResponse;
  goBack: () => void;
  setUnMappedCount: (number: number) => void;
  unMappedCount: number;
  columnConfig: any;
  handleNavigate: (id: number, customerId: string) => void;
  onOpenDrawer: (id: number) => void;
}

export interface BatchList {
  id: string;
  mainText: string;
}

export const BatchNumberLookupList: React.FC<BatchNumberLookupListProps> = ({
  uploadFileResponse,
  setUnMappedCount,
  unMappedCount,
  columnConfig,
  handleNavigate,
  onOpenDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [selectedTab, setSelectedTab] = useState(0);
  const [mappedResponse, setMappedResponse] = useState<ReturnOrderLine[]>([]);
  const [mappedData, setMappedData] = useState<ReturnOrderLine[]>([]);
  const [unMappedData, setUnMappedData] = useState<ReturnOrderLine[]>([]);
  const [filteredData, setFilteredData] = useState<ReturnOrderLine[]>([]);
  const [searchBatchAPI] = useBatchSearchMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedHeadDivison = useAppSelector(getSelectedHeadDivision);
  const selectedReturnCategory = useAppSelector(getSelectedCategory);

  const [allMappedProductsBatches, setAllMappedProductsBatches] = useState<
    BatchSearchResponse[]
  >([]);
  const searchTerm = useAppSelector(getSearchKey);

  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    if (uploadFileResponse?.lines) {
      setMappedResponse(uploadFileResponse?.lines);
    }
  }, [uploadFileResponse]);

  const customerId = useMemo(
    () => selectedCustomer?.id || selectedPrincipal?.inviteId,
    [selectedCustomer, selectedPrincipal?.inviteId]
  );

  const headerDivision = useMemo(
    () => selectedHeadDivison?.id,
    [selectedHeadDivison]
  );

  const returnCategory = useMemo(
    () => selectedReturnCategory?.id,
    [selectedReturnCategory]
  );

  const getAllBatchNumbers = async (pvIds: number[]) => {
    if (pvIds.length !== 0) {
      const response = await searchBatchAPI({
        sellerWorkspace: selectedPrincipal?.sellerId,
        batchCodes: [],
        includeProduct: true,
        includeInvoice: true,
        customerId: customerId,
        doPartialSearch: false,
        productVariantIds: pvIds,
        headDivisionId: headerDivision,
        category: returnCategory,
        sendErrMsg: false,
      }).unwrap();

      if (Array.isArray(response?.response) && _.isEmpty(response?.errorMsg)) {
        setAllMappedProductsBatches(response?.response);
      } else {
        dispatch(
          showToast({
            canDisplay: true,
            message: response.errorMsg?.join(),
            responseStatus: 'WARNING',
            type: ErrorVariants.WARNING,
          })
        );
      }
    }
  };

  useEffect(() => {
    if (mappedResponse) {
      const mappedItems = mappedResponse?.filter(
        (x) => x.productVariantId !== 0
      );
      const pvIds: number[] = [];
      mappedItems?.forEach((item) => {
        pvIds.push(item?.productVariantId);
      });

      getAllBatchNumbers(pvIds);

      const mapped = mappedResponse?.filter((x) => x.productVariantId !== 0);
      setMappedData(mapped);

      const unmapped = mappedResponse?.filter((x) => x.productVariantId === 0);
      setUnMappedCount(unmapped?.length);
      setUnMappedData(unmapped);
    }
  }, [mappedResponse]);

  useEffect(() => {
    const searchterm: string = searchTerm?.toLowerCase() ?? '';
    if (searchterm !== '') {
      if (selectedTab === 0) {
        setFilteredData(
          mappedResponse.filter((item) => {
            return (
              item.batchNumber?.includes(searchterm) ||
              item?.productVariant?.name?.toLowerCase()?.includes(searchterm)
            );
          })
        );
      } else if (selectedTab === 1) {
        setFilteredData(
          mappedData.filter((item) => {
            return (
              item.batchNumber?.includes(searchterm) ||
              item?.productVariant?.name?.toLowerCase()?.includes(searchterm)
            );
          })
        );
      } else {
        setFilteredData(
          unMappedData.filter((item) => {
            return (
              item.batchNumber?.includes(searchterm) ||
              item?.productVariant?.name?.toLowerCase()?.includes(searchterm)
            );
          })
        );
      }
    } else {
      if (selectedTab === 0) {
        setFilteredData(mappedResponse);
      } else if (selectedTab === 1) {
        setFilteredData(mappedData);
      } else {
        setFilteredData(unMappedData);
      }
    }
  }, [searchTerm]);

  const tabs = [
    `All (${mappedResponse?.length ?? 0})`,
    `Mapped (${mappedData.length})`,
    `Unmapped (${unMappedData.length})`,
  ];

  useEffect(() => {
    if (selectedTab === 0) {
      setFilteredData(mappedResponse);
    } else if (selectedTab === 1) {
      setFilteredData(mappedData);
    } else {
      setFilteredData(unMappedData);
    }
  }, [mappedResponse, mappedData, unMappedData, selectedTab]);

  const getRowCellDataMap = (filteredData: ReturnOrderLine[]) => {
    return filteredData.map((item) => {
      let isMapped = false;
      if (item?.batchId !== '' && item?.batchNumber !== '') {
        isMapped = true;
      }
      const itemBatchList: BatchFlatList[] = [];

      if (isMapped) {
        allMappedProductsBatches?.forEach((batchObj) => {
          if (item?.productVariantId === batchObj?.productVariantId) {
            itemBatchList.push({
              id: batchObj?.id,
              mainText: batchObj?.batchCode,
            });
          }
        });
      }

      return {
        batchNumber: (
          <BatchNumberLookup
            // initialBatchList={itemBatchList}
            productVariantId={item?.productVariantId}
            uploadReturnFileLine={item}
            initialValue={{ id: item?.batchId, mainText: item?.batchNumber }}
            onMappingSuccess={setMappedResponse}
            cfaId={uploadFileResponse?.cfaId}
            returnOrderId={uploadFileResponse?.id}
            isMappingPage={true}
            allMappedProductsBatches={allMappedProductsBatches}
            customerId={customerId}
            // category={item?.category}
            headDivisionId={selectedHeadDivison?.id}
            category={selectedReturnCategory?.id}
          />
        ),
        productTitle: isMapped
          ? [
              item?.productVariant?.name,
              <Text
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.steelBlue.color,
                  fontSize: 12,
                }}
              >
                {item?.productVariant?.sku}
              </Text>,
            ]
          : ['-'],
        pts: isMapped ? getFormattedAmount(Number(item?.unitPrice)) : '-',
        expiryDate: isMapped
          ? moment(item?.expiryDate).format('DD/MM/YYYY')
          : '-',
        category: isMapped ? (
          item?.category?.toLowerCase() === 'expired' ||
          item?.category?.toLowerCase() === 'e' ? (
            <Text style={{ color: colors.persianRed.color }}>{'Expired'}</Text>
          ) : (
            ' Not Expired'
          )
        ) : (
          '-'
        ),
        returnQty: isMapped ? item?.quantity : '-',
        status: isMapped ? (
          <>
            <Text
              style={{
                color: theme.status.success,
                fontFamily: theme.fontConfig.medium.fontFamily,
                fontSize: 13,
              }}
            >
              Mapped
            </Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={14}
              style={styles.mappedIcon}
            />
          </>
        ) : (
          <>
            <Text
              style={{
                color: theme.status.danger,
                fontFamily: theme.fontConfig.medium.fontFamily,
                fontSize: 13,
              }}
            >
              {item.errorMsg}
            </Text>
            <Icon
              type="ionicon"
              name="warning"
              size={14}
              style={styles.unMappedIcon}
            />
          </>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    '',
    () => ({}),
    SHARED_SVGS.SortIcon,
    () => ({})
  );

  return (
    <>
      <CustomHeader
        left={['tabs', 'other']}
        right={['search']}
        tabs={{
          setSelectedTab: setSelectedTab,
          selectedTab: selectedTab,
          tabContent: tabs,
        }}
        search={{
          searchData: [],
          handleKeyEnter: () => {},
          showSearchCard: false,
          onCancelSearch: () => {},
        }}
        extraJSXElements={[
          unMappedCount > 0 ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: 10,
              }}
            >
              <Icon
                type="ionicon"
                name="sync-circle-outline"
                size={16}
                color={'#BFC0C2'}
              />
              <Text
                style={{
                  fontSize: 14,
                  ...theme.fontConfig.italic,
                  color: theme.text.primary,
                }}
              >
                Batch Lookup Incomplete
              </Text>
            </View>
          ) : (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: 10,
              }}
            >
              <Icon
                type="antdesign"
                name="checkcircle"
                size={16}
                color={'#6BBE4D'}
              />
              <Text
                style={{
                  fontSize: 14,
                  marginLeft: 5,
                  ...theme.fontConfig.italic,
                  color: theme.text.primary,
                }}
              >
                Batch Lookup Completed
              </Text>
            </View>
          ),
        ]}
      />
      <View style={[styles.table]}>
        {!_.isEmpty(filteredData) ? (
          <AllInclusiveTable
            wrapperClassName="fixActionColumn"
            columns={columns}
            data={getRowCellDataMap(filteredData ?? [])}
            minHeight={'76vh'}
          />
        ) : (
          <EmptyView
            image={SVGS.NoProducts}
            header={'No matching results are available.'}
            subHeader={''}
            minHeight={'76vh'}
          />
        )}
      </View>

      <View style={[styles.buttons]}>
        <Button
          variant={'gradient'}
          text={'Proceed to Review'}
          onPress={() =>
            handleNavigate(
              uploadFileResponse?.id,
              uploadFileResponse?.customerId
            )
          }
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.white.color,
            },
          ]}
          outerStyle={styles.addToCartOuterStyle}
        />
      </View>
    </>
  );
};

export default BatchNumberLookupList;

const styles = EStyleSheet.create({
  filters: {
    marginBottom: '1%',
    height: '8%',
    alignItems: 'center',
  },
  table: {
    flex: 1,
    marginBottom: '1%',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  ticketButton: {
    width: '25%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
  },
  ticketButtonText: {
    color: '#5281B0',
  },
  addToCartOuterStyle: {
    width: '30%',
  },
  tableHeaderContainer: {
    padding: '5%',
    textAlign: 'left',
  },
  tableHeader: {
    fontSize: 14,
    display: 'flex',
    flexWrap: 'nowrap',
  },
  tableCellContainer: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'left',
    position: 'relative',
  },
  searchProductCard: {
    zIndex: 999,
    position: 'absolute',
    // top: '100%',
    right: 2,
    width: '40%',
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    flexDirection: 'row',
    // paddingHorizontal: '6%',
    // paddingVertical: '5%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchProductCardHeader: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  searchCardContent: {},
  uploadOrderText: {
    color: '#6BBE4D',
    fontWeight: '600',
  },
  uploadOrderIcon: {
    color: '#6BBE4D',
    marginRight: '5px',
  },
  mappingIcon: {
    color: '#BFC0C2',
  },
  errorMsgWarningIcon: {
    marginRight: 5,
  },
  tableCellContainerStatus: {
    paddingLeft: '5%',
    paddingRight: 10,
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'right',
  },
  tableCellContainerOffer: {
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '7%',
    paddingBottom: '7%',
    textAlign: 'center',
  },
  findProductIcon: {
    marginLeft: 6,
  },
  mappedIcon: {
    color: '#6BBE4D',
    marginLeft: 6,
  },
  unMappedIcon: {
    color: '#E85B49',
    marginLeft: 6,
  },
  cfaIcon: {
    color: 'red',
    marginLeft: 6,
  },
  sortIcon: {
    marginLeft: 10,
    cursor: 'pointer',
  },
  ticketModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  ticketModalIconContainer: {
    marginVertical: '5%',
  },
  ticketModalTitleContainer: {
    marginVertical: '3%',
  },
  ticketModalTitle: {
    fontSize: 26,
  },
  ticketModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  ticketModalDescription: {
    fontSize: 15,
    marginVertical: '3%',
  },
  ticketModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    padding: '2%',
  },
  ticketModalButton: {
    fontSize: 15,
  },
  ticketUnmappedNumber: {},
  ticketId: {
    textDecorationLine: 'underline',
  },
  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '45%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '45%',
  },
});
