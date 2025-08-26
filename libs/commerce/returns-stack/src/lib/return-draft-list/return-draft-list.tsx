import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  BatchSearchResponse,
  CreateReturnData,
  ErrorVariants,
  LoggedInUserType,
  dispatch,
  getSelectedCategory,
  showToast,
  useAppSelector,
  ColumnConfig,
  ColumnKey,
  CategoryEnum,
  ReturnOrderLineStatusEnum,
} from '@zonofi/seller-rtk-store';
import { v4 as uuid } from 'uuid';
import {
  canAddChild,
  getReturnRowStyle,
  getReturnType,
  typeList,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  CustomSvg,
  ReturnTypeEnum,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _, { cloneDeep } from 'lodash';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, Image, View } from 'react-native';
import BatchNumberLookup from '../batch-number-lookup/batch-number-lookup';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import ReturnCommentPopUp from '../return-comment-pop-up/return-comment-pop-up';
import { getFormattedAmount } from '@zonofi/common';
import { DeleteWarningModal } from '@zonofi/commerce-common';

/* eslint-disable-next-line */
export interface ReturnDraftListProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  data: CreateReturnData[];
  setData: (val: CreateReturnData[]) => void;
  headDivisionId: string;
  customerId: string;
  isEdit?: boolean;
  loggedInUserType?: LoggedInUserType;
  category?: string;
  status?: string;
}

