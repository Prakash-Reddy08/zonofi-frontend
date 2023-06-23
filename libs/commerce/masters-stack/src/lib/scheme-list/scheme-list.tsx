import React, { useContext } from 'react';
import moment from 'moment';
import _ from 'lodash';
import {
  AllInclusiveTable,
  SchemeTypes,
  ThemeContext,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/shared';
import {
  Scheme,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SVGS as sellerSVGS } from 'libs/seller/components/src/lib/Assets';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  isFilterSelected: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';
  const cfaView = selectedPrincipal.isCfa;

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
      const isBuyXGetY = promotionType === SchemeTypes.BUYXGETY || promotionType === 'buy_x_get_y';
      const isProductDiscount = promotionType === 'product_discount' || promotionType === SchemeTypes.PRODUCTDISCOUNT;
      return {
        schemeCode: item?.id,
        toolTip: getToolTipMap(item),
        skuCode: isBuyXGetY ? item.skusX : isProductDiscount ? item.sku : '-',
        schemeTitle: item?.name,
        textWithImage: {
          text: isBuyXGetY ? 'FreeProduct' : 'Offer',
          image: isBuyXGetY ? getSvgComponent(sellerSVGS.FreeItemIcon) : isProductDiscount ? getSvgComponent(sellerSVGS.DiscountIcon) : null,
        },
        pts: Boolean(item.pts) ? `₹${(Number(item.pts) / 100 ?? 0).toFixed(2)}` : '-',
        minQty: item?.minimumQty,
        freeQty: isBuyXGetY ? item.qtyY : '-',
        discount: isBuyXGetY ? '-' : item.discountPercentage ? `${item.discountPercentage}%` : '-',
        ...(salesView || cfaView ? {} : {
          addToCart: {
            id: parseInt(isBuyXGetY ? item.variantIdsX || '0' : item.productVariantIds || '0'),
            baseUom: item.baseUom ? item.baseUom : '-',
            minOrderQty: isBuyXGetY ? Number(item.qtyXFrom) : item.minimumQty ?? 1,
            maxOrderQty: isBuyXGetY ? Number(item.qtyXTo) : item.maximumQty ?? 100,
          },
        }),
      };
    });

  };

  const handleNavigate = () => {
    // navigate(
    //   `/admin/${checkRouteType(
    //     principalWorkspaceDetails?.type ?? ''
    //   )}/poOrderDetails?oid=${id}`
    // );
    // dispatch(updateHeaderVisible(false));
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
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
  const startMoment = moment(scheme.startsAt);
  const endMoment = moment(scheme.endsAt);

  const isComingSoon = startMoment.isAfter(now);
  const isExpired = endMoment.isBefore(now);

  const text = isComingSoon ? 'COMING SOON' : isExpired ? 'EXPIRED' : 'ACTIVE';
  const color = isComingSoon ? '#4481B4' : isExpired ? '#e6564c' : '#4f9e52';
  const image = isComingSoon
    ? SVGS.CommingSoon
    : isExpired
    ? SVGS.Expired
    : SVGS.Active;
  const bgColor = isComingSoon ? '#99c9f0' : isExpired ? '#F2c9c7' : '#Dffffb';
  const title = isComingSoon
    ? `Starts on ${startMoment.format('Do MMMM YYYY')}`
    : isExpired
    ? `Expired on ${endMoment.format('Do MMMM YYYY')}`
    : `${startMoment.format('Do MMMM')} - ${endMoment.format('Do MMMM YYYY')}`;

  return {
    text,
    color,
    image,
    bgColor,
    title,
  };
};

export default SchemesList;
