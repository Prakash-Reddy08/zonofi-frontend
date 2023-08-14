import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { CreateReturnData } from '@zonofi/seller-rtk-store';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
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
import React, { useContext, useEffect, useState } from 'react';
import { Text, TouchableOpacity, Image } from 'react-native';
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

  const userType = useGetLoggedInUserType();
  const isCfa = userType === 'cfa';

  const statusList = [
    {
      id: 'APPROVED',
      mainText: 'Accept',
      icon: <Image source={{ uri: SVGS.AcceptTick, height: 12, width: 12 }} />,
      textStyle: {
        ...theme.fontConfig.bold,
        fontSize: 10,
        color: theme.status.success,
        lineHeight: 16,
      },
    },
    {
      id: 'REJECTED',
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
  ];

  const typeList = (category: string) => {
    const list =
      category === 'expired'
        ? Object.entries(ExpiredReturnType)
        : Object.entries(NotExpiredReturnType);
    return list.map(([key, value]) => {
      return {
        id: value as string,
        mainText: key.replace(/([a-z])([A-Z])/g, '$1 $2'),
      };
    });
  };

  const getReturnType = (type: string) => {
    const allTypes = [
      ...Object.entries(ExpiredReturnType),
      ...Object.entries(NotExpiredReturnType),
    ];
    const found = allTypes.find((x) => x[1] === type);
    if (found) return found[0].replace(/([a-z])([A-Z])/g, '$1 $2');
    return '-';
  };

  useEffect(() => {
    const temp = data.map((x) => {
      return {
        ...x,
        returnType: x.returnType || typeList(x.selectedBatch.category)[0].id,
        status:
          x.status && statusList.map(({ id }) => id).includes(x?.status)
            ? x.status
            : statusList[0].id,
      };
    });
    setData(temp);
  }, []);

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const handleChange = (txt: string, id: number, field: string) => {
    const temp = data.map((x) => {
      if (x.id === id) {
        switch (field) {
          case 'returnQty':
            return { ...x, quantity: !_.isNaN(Number(txt)) ? Number(txt) : 0 };
          case 'invoice':
            return {
              ...x,
              selectedInvoice: { ...x.selectedInvoice, invoiceNumber: txt },
            };
          default:
            return x;
        }
      }
      return x;
    });

    setData(temp);
  };

  const handleSelect = (id: number, selectedId: string, field: string) => {
    const temp = data.map((x) => {
      if (x.id === id) {
        switch (field) {
          case 'invoice':
            return {
              ...x,
              selectedInvoice: x.selectedBatch?.invoiceLines?.find(
                (invoice) => invoice.invoiceId === selectedId
              ),
            };
          case 'batch':
            if (x.batches?.find((batch) => batch.id === selectedId)) {
              const batch = x.batches?.find((batch) => batch.id === selectedId);
              return {
                ...x,
                selectedBatch: batch || x.selectedBatch,
                selectedInvoice:
                  batch?.invoiceLines && !_.isEmpty(batch.invoiceLines)
                    ? batch?.invoiceLines[0]
                    : undefined,
              };
            }
            return x;
          case 'type':
            return { ...x, returnType: selectedId };
          case 'status':
            return { ...x, status: selectedId };
          default:
            return x;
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
        }) || [
          {
            id: item?.selectedBatch?.id,
            mainText: item?.selectedBatch?.batchCode,
          },
        ];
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
                onSelect: (id: number, selectedId: string) =>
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
          invoiceNumber:
            !isCfa && isEdit
              ? _.isEmpty(item.selectedBatch?.invoiceLines)
                ? {
                    default: item?.selectedInvoice?.invoiceNumber,
                    handleChange: (text: string, id: number) =>
                      handleChange(text, id, 'invoice'),
                    placeHolder: 'Enter invoice no.',
                  }
                : {
                    list: invoiceList,
                    selectedValue: {
                      id: item?.selectedInvoice?.invoiceId,
                      mainText: item?.selectedInvoice?.invoiceNumber,
                    },
                    onSelect: (id: number, selectedId: string) =>
                      handleSelect(id, selectedId, 'invoice'),
                  }
              : item?.selectedInvoice?.invoiceNumber || '-',
          category:
            item?.selectedBatch?.category === 'expired' ? (
              <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
            ) : (
              'Not Expired'
            ),
          quantity: isEdit
            ? {
                default: item?.quantity ?? 0,
                handleChange: (text: string, id: number) =>
                  handleChange(text, id, 'returnQty'),
              }
            : item?.quantity ?? 0,
          categoryExpiry: [
            item?.selectedBatch?.category === 'expired' ? (
              <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
            ) : (
              'Not Expired'
            ),
            <Text style={{ fontSize: 12 }}>
              {moment(item?.selectedBatch?.expiryDate).format('DD/MM/YYYY')}
            </Text>,
          ],
          status: isEdit
            ? {
                list: statusList,
                disable: true,
                selectedValue:
                  statusList.find((x) => x.id === item.status) || statusList[0],
                onSelect: (id: number, selectedId: string) =>
                  handleSelect(id, selectedId, 'status'),
              }
            : item?.status || '-',
          type: isEdit
            ? {
                list: typeList(item?.selectedBatch?.category),
                disable: true,
                selectedValue:
                  typeList(item?.selectedBatch?.category).find(
                    (x) => x.id === item.returnType
                  ) || typeList(item?.selectedBatch?.category)[0],
                onSelect: (id: number, selectedId: string) =>
                  handleSelect(id, selectedId, 'type'),
              }
            : getReturnType(item?.returnType || ''),
          actions: null,
          // <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          //   <Image
          //     source={{ uri: SVGS.Comment, height: 16, width: 16 }}
          //     style={{ marginHorizontal: 3 }}
          //   />
          //   <Image
          //     source={{ uri: SVGS.AddCircle, height: 16, width: 16 }}
          //     style={{ marginHorizontal: 3 }}
          //   />
          // </View>
          delete: (
            <TouchableOpacity
              onPress={() =>
                setData(
                  data.map((x) => {
                    return x.id === item.id
                      ? { ...x, deleted: true, quantity: 0 }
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
