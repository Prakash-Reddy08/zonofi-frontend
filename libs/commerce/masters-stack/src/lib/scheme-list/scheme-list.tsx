import React from 'react';
import moment from 'moment';
import {
  AllInclusiveTable,
  SchemeTypes,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/shared';
import {
  Scheme,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  getActivePOOrderLines,
  POLineData,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image, View } from 'react-native';

interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  selectedRows: any[];
  setSortDirection: (value: string) => void;
  isFilterSelected: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  onOpenDrawer,
  setSelectedIds,
  setSelectedId,
  selectedIds,
  setSelectedRows,
  handleNavigate,
  selectedRows
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';
  const cfaView = selectedPrincipal.isCfa;
  const orderLines = useAppSelector(getActivePOOrderLines)

  const getSvgComponent = (icon: string) => {
    return (
      <img
        alt={icon}
        src={icon}
        style={{
          marginLeft: '5px',
          alignSelf: 'center',
          width: 20,
          height: 20,
        }}
      />
    );
  };

  const getRowCellDataMap = (schemes: Scheme[]) => {
    const newSchemes = schemes?.filter((x) => x?.promotionType !== null);
    return newSchemes.map((item) => {
      const promotionType = item.promotionType;
      const isBuyXGetY =
        promotionType === SchemeTypes.BUYXGETY ||
        promotionType === 'buy_x_get_y';
      const isProductDiscount =
        promotionType === 'product_discount' ||
        promotionType === SchemeTypes.PRODUCTDISCOUNT;
      const productInACart = orderLines.find(
        (x: POLineData) => Number(x?.promotionId) === item?.id
      )?.quantity || 0;
      return {
        id: item?.id,
        schemeCode: item?.id,
        customerSchemeCode: {
          title: item?.id,
          image: (
            <TouchableOpacity
              onPress={() => {
                productInACart === 0 ?
                  selectedIds?.includes(item?.id)
                    ? [
                      setSelectedIds(selectedIds.filter((x) => x !== item?.id)),
                      setSelectedRows(
                        selectedIds.filter(
                          (x) => x !== item?.id
                        )
                      ),
                    ]
                    : [
                      setSelectedIds([...selectedIds, item?.id]),
                      setSelectedRows([...selectedRows, item]),
                    ]
                  : null
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: productInACart === 0 ?
                    selectedIds?.includes(item?.id)
                      ? SVGS.Checked
                      : SVGS.DefaultCheck
                    : SVGS.DefaultCheck
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          ),
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(Number(item?.id))
          },
        },
        status: getToolTipMap(item),
        skuCode: isBuyXGetY ? item.skusX : isProductDiscount ? item.sku : '-',
        schemeTitle: item?.title,
        schemeType: {
          title: isBuyXGetY ? 'FreeProduct' : 'Offer',
          image: isBuyXGetY
            ? getSvgComponent(SVGS.Free)
            : isProductDiscount
            ? getSvgComponent(SVGS.offer)
            : null,
        },
        pts: item.pts ? `₹${(Number(item.pts) / 100 ?? 0).toFixed(2)}` : '-',
        minQty: item?.minimumQty,
        freeQty: isBuyXGetY ? item.qtyY : '-',
        discount: isBuyXGetY
          ? '-'
          : item.discountPercentage
          ? `${item.discountPercentage}%`
          : '-',
        addToCart: {
          enabled: !moment(item.endsAt).isBefore(moment()),
          id: JSON.parse(
            isBuyXGetY
              ? item.variantIdsX ?? '[0]'
              : item.productVariantIds ?? '[0]'
          )[0],
          baseUom: item.baseUom ? item.baseUom : '-',
          minOrderQty: isBuyXGetY
            ? Number(item.qtyXFrom)
            : item.minimumQty ?? 1,
          maxOrderQty: isBuyXGetY
            ? Number(item.qtyXTo)
            : item.maximumQty ?? 100,
        },
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === schemes?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = schemes?.filter((x: any) => x?.productInCart === 0 && x?.id)?.map((x: any) => x?.id)
      const tempRow = schemes?.filter((x: any) => x?.productInCart === 0 && x?.id);
      if (selectedIds?.length !== 0) {
        setSelectedIds([]);
        setSelectedRows([]);
      } else {
        setSelectedIds(temp);
        setSelectedRows(tempRow);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    onOpenDrawer,
    checkboxData
  );
  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(schemes) ?? []}
    />
  );
};

export const getToolTipMap = (scheme: Scheme) => {
  const now = moment();
  const startMoment = moment(scheme?.startsAt);
  const endMoment = moment(scheme?.endsAt);

  const isComingSoon = startMoment?.isAfter(now);
  const isExpired = endMoment?.isBefore(now);

  const text = isComingSoon ? 'COMING SOON' : isExpired ? 'EXPIRED' : 'ACTIVE';
  const color = isComingSoon ? '#4481B4' : isExpired ? '#e6564c' : '#4f9e52';
  const image = isComingSoon
    ? SVGS.CommingSoon
    : isExpired
      ? SVGS.Expired
      : SVGS.Active;
  const bgColor = isComingSoon ? '#99c9f0' : isExpired ? '#F2c9c7' : '#Dffffb';
  const title = isComingSoon
    ? `Starts on ${startMoment?.format('Do MMMM YYYY')}`
    : isExpired
      ? `Expired on ${endMoment?.format('Do MMMM YYYY')}`
      : `${startMoment?.format('Do MMMM')} - ${endMoment?.format('Do MMMM YYYY')}`;

  return {
    text,
    color,
    image,
    bgColor,
    title,
  };
};

export default SchemesList;
