import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  BatchSearchResponse,
  CreateReturnData,
  ErrorVariants,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useBatchSearchMutation,
} from '@zonofi/seller-rtk-store';
import { v4 as uuid } from 'uuid';
import {
  canAddChild,
  getReturnRowStyle,
  getReturnType,
  loggedInUserType,
  typeList,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  CategoryEnum,
  ColumnConfig,
  ColumnKey,
  ReturnOrderLineStatusEnum,
  ReturnTypeEnum,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import _, { cloneDeep } from 'lodash';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import { Text, TouchableOpacity, Image, View } from 'react-native';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';
import { Divider } from 'react-native-paper';
import ReturnCommentPopUp from '../return-comment-pop-up/return-comment-pop-up';
import BatchNumberLookup from '../batch-number-lookup/batch-number-lookup';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';
import HeaddivisionsTags from '../headdivisions-tags/headdivisions-tags';

/* eslint-disable-next-line */
export interface ReturnDraftListProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  data: CreateReturnData[];
  setData: (val: CreateReturnData[]) => void;
  headDivisionId: string;
  customerId: string;
  isEdit?: boolean;
  loggedInUserType?: loggedInUserType;
  category?: string;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [openDrawer, setOpenDrawer] = useState(false);
  const [productId, setProductId] = useState(0);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [deleteLineId, setDeleteLineId] = useState<string | number>('');

  const [searchBatchAPI] = useBatchSearchMutation();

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
        <Image
          source={{ uri: getStatusIconStyle(v).icon, height: 12, width: 12 }}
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
      const deletedLine = { ...newData[index], quantity: 0, deleted: true };

      newData.splice(index, 1);
      newData.push(deletedLine);
    } else {
      newData.splice(index, 1);
    }
    setData(newData);
  };

  const handleChange = (txt: string, id: number | string, field: string) => {
    const temp = data.map((x) => {
      if (x.id === id) {
        switch (field) {
          case 'returnQty': {
            const newQnty = !_.isNaN(Number(txt)) ? Number(txt) : 0;
            return { ...x, quantity: newQnty, edited: true };
          }
          case 'invoice':
            return {
              ...x,
              selectedInvoice: { ...x.selectedInvoice, invoiceNumber: txt },
              edited: true,
            };
          case 'comment':
            return {
              ...x,
              comments: x.comments?.length
                ? [{ ...x.comments[0], comment: txt }]
                : txt?.length !== 0
                ? [{ comment: txt }]
                : [],
              edited: true,
            };
          default:
            return x;
        }
      }
      return x;
    });

    setData(temp);
  };

  const handleSelect = async (
    id: number | string,
    selectedId: string,
    field: string,
    searchResponseBatchItem?: BatchSearchResponse
  ) => {
    let temp = await Promise.all(
      data.map(async (x) => {
        const parentData =
          !_.isUndefined(x.parentIndex) && !_.isNull(x.parentIndex)
            ? data?.[x?.parentIndex]
            : undefined;
        const isChildCase =
          !_.isUndefined(x.parentIndex) &&
          !_.isNull(x.parentIndex) &&
          parentData?.id === id;
        // let isDuplicate = true;
        if (x.id === id || (isChildCase && field === 'batch')) {
          switch (field) {
            case 'invoice':
              return {
                ...x,
                selectedInvoice: x.selectedBatch?.invoiceLines?.find(
                  (invoice) => invoice.invoiceId === selectedId
                ),
                edited: true,
              };
            case 'batch': {
              if (x.batches?.find((batch) => batch.id === selectedId)) {
                const batch = x.batches?.find(
                  (batch) => batch.id === selectedId
                );
                return {
                  ...x,
                  selectedBatch: batch || x.selectedBatch,
                  selectedInvoice:
                    batch?.invoiceLines && !_.isEmpty(batch.invoiceLines)
                      ? batch?.invoiceLines[0]
                      : undefined,
                  edited: true,
                };
              }
              // child case
              if (
                parentData?.batches?.find(
                  (batch: any) => batch.id === selectedId
                )
              ) {
                const batch = parentData?.batches?.find(
                  (batch: any) => batch.id === selectedId
                );
                return {
                  ...x,
                  selectedBatch: batch || x.selectedBatch,
                  selectedInvoice:
                    batch?.invoiceLines && !_.isEmpty(batch.invoiceLines)
                      ? batch?.invoiceLines[0]
                      : undefined,
                  edited: true,
                };
              }
              if (searchResponseBatchItem?.id === selectedId) {
                if (searchResponseBatchItem?.productVariant && customerId) {
                  const productBatches = await searchBatchAPI({
                    sellerWorkspace: selectedPrincipal?.sellerId,
                    batchCodes: [],
                    productVariantIds: [
                      searchResponseBatchItem?.productVariant?.id,
                    ],
                    includeProduct: true,
                    includeInvoice: true,
                    customerId: customerId,
                    doPartialSearch: false,
                    headDivisionId: headDivisionId,
                    category: category,
                  })
                    .unwrap()
                    .then((res) => {
                      if (!_.isEmpty(res.errorMsg)) {
                        dispatch(
                          showToast({
                            canDisplay: true,
                            message: res.errorMsg?.join(),
                            responseStatus: 'WARNING',
                            type: ErrorVariants.WARNING,
                          })
                        );
                        return [];
                      }
                      return res.response;
                    });

                  return {
                    ...x,
                    batches: productBatches,
                    productVariant: {
                      id: searchResponseBatchItem?.productVariant?.id ?? 0,
                      sku: searchResponseBatchItem?.productVariant?.sku ?? '',
                      listPrice: x?.productVariant?.listPrice || '',
                      name:
                        searchResponseBatchItem?.productVariant?.skuName || '',
                    },
                    selectedBatch: searchResponseBatchItem || x.selectedBatch,
                    selectedInvoice: undefined, // need to work
                    edited: true,
                  };
                }
              }
              return x;
            }
            case 'type': {
              const categoryEnum = findEnumKeyIgnoreCase(
                CategoryEnum,
                x.selectedBatch.category
              );
              // isDuplicate = checkDuplicate({
              //   ...x,
              //   returnType: selectedId,
              //   status:
              //     statusLookupTable[categoryEnum]?.[
              //       selectedId as ReturnTypeEnum
              //     ] || x.status,
              // });
              return {
                ...x,
                returnType: selectedId,
                status:
                  statusLookupTable[categoryEnum]?.[
                    selectedId as ReturnTypeEnum
                  ] || x.status,
                edited: true,
                // error: isDuplicate ? 'Type is duplicate' : '',
              };
            }
            case 'status':
              // isDuplicate = checkDuplicate({
              //   ...x,
              //   status: selectedId,
              // });
              return {
                ...x,
                status: selectedId,
                edited: true,
                // error: isDuplicate ? 'Type is duplicate' : '',
              };
            default:
              return x;
          }
        }
        return x;
      })
    );
    if (field === 'type' || field === 'status') {
      const editingBatchItem = temp.filter((x) => x.id === id)[0];
      // let sameBatches = temp.filter(
      //   (x) =>
      //     x.selectedBatch.id === editingBatchItem.selectedBatch.id &&
      //     x.productVariant.id === editingBatchItem.productVariant.id
      // );
      const combinations: string[] = [];
      temp.forEach((obj) => {
        if (
          obj.selectedBatch.id === editingBatchItem.selectedBatch.id &&
          obj.productVariant.id === editingBatchItem.productVariant.id
        ) {
          if (
            combinations.find(
              (x) =>
                x ===
                `${editingBatchItem.selectedBatch.id}-${editingBatchItem.productVariant.id}-${obj.returnType}-${obj.status}`
            )
          ) {
            obj.error = 'Type is duplicate';
          } else {
            obj.error = '';
            combinations.push(
              `${editingBatchItem.selectedBatch.id}-${editingBatchItem.productVariant.id}-${obj.returnType}-${obj.status}`
            );
          }
        }
      });
      temp = [...temp];
    }
    setData(temp);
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
      // [ReturnTypeEnum.Damaged]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.IncorrectProduct]: ReturnOrderLineStatusEnum.Rejected,
      [ReturnTypeEnum.RejectedByPolicy]: ReturnOrderLineStatusEnum.Rejected,
      // [ReturnTypeEnum.NotSold]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.NotReceived]: ReturnOrderLineStatusEnum.Rejected,
      // [ReturnTypeEnum.NonDamaged]: ReturnOrderLineStatusEnum.Accepted,
    },
    [CategoryEnum.Expired]: {
      // [ReturnTypeEnum.Damaged]: ReturnOrderLineStatusEnum.Accepted,
      // [ReturnTypeEnum.PurchaseReturn]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.RejectedByPolicy]: ReturnOrderLineStatusEnum.Rejected,
      // [ReturnTypeEnum.NearExpiry]: ReturnOrderLineStatusEnum.Accepted,
      [ReturnTypeEnum.IncorrectProduct]: ReturnOrderLineStatusEnum.Rejected,
      // [ReturnTypeEnum.NotSold]: ReturnOrderLineStatusEnum.Accepted,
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

  const checkDuplicate = (item?: CreateReturnData) => {
    const filtered = data?.filter(
      (x) =>
        x.id !== item?.id && x.selectedBatch?.id === item?.selectedBatch?.id
    );
    const check = filtered.some(
      (x) => item?.status === x.status && item?.returnType === x.returnType
    );
    return check;
  };

  const getRowDataMap = (data: CreateReturnData[]) => {
    return data
      .filter((x) => !x.deleted)
      .map((item, index) => {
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
          batchNumber: isEdit ? (
            <BatchNumberLookup
              initialBatchList={batchList}
              updateReturnLine={updateReturnLine}
              initialValue={{
                id: item?.selectedBatch?.id,
                mainText: item?.selectedBatch?.batchCode,
              }}
              isMappingPage={false}
              itemRowId={item.id}
              customerId={customerId}
              headDivisionId={headDivisionId}
              category={category}
            />
          ) : (
            item?.selectedBatch.batchCode
          ),
          title: [
            item?.productVariant?.name,
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: colors.steelBlue.color,
                // textDecorationLine: 'underline',
                fontSize: 12,
              }}
              // onPress={() => {
              //   setProductId(item?.productVariant?.id);
              //   setOpenDrawer(true);
              // }}
            >
              {item?.productVariant?.sku}
            </Text>,
          ],
          expiryDate:
            item?.productVariant?.id && item?.selectedBatch?.expiryDate
              ? moment(item?.selectedBatch?.expiryDate).format('DD/MM/YYYY')
              : '-',
          pts:
            item?.productVariant?.id && item?.selectedBatch?.id !== ''
              ? getFormattedAmount(
                  item?.selectedInvoice?.listPrice ||
                    Number(item?.selectedBatch?.listPrice)
                )
              : '-',
          invoiceNumber:
            item?.productVariant?.id && item?.selectedBatch?.id !== ''
              ? isEdit
                ? _.isEmpty(item.selectedBatch?.invoiceLines)
                  ? {
                      default: item?.selectedInvoice?.invoiceNumber || '',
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
                : item?.selectedInvoice?.invoiceNumber || '-'
              : '-',
          category:
            item?.productVariant?.id && item?.selectedBatch?.id !== '' ? (
              item?.selectedBatch?.category === 'expired' ? (
                <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
              ) : (
                'Not Expired'
              )
            ) : (
              '-'
            ),
          quantity: isEdit
            ? {
                default: item?.productVariant?.id ? item?.quantity : '-',
                handleChange: (text: string, id: number) =>
                  handleChange(text, id, 'returnQty'),
                type: 'number',
                disable: !item?.productVariant?.id,
              }
            : item?.productVariant?.id
            ? item?.quantity
            : '-',
          categoryExpiry: [
            item?.productVariant?.id && item?.selectedBatch?.id !== '' ? (
              item?.selectedBatch?.category === 'expired' ? (
                <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
              ) : (
                'Not Expired'
              )
            ) : (
              '-'
            ),
            item?.productVariant?.id && item?.selectedBatch?.id !== '' ? (
              <Text style={{ fontSize: 12 }}>
                {moment(item?.selectedBatch?.expiryDate).format('DD/MM/YYYY')}
              </Text>
            ) : (
              '-'
            ),
          ],
          status:
            item?.productVariant?.id && item?.selectedBatch?.id !== '' ? (
              isEdit ? (
                {
                  list: statusList,
                  disableActiveOptionSetting:
                    loggedInUserType === 'cfa' ? ['IP', 'NR'] : false,
                  disable: true,
                  selectedValue:
                    statusList.find((x) => x.id === item.status) ||
                    statusList[1],
                  onSelect: (id: number, selectedId: string) =>
                    handleSelect(id, selectedId, 'status'),
                }
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={{
                      uri: getStatusIconStyle(
                        statusList.find((x) => x.id === item.status)
                          ?.mainText || statusList[0].mainText
                      ).icon,
                      height: 12,
                      width: 12,
                    }}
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
                    list: typeList(item?.selectedBatch?.category),
                    disable: true,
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
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-end',
              }}
            >
              <ReturnCommentPopUp
                onSubmit={(txt) => handleChange(txt, item?.id, 'comment')}
                comment={
                  !_.isUndefined(item?.comments)
                    ? item?.comments[0]?.comment
                    : ''
                }
              />
              {item.isChild && (
                <TouchableOpacity onPress={() => onDeleteChild(item)}>
                  <Image
                    source={{ uri: SVGS.DeleteIcon, height: 24, width: 24 }}
                  />
                </TouchableOpacity>
              )}
              {canAddChild(item, data) && (
                <TouchableOpacity onPress={() => onAddChild(item, index)}>
                  <Image
                    source={{ uri: SVGS.AddCircle, height: 16, width: 16 }}
                    style={{ marginHorizontal: 3 }}
                  />
                </TouchableOpacity>
              )}
              {!item.isParent && !item.isChild ? (
                <TouchableOpacity onPress={() => deletePress(item.id)}>
                  <Image
                    source={{ uri: SVGS.DeleteIcon, height: 24, width: 24 }}
                  />
                </TouchableOpacity>
              ) : null}
            </TouchableOpacity>
          ),
          delete: (
            <TouchableOpacity onPress={() => deletePress(item.id)}>
              <Image source={{ uri: SVGS.DeleteIcon, height: 24, width: 24 }} />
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
                {/* <Divider
                  style={{
                    height: 1,
                    backgroundColor: colors.gray.opacity10,
                    marginVertical: 2,
                    marginBottom: 4,
                  }}
                /> */}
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