export const ReturnDraftList: React.FC<ReturnDraftListProps> = ({
  columnConfig,
  data,
  setData,
  isEdit = true,
  customerId,
  headDivisionId,
  loggedInUserType,
  category = '',
  status,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [openDrawer, setOpenDrawer] = useState(false);
  const [productId, setProductId] = useState(0);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [deleteLineId, setDeleteLineId] = useState<string | number>('');
  const selectedCategory = useAppSelector(getSelectedCategory);

  const getStatusIconStyle = (type: string) => {
    if (
      type?.toLowerCase() === ReturnOrderLineStatusEnum.Accepted?.toLowerCase()
    ) {
      return { icon: SVGS.AcceptTick, color: theme.status.success };
    } else {
      return { icon: SVGS.RejectCross, color: theme.status.danger };
    }
  };

  const statusList = Object.entries(ReturnOrderLineStatusEnum).map(([k, v]) => {
    return {
      id: v,
      mainText: k,
      icon: (
        <CustomSvg
          svg={getStatusIconStyle(v).icon}
          height={12}
          width={12}
          colors={{}}
        />
      ),
      textStyle: {
        ...theme.fontConfig.bold,
        fontSize: 10,
        color: getStatusIconStyle(v).color,
        lineHeight: 16,
      },
    };
  });

  const columns = useReactTableCell(
    columnConfig,
    () => ({}),
    '',
    () => ({}),
    '',
    () => ({})
  );

  const onAddChild = (parentData: CreateReturnData, parentIndex: number) => {
    const childId = uuid();
    const newData = cloneDeep(data);
    const newParentData = cloneDeep(data[parentIndex]);
    if (newParentData.childCount) {
      newParentData.childCount += 1;
      newParentData.childIds && newParentData.childIds.push(childId);
    } else {
      newParentData.childCount = 1;
      newParentData.isParent = true;
      newParentData.childIds = [childId];
    }

    const newChildData = {
      ...data[parentIndex],
      id: childId,
      quantity: 0,
      isParent: false,
      isChild: true,
      isLastChild: true,
      childIds: undefined,
      parentIndex,
      returnOrderLineId: undefined,
      comments: undefined,
      error: 'Type is duplicate',
      edited: true,
    };

    const prevLastChildIndex =
      parentIndex + (data[parentIndex].childCount ?? 0);

    //  updated prev lastChild;
    if (prevLastChildIndex !== parentIndex) {
      newData[prevLastChildIndex].isLastChild = false;
    }

    // update the parent
    newData[parentIndex] = newParentData;

    // append new child
    newData.splice(parentIndex + newParentData.childCount, 0, newChildData);

    setData(newData);
  };

  const onDeleteChild = (item: CreateReturnData) => {
    const newData = [...data];
    const index = newData.findIndex((x) => x.id === item.id);
    const parentIndex = item.parentIndex as number;
    const parentData = newData[parentIndex];

    // remove child Id from childIds array of Parents.
    if (parentData.childIds) {
      parentData.childIds = parentData.childIds.filter(
        (id) => newData[index].id !== id
      );
    }

    const newChildCount = (newData[parentIndex].childCount as number) - 1;

    if (newChildCount <= 0) {
      newData[parentIndex].isParent = false;
    } else if (
      index ===
      parentIndex + (newData[parentIndex].childCount as number)
    ) {
      newData[index - 1].isLastChild = true;
    }

    newData[parentIndex].childCount = newChildCount;

    // remove the current child from the group,
    // add it at the end and mark it as deleted if it has returnOrderLineId else just delete it
    if (newData[index].returnOrderLineId) {
      newData[index].isChild = false;
      newData[index].isLastChild = undefined;
      newData[index].parentIndex = undefined;
      const deletedLine = {
        ...newData[index],
        quantity: 0,
        deleted: true,
        edited: true,
      };

      newData.splice(index, 1);
      newData.push(deletedLine);
    } else {
      newData.splice(index, 1);
    }
    setData(newData);
  };

  const handleChange = (txt: string, id: number | string, field: string) => {
    const dataMap = new Map(data.map((item) => [item.id, item]));
    const x = dataMap.get(id);

    if (x) {
      switch (field) {
        case 'returnQty': {
          const newQty = !isNaN(Number(txt)) ? Number(txt) : 0;
          x.quantity = newQty;
          x.edited = true;
          break;
        }
        case 'invoice':
          x.selectedInvoice = { invoiceNumber: txt };
          x.edited = true;
          break;
        case 'comment':
          x.comments = [{ ...(x.comments?.[0] || {}), comment: txt }];
          // x.comments = txt?.length
          //   ? [{ ...(x.comments?.[0] || {}), comment: txt }]
          //   : [];
          x.edited = true;
          break;
      }
    }

    setData(Array.from(dataMap.values()));
  };

  const handleSelect = async (
    id: number | string,
    selectedId: string,
    field: string,
    searchResponseBatchItem?: BatchSearchResponse
  ) => {
    const combinationsMap = new Map<string, boolean>();
    const dataMap = new Map(data.map((item) => [item.id, item]));
    const x = dataMap.get(id);

    if (x) {
      switch (field) {
        case 'invoice': {
          const invoice = x.selectedBatch?.invoiceLines?.find(
            (invoice) => invoice.invoiceId === selectedId
          );
          x.selectedInvoice = invoice;
          break;
        }
        case 'batch': {
          const batch =
            x.batches?.find((b) => b.id === selectedId) ||
            (x.parentIndex &&
              data[x.parentIndex]?.batches?.find((b) => b.id === selectedId));

          if (batch) {
            x.selectedBatch = batch;
            x.selectedInvoice =
              batch.invoiceLines && batch.invoiceLines.length
                ? batch.invoiceLines[0]
                : undefined;
            x.edited = true;
          } else if (searchResponseBatchItem?.id === selectedId) {
            x.selectedBatch = searchResponseBatchItem;
            x.selectedInvoice = undefined;
            x.productVariant = {
              id: searchResponseBatchItem?.productVariant?.id ?? 0,
              sku: searchResponseBatchItem?.productVariant?.sku ?? '',
              listPrice: x?.productVariant?.listPrice || '',
              name: searchResponseBatchItem?.productVariant?.skuName || '',
            };
            x.edited = true;
          }
          break;
        }
        case 'type':
          x.returnType = selectedId;
          x.status =
            statusLookupTable[
              findEnumKeyIgnoreCase(CategoryEnum, x.selectedBatch.category)
            ]?.[selectedId as ReturnTypeEnum] || x.status;
          x.edited = true;
          break;
        case 'status':
          x.status = selectedId;
          x.edited = true;
          break;
        default:
          break;
      }
      if (field === 'type' || field === 'status') {
        const editingBatchItem = data.find((x) => x.id === id);

        if (editingBatchItem) {
          const isSameBatchAndVariant =
            x.selectedBatch.id === editingBatchItem.selectedBatch.id &&
            x.productVariant.id === editingBatchItem.productVariant.id;

          const combinationKey = `${x.selectedBatch.id}-${x.productVariant.id}-${x.returnType}-${x.status}`;

          if (isSameBatchAndVariant && combinationsMap.has(combinationKey)) {
            x.error = 'Type is duplicate';
          } else {
            x.error = '';
            combinationsMap.set(combinationKey, true);
          }
        }
      }
    }
    setData(Array.from(dataMap.values()));
  };

  function findEnumKeyIgnoreCase<T extends object>(
    enumObject: T,
    target: string
  ): T[keyof T] {
    const keys = Object.keys(enumObject) as (keyof T)[];
    const foundKey = keys.find(
      (key) => String(key).toLowerCase() === target.toLowerCase()
    );
    return foundKey === undefined ? enumObject[keys[0]] : enumObject[foundKey];
  }

  const statusLookupTable: Record<
    CategoryEnum,
    Partial<Record<ReturnTypeEnum, string>>
  > = {
    [CategoryEnum.NotExpired]: {
      [ReturnTypeEnum.Damaged]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.IncorrectProduct]: ReturnOrderLineStatusEnum.Rejected,
      [ReturnTypeEnum.RejectedByPolicy]: ReturnOrderLineStatusEnum.Rejected,
      [ReturnTypeEnum.NotSold]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.NotReceived]: ReturnOrderLineStatusEnum.Rejected,
      [ReturnTypeEnum.PurchaseReturn]: ReturnOrderLineStatusEnum.Accepted,
      // [ReturnTypeEnum.NonDamaged]: ReturnOrderLineStatusEnum.Accepted,
    },
    [CategoryEnum.Expired]: {
      [ReturnTypeEnum.Damaged]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.PurchaseReturn]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.RejectedByPolicy]: ReturnOrderLineStatusEnum.Rejected,
      [ReturnTypeEnum.NearExpiry]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.IncorrectProduct]: ReturnOrderLineStatusEnum.Rejected,
      [ReturnTypeEnum.NotSold]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.NotReceived]: ReturnOrderLineStatusEnum.Rejected,
    },
  };

  const deleteReturnLine = (id: string | number) => {
    dispatch(
      showToast({
        canDisplay: true,
        type: ErrorVariants.SUCCESS,
        message: 'Return line deleted successfully',
        responseStatus: 'SUCCESS',
      })
    );
    setData(
      data.map((x) => {
        return x.id === id
          ? { ...x, deleted: true, quantity: 0, edited: true }
          : x;
      })
    );
  };

  const deletePress = (id: string | number) => {
    setOpenWarningModal(true);
    setDeleteLineId(id);
  };

  const updateReturnLine = (
    itemRowId: string | number,
    selectedBatchId: string,
    selectedBatch: BatchSearchResponse
  ) => {
    handleSelect(itemRowId, selectedBatchId, 'batch', selectedBatch);
  };

  const getRowDataMap = (data: CreateReturnData[]) => {
    return data
      .map((item, index) => {
        if (item.deleted) return null;

        return {
          id: item.id,
          batchNumber: isEdit ? (
            <BatchNumberLookup
              productVariantId={item.productVariant?.id}
              updateReturnLine={updateReturnLine}
              initialValue={{
                id: item.selectedBatch?.id,
                mainText: item.selectedBatch?.batchCode,
              }}
              isMappingPage={false}
              itemRowId={item.id}
              customerId={customerId}
              headDivisionId={headDivisionId}
              category={category}
            />
          ) : (
            item.selectedBatch?.batchCode || '-'
          ),
          title: [
            item.productVariant?.name,
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: colors.steelBlue.color,
                fontSize: 12,
              }}
            >
              {item.productVariant?.sku}
            </Text>,
          ],
          expiryDate:
            item.productVariant?.id && item.selectedBatch?.expiryDate
              ? moment(item.selectedBatch.expiryDate).format('DD/MM/YYYY')
              : '-',
          pts:
            item.productVariant?.id && item.selectedBatch?.id !== ''
              ? getFormattedAmount(
                  item.selectedInvoice?.listPrice ||
                    Number(item.selectedBatch.listPrice)
                )
              : '-',
          invoiceNumber:
            item.productVariant?.id && item.selectedBatch?.id !== ''
              ? isEdit
                ? _.isEmpty(item.selectedBatch?.invoiceLines)
                  ? {
                      default: item.selectedInvoice?.invoiceNumber || '',
                      handleChange: (text: string, id: number) =>
                        handleChange(text, id, 'invoice'),
                      placeHolder: 'Enter invoice no.',
                    }
                  : {
                      list: item?.selectedBatch?.invoiceLines?.map(
                        ({ invoiceId, invoiceNumber }) => ({
                          id: invoiceId,
                          mainText: invoiceNumber,
                        })
                      ),
                      selectedValue: {
                        id: item.selectedInvoice?.invoiceId,
                        mainText: item.selectedInvoice?.invoiceNumber,
                      },
                      onSelect: (id: number, selectedId: string) =>
                        handleSelect(id, selectedId, 'invoice'),
                    }
                : item.selectedInvoice?.invoiceNumber || '-'
              : '-',
          category:
            item.productVariant?.id && item.selectedBatch?.id !== '' ? (
              item.selectedBatch?.category === 'Expired' ? (
                <Text style={{ color: theme.status.danger }}>Expired</Text>
              ) : (
                'Not Expired'
              )
            ) : (
              '-'
            ),
          quantity: isEdit
            ? {
                default: item.productVariant?.id ? item.quantity : '-',
                handleChange: (text: string, id: number) =>
                  handleChange(text, id, 'returnQty'),
                type: 'number',
                disable: !item.productVariant?.id,
              }
            : item.productVariant?.id
              ? item.quantity
              : '-',
          categoryExpiry: [
            item.productVariant?.id && item.selectedBatch?.id !== '' ? (
              item.selectedBatch?.category === 'Expired' ? (
                <Text style={{ color: theme.status.danger }}>Expired</Text>
              ) : (
                'Not Expired'
              )
            ) : (
              '-'
            ),
            item.productVariant?.id && item.selectedBatch?.id !== '' ? (
              <Text style={{ fontSize: 12 }}>
                {moment(item.selectedBatch.expiryDate).format('DD/MM/YYYY')}
              </Text>
            ) : (
              '-'
            ),
          ],
          status:
            item.productVariant?.id && item.selectedBatch?.id !== '' ? (
              isEdit ? (
                {
                  list: statusList,
                  disableActiveOptionSetting:
                    loggedInUserType === 'cfa' ? ['IP', 'NR', 'RBP'] : false,
                  disable: true,
                  selectedValue:
                    statusList.find((x) => x.id === item.status) ||
                    statusList[1],
                  onSelect: (id: number, selectedId: string) =>
                    handleSelect(id, selectedId, 'status'),
                }
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <CustomSvg
                    svg={
                      getStatusIconStyle(
                        statusList.find((x) => x.id === item.status)
                          ?.mainText || statusList[0].mainText
                      ).icon
                    }
                    height={12}
                    width={12}
                    colors={{}}
                  />
                  <Text
                    style={{
                      ...theme.fontConfig.bold,
                      fontSize: 14,
                      color: getStatusIconStyle(
                        statusList.find((x) => x.id === item.status)
                          ?.mainText || statusList[0].mainText
                      ).color,
                      lineHeight: 16,
                    }}
                  >
                    {statusList.find((x) => x.id === item.status)?.mainText ||
                      statusList[0].mainText}
                  </Text>
                </View>
              )
            ) : (
              '-'
            ),
          type:
            item?.productVariant?.id && item?.selectedBatch?.id !== ''
              ? isEdit
                ? {
                    list: typeList(item?.selectedBatch?.category).filter((x) =>
                      item.returnType === ReturnTypeEnum.NearExpiry
                        ? x
                        : x.id !== ReturnTypeEnum.NearExpiry
                    ),
                    disable: true,
                    disabledClick:
                      item.returnType === ReturnTypeEnum.NearExpiry,
                    selectedValue:
                      typeList(item?.selectedBatch?.category).find(
                        (x) => x.id === item.returnType
                      ) || typeList(item?.selectedBatch?.category)[0],
                    onSelect: (id: number, selectedId: string) =>
                      handleSelect(id, selectedId, 'type'),
                    error: item?.error,
                  }
                : getReturnType(item?.returnType || '')
              : '-',
          actions: (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-end',
              }}
            >
              <ReturnCommentPopUp
                disabled={status === 'DRAFT'}
                onSubmit={(txt) => handleChange(txt, item?.id, 'comment')}
                comment={
                  !_.isUndefined(item?.comments)
                    ? item?.comments[0]?.comment
                    : ''
                }
              />

              {item.isChild && (
                <TouchableOpacity onPress={() => onDeleteChild(item)}>
                  <CustomSvg
                    svg={SVGS.DeleteIcon}
                    height={24}
                    width={24}
                    colors={{}}
                  />
                </TouchableOpacity>
              )}
              {canAddChild(item, data) && (
                <TouchableOpacity onPress={() => onAddChild(item, index)}>
                  <CustomSvg
                    svg={SVGS.AddCircle}
                    colors={{}}
                    height={16}
                    width={16}
                  />
                </TouchableOpacity>
              )}
              {!item.isParent && !item.isChild ? (
                <TouchableOpacity onPress={() => deletePress(item.id)}>
                  <CustomSvg
                    svg={SVGS.DeleteIcon}
                    colors={{}}
                    height={24}
                    width={24}
                  />
                </TouchableOpacity>
              ) : null}
            </View>
          ),
          delete: (
            <TouchableOpacity onPress={() => deletePress(item.id)}>
              <CustomSvg
                svg={SVGS.DeleteIcon}
                colors={{
                  fill: theme.text.primary,
                }}
                height={24}
                width={24}
              />
            </TouchableOpacity>
          ),
          isParent: item.isParent,
          childCount: item.childCount,
          isChild: item.isChild,
          isLastChild: item.isLastChild,
          parentIndex: item.parentIndex,
          style: getReturnRowStyle(item),
          footer:
            item.comments?.length && item.comments[0].comment?.trim().length ? (
              <View>
                <Text
                  style={{
                    ...theme.fontConfig.regular,
                    fontSize: 10,
                    color: colors.gray.primary,
                    paddingTop: 5,
                    paddingBottom: 6,
                  }}
                >
                  {`CFA Comment: `}
                  <Text style={{ color: theme.text.primary }}>
                    {item.comments[0].comment.trim()}
                  </Text>
                </Text>
              </View>
            ) : null,
        };
      })
      .filter(Boolean);
  };

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowDataMap(data || [])}
        minHeight={'75vh'}
        maxHeight={'75vh'}
        TableStyles={{
          borderCollapse: 'collapse',
        }}
      />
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
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={
          <Text>Are you sure you want to delete this batch?</Text>
        }
        onClose={() => {
          setOpenWarningModal(false);
          setDeleteLineId('');
        }}
        deleteHandler={() => {
          setOpenWarningModal(false);
          deleteReturnLine(deleteLineId);
          setDeleteLineId('');
        }}
      />
    </>
  );
};

export default ReturnDraftList;
