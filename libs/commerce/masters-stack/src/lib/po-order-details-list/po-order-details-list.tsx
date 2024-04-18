import React, { useContext, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
  OrderStatusTags,
  ProductQuantityInfo,
  LoadingSpinner,
  colors,
} from '@zonofi/shared';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { EditLineData, POLines } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { isArray } from 'lodash';
import _ from 'lodash';
import { TexWithTruncate } from '@zonofi/shared';
import { TextWithOffer } from '@zonofi/seller-design-system';
import { ReplaceProduct } from '../replace-product/replace-product';
import Icon from 'react-native-easy-icon';

export interface PoOrderDetailsListProps {
  data: POLines[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
  setSelectedProductId: (id: string) => void;
  setIsOpen: (state: boolean) => void;
  orderStatus: string;
  isEditable?: boolean;
  poFileId: string;
  updateEditableData: (
    actionType: string,
    productVariantId: number | undefined,
    updatedLineData?: EditLineData,
    poFileLineId?: string | undefined
  ) => void;
  saveChangesResponse: any;
  setData: (data: POLines[]) => void;
  modeOfOrder?: string;
}

const getPoFilteredObj = (line: POLines): EditLineData => ({
  sequence: Number(line?.sequence),
  skuCode: line?.productVariant?.sku ?? '-',
  productTitle: {
    text:
      line?.productVariant?.translations &&
      isArray(line?.productVariant?.translations)
        ? line?.productVariant?.translations[0]?.name ?? '-'
        : '-',
    promotionId:
      line?.promotionIds && !_.isEmpty(line?.promotionIds)
        ? Number(line?.promotionIds[0])
        : 0,
  },
  orderNumber: line?.refOrderNumberL,
  promotionIds: line?.promotionIds,
  status: line?.status,
  distributorErpSku: line?.productVariant?.sku ?? '',
  pts: Number(line?.unitPrice),
  tax: getFormattedAmount(
    Number(line?.linePriceWithTax) - Number(line?.linePrice) ?? 0
  ),
  orderSaving: getFormattedAmount(
    Number(line?.linePrice) - Number(line?.discountedLinePrice)
  ),
  packSize: line?.packSize,
  orderedQty: line?.quantity,
  uploadedQty: line?.uploadedQty ?? 0,
  orderedAmt: Number(line?.proratedLinePriceWithTax),
  productVariantId:
    line?.productVariant?.productVariantId || line?.productVariantId,
  id: line?.cfaId ?? '-',
  newQty: line?.quantity,
  orderLineId: line?.orderLineId,
  orderId: line?.orderId,
  poFileLineId: line?.poFileLineId,
  isEdited: false,
  divisionId: line?.divisionId ?? '-',
  divisionName: line?.divisionName ?? '-',
  multiMapping: '',
  minOrderQty: line?.MOQ || 1,
  remapped: false,
  unMapped: false,
  deleted: false,
  moqError: line?.moqError,
  distributorProductName: line?.uploadedProductName,
  errorMsg: line?.errorMessage ?? '',
});

interface activeEditLine {
  id: string;
  active: boolean;
  showCheckIcon: boolean;
}

export const getPoFilteredList = (line: POLines[]): EditLineData[] => {
  const filteredList = line?.map((item: POLines) => getPoFilteredObj(item));
  return filteredList;
};

export const PoOrderDetailsList: React.FC<PoOrderDetailsListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  setIsOpen,
  setSelectedProductId,
  orderStatus,
  poFileId,
  isEditable,
  updateEditableData,
  saveChangesResponse,
  setData,
  modeOfOrder,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [isActiveEditLine, setIsActiveEditLine] = useState<activeEditLine>({
    id: '0',
    active: false,
    showCheckIcon: false,
  });
  const [isShowCheckIcon, setIsShowCheckIcon] = useState(true);

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  const getEditStyles = (confirm: () => void) => (
    <div
      onClick={() => confirm()}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        maxHeight: 30,
        marginRight: -5,
      }}
    >
      <Icon
        name="checkcircle"
        type="antdesign"
        size={20}
        color={theme?.enableEdit ? colors?.manatee.color : '#4481B4'}
        style={{ marginLeft: 0 }}
      />
      <Text
        style={{
          color: theme?.enableEdit ? colors?.manatee.color : '#4481B4',
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 12,
          marginTop: 1,
        }}
      >
        Confirm
      </Text>
    </div>
  );

  React.useEffect(() => {
    if (saveChangesResponse?.isSuccess) {
      setIsActiveEditLine({ ...isActiveEditLine, showCheckIcon: true });
      setTimeout(() => {
        setIsActiveEditLine({ id: '0', active: false, showCheckIcon: false });
      }, 2000);
    }
  }, [saveChangesResponse]);

  const renderStatus = (status: string) => {
    if (status === 'MAPPED' || status === 'MAPPING') {
      return 'MAPPED';
    } else {
      return status;
    }
  };

  const getSequence = (sequenceNumber: any, array: POLines[]) => {
    const sequence = Number(sequenceNumber);
    const isZero = array.find((item: any) => item.sequence === 0);
    if (isZero) {
      return sequence + 1;
    }
    return sequence;
  };

  const getRowCellDataMap = (orderItems: POLines[]) => {
    return orderItems.map((item, index) => {
      const orderLine: EditLineData = {
        ...getPoFilteredObj(item),
        newQty:
          isActiveEditLine?.id === (item?.poFileLineId || `${index}`) &&
          isActiveEditLine?.active
            ? item?.updatedQty ?? item?.quantity
            : item?.quantity,
      };
      const actionType_ = item?.productVariant?.sku
        ? item?.productVariant?.sku?.length > 0
          ? 'remapLine'
          : 'findProduct'
        : 'findProduct';
      const renderConstance = () =>
        saveChangesResponse?.isLoading
          ? isActiveEditLine?.id === (item?.poFileLineId || `${index}`) && (
              <LoadingSpinner
                size={'small'}
                color={'#6BBE4D'}
                containerStyle={{ marginRight: 4 }}
              />
            )
          : isActiveEditLine?.id === item?.poFileLineId &&
            isActiveEditLine?.active &&
            !isActiveEditLine?.showCheckIcon &&
            item?.quantity !== item?.updatedQty &&
            getEditStyles(() => {
              updateEditableData(
                'saveChangesLine',
                item?.productVariantId ?? 0,
                orderLine,
                item?.poFileLineId
              );
            });

      const renderSuccess = () =>
        saveChangesResponse?.isSuccess &&
        isActiveEditLine?.id === (item?.poFileLineId || `${index}`) &&
        isActiveEditLine?.showCheckIcon ? (
          <Icon
            name="checkcircle"
            type="antdesign"
            size={20}
            color={theme?.enableEdit ? colors?.manatee.color : '#6BBE4D'}
            style={{ marginLeft: 0, marginRight: 4 }}
          />
        ) : null;
      const resetData = () => {
        const resetData = data?.map((x) =>
          x?.poFileLineId === item?.poFileLineId
            ? { ...x, updatedQty: x?.quantity }
            : x
        );
        setData(resetData);
      };
      return {
        sequence: item?.sequence?.toString()
          ? getSequence(item?.sequence, orderItems)
          : '-',
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          isHyperLink: true,
          textOverflowLimit: 30,
          navigate: () => {
            setIsOpen(true);
            item?.productVariant?.sku &&
              setSelectedProductId(item?.productVariant?.sku);
          },
        },

        coNo: item.erpOrderNumber ?? '-',
        dtProductTitle: (
          <TexWithTruncate
            title={item?.uploadedProductName ?? '-'}
            truncateValue={15}
          />
        ),
        productTitle: (
          <TextWithOffer
            text={
              item?.productVariant?.translations &&
              isArray(item?.productVariant?.translations)
                ? item?.productVariant?.translations[0]?.name ?? '-'
                : '-'
            }
            promotionId={
              item?.promotionIds && !_.isEmpty(item?.promotionIds)
                ? Number(item?.promotionIds[0])
                : 0
            }
          />
        ),
        orderNo: {
          title: item?.refOrderNumberL ?? '-',
          isHyperLink: true,
          navigate: () => item?.orderId && handleNavigate(item.orderId),
        },
        status: item?.status ? (
          <OrderStatusTags
            orderStatus={renderStatus(item?.status)}
            inList={true}
          />
        ) : (
          '-'
        ),
        packSize: item?.packSize ?? '-',
        uploadedQty: item?.uploadedQty,
        orderedQty: {
          product: orderLine,
          productInOrder: orderLine,
          setOrderData: updateEditableData,
          showDelete: false,
          editable:
            isEditable &&
            isActiveEditLine?.id === (item?.poFileLineId || `${index}`) &&
            isActiveEditLine?.active,
          showInfo:
            item?.productVariant?.sku && item?.productVariant?.sku?.length > 0,
          fromPoDetails: true,
          alignment: 'flex-end',
        },
        roundedAmount: item?.roundedAmount ?? '-',
        orderedAmt: getFormattedAmount(
          Number(item?.discountedLinePriceWithTax ?? '0')
        ),
        pts: getFormattedAmount(Number(item?.unitPrice)),
        tax: getFormattedAmount(
          Number(item?.linePriceWithTax) - Number(item?.linePrice) ?? 0
        ),
        orderSaving: getFormattedAmount(
          Number(item?.linePrice) - Number(item?.discountedLinePrice)
        ),
        divisions: item?.divisionName || '-',
        cfa: item?.cfa || '-',
        invoicedItems:
          item?.invoiceLineSummary?.invoicedItem === 0
            ? item?.invoiceLineSummary?.invoicedItem
            : item?.invoiceLineSummary?.invoicedItem ?? '-',
        invoicedValue: item?.invoiceLineSummary?.totalAmount || '-',
        actions:
          _.isUndefined(item?.refOrderNumberL) ||
          _.isNull(item?.refOrderNumberL) ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                maxHeight: 30,
              }}
            >
              {renderConstance()}
              {renderSuccess()}
              {(isActiveEditLine?.id === (item?.poFileLineId || `${index}`) &&
                isActiveEditLine?.active) ||
              !(
                item?.productVariant?.sku &&
                item?.productVariant?.sku?.length > 0
              ) ? (
                <>
                  {item?.poFileLineId && (
                    <ReplaceProduct
                      currentLineData={orderLine}
                      parentListData={getPoFilteredList(data)}
                      poFileId={poFileId}
                      updateEditableData={(
                        actionType,
                        productVariantId,
                        updatedLineData,
                        poFileLineId
                      ) => {
                        setIsActiveEditLine({
                          id: item?.poFileLineId ?? `${index}`,
                          active: true,
                          showCheckIcon: false,
                        });
                        updateEditableData(
                          actionType_,
                          productVariantId,
                          updatedLineData,
                          poFileLineId
                        );
                      }}
                      isDraft={
                        item?.status === 'MAPPED' &&
                        _.isUndefined(item?.quantity)
                      }
                      modeOfOrder={modeOfOrder}
                      isMapped={
                        item?.productVariant?.sku
                          ? item?.productVariant?.sku?.length > 0
                          : false
                      }
                      fromPODetails={true}
                    />
                  )}
                  {item?.productVariant?.sku &&
                    item?.productVariant?.sku?.length > 0 && (
                      <div
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          updateEditableData(
                            'deleteLine',
                            item?.productVariantId ?? 0,
                            {
                              ...getPoFilteredObj(item),
                              isEdited: true,
                            },
                            item?.poFileLineId ?? ''
                          );
                        }}
                      >
                        <Image
                          source={{
                            uri: SVGS.DeleteIcon,
                            height: 28,
                            width: 28,
                          }}
                        />
                      </div>
                    )}
                </>
              ) : (
                <div
                  style={{ cursor: 'pointer', marginRight: 6 }}
                  onClick={() => {
                    resetData();
                    setIsActiveEditLine({
                      id: item?.poFileLineId ?? `${index}`,
                      active: true,
                      showCheckIcon: false,
                    });
                  }}
                >
                  <SVGS.Pencil />
                </div>
              )}
            </View>
          ) : null,
      };
    });
  };
  return (
    <View style={{ flex: 1, height: '90vh', zIndex: -1 }}>
      <AllInclusiveTable
        wrapperClassName="fixActionColumn"
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
        minHeight={'72vh'}
        maxHeight={'72vh'}
      />
    </View>
  );
};

export default PoOrderDetailsList;
