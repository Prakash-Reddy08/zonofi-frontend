import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  CreateReturnData,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  useBatchSearchMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ExpiredReturnType,
  NotExpiredReturnType,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, Image, View } from 'react-native';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';

/* eslint-disable-next-line */
export interface ReturnDraftListProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  data: CreateReturnData[];
  setData: (val: CreateReturnData[]) => void;
  isEdit?: boolean;
}

export const ReturnDraftList: React.FC<ReturnDraftListProps> = ({
  columnConfig,
  data,
  setData,
  isEdit = true,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [openDrawer, setOpenDrawer] = useState(false);
  const [productId, setProductId] = useState(0);

  const [search] = useBatchSearchMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const batchSearch = async (id: string, pvId: number) => {
    const response = await search({
      sellerWorkspace: selectedPrincipal?.sellerId,
      batchCodes: [],
      productVariantIds: [pvId],
      includeProduct: true,
      includeInvoice: true,
      customerId: selectedCustomer?.id || selectedPrincipal?.inviteId,
      doPartialSearch: true,
    }).unwrap();
    if (response) {
      const temp = data.map((x) => {
        return x.id === id ? { ...x, batches: response } : x;
      });
      setData(temp);
      return response.map((x) => {
        return { id: x.id, mainText: x.batchCode };
      });
    }
    return undefined;
  };

  const handleChange = (txt: string, id: string, field: string) => {
    const temp = data.map((x) => {
      return x.id === id
        ? field === 'returnQty'
          ? { ...x, quantity: !_.isNaN(Number(txt)) ? Number(txt) : 0 }
          : field === 'invoice'
          ? {
              ...x,
              selectedInvoice: { ...x.selectedInvoice, invoiceNumber: txt },
            }
          : x
        : x;
    });
    setData(temp);
  };

  const handleSelect = (id: string, selectedId: string, field: string) => {
    const temp = data.map((x) => {
      if (x.id === id) {
        if (field === 'invoice') {
          return {
            ...x,
            selectedInvoice: x.selectedBatch?.invoiceLines?.find(
              (invoice) => invoice.invoiceId === selectedId
            ),
          };
        }
        if (field === 'batch') {
          const batch = x.batches?.find((batch) => batch.id === selectedId);
          if (batch) {
            return {
              ...x,
              selectedBatch: batch,
              selectedInvoice:
                batch.invoiceLines && !_.isEmpty(batch.invoiceLines)
                  ? batch?.invoiceLines[0]
                  : undefined,
            };
          }
        }
      }
      return x;
    });
    setData(temp);
  };

  const getRowDataMap = (data: CreateReturnData[]) => {
    return data
      .filter((x) => !x.deleted)
      .map((item) => {
        const batchList = item?.batches?.map((x) => {
          return { id: x.id, mainText: x.batchCode };
        });
        const invoiceList = item.selectedBatch?.invoiceLines?.map((x) => {
          return { id: x.invoiceId, mainText: x.invoiceNumber };
        });
        return {
          id: item?.id,
          batchNumber: isEdit
            ? {
                list: batchList,
                selectedValue: {
                  id: item?.selectedBatch?.id,
                  mainText: item?.selectedBatch?.batchCode,
                },
                generateList: (id: string) =>
                  item.batches &&
                  item.batches?.length <= 1 &&
                  batchSearch(id, item?.productVariant?.id),
                onSelect: (id: string, selectedId: string) =>
                  handleSelect(id, selectedId, 'batch'),
              }
            : item?.selectedBatch.batchCode,
          title: [
            item?.productVariant?.name,
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: colors.steelBlue.color,
                textDecorationLine: 'underline',
                fontSize: 12,
              }}
              onPress={() => {
                setProductId(item?.productVariant?.id);
                setOpenDrawer(true);
              }}
            >
              {item?.productVariant?.sku}
            </Text>,
          ],
          expiryDate: moment(item?.selectedBatch?.expiryDate).format(
            'DD/MM/YYYY'
          ),
          pts: getFormattedAmount(
            item?.selectedInvoice?.listPrice ||
              Number(item?.selectedBatch?.listPrice)
          ),
          invoiceNumber: isEdit
            ? _.isEmpty(item.selectedBatch?.invoiceLines)
              ? {
                  default: item?.selectedInvoice?.invoiceNumber,
                  handleChange: (text: string, id: string) =>
                    handleChange(text, id, 'invoice'),
                  placeHolder: 'Enter invoice no.',
                }
              : {
                  list: invoiceList,
                  selectedValue: {
                    id: item?.selectedInvoice?.invoiceId,
                    mainText: item?.selectedInvoice?.invoiceNumber,
                  },
                  onSelect: (id: string, selectedId: string) =>
                    handleSelect(id, selectedId, 'invoice'),
                }
            : item?.selectedInvoice?.invoiceNumber,
          category:
            item?.selectedBatch?.category === 'expired' ? (
              <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
            ) : (
              'Not Expired'
            ),
          quantity: isEdit
            ? {
                default: item?.quantity ?? 0,
                handleChange: (text: string, id: string) =>
                  handleChange(text, id, 'returnQty'),
              }
            : item?.quantity ?? 0,
          status: isEdit
            ? {
                list: [
                  {
                    id: '1',
                    mainText: 'Accept',
                    icon: (
                      <Image
                        source={{ uri: SVGS.AcceptTick, height: 12, width: 12 }}
                      />
                    ),
                    textStyle: {
                      ...theme.fontConfig.bold,
                      fontSize: 10,
                      color: theme.status.success,
                      lineHeight: 16,
                    },
                  },
                  {
                    id: '2',
                    mainText: 'Reject',
                    icon: (
                      <Image
                        source={{
                          uri: SVGS.RejectCross,
                          height: 12,
                          width: 12,
                        }}
                      />
                    ),
                    textStyle: {
                      ...theme.fontConfig.bold,
                      fontSize: 10,
                      color: theme.status.danger,
                      lineHeight: 16,
                    },
                  },
                ],
                disable: true,
              }
            : '-',
          type: isEdit
            ? {
                list:
                  item?.selectedBatch?.category === 'expired'
                    ? Object.keys(ExpiredReturnType).map((x, i) => {
                        return {
                          id: i,
                          mainText: x.replace(/([a-z])([A-Z])/g, '$1 $2'),
                        };
                      })
                    : Object.keys(NotExpiredReturnType).map((x, i) => {
                        return {
                          id: i,
                          mainText: x.replace(/([a-z])([A-Z])/g, '$1 $2'),
                        };
                      }),
              }
            : '-',
          actions: (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{ uri: SVGS.Comment, height: 16, width: 16 }}
                style={{ marginHorizontal: 3 }}
              />
              <Image
                source={{ uri: SVGS.AddCircle, height: 16, width: 16 }}
                style={{ marginHorizontal: 3 }}
              />
            </View>
          ),
          delete: (
            <TouchableOpacity
              onPress={() =>
                setData(
                  data.map((x) => {
                    return x.id === item.id
                      ? { ...x, deleted: true, returnQty: 0 }
                      : x;
                  })
                )
              }
            >
              <Image source={{ uri: SVGS.DeleteIcon, height: 24, width: 24 }} />
            </TouchableOpacity>
          ),
        };
      });
  };

  return (
    <>
      <AllInclusiveTable columns={columns} data={getRowDataMap(data || [])} />
      {_.isEmpty(data) ? (
        <EmptyView
          image={SVGS.SearchView}
          header={'Search with batch number and add to Return'}
          subHeader={' '}
        />
      ) : null}
      <ProductDetailsDrawer
        open={openDrawer}
        closeDrawer={() => {
          setOpenDrawer(false);
          setProductId(0);
        }}
        selectedId={productId}
      />
    </>
  );
};

export default ReturnDraftList;
