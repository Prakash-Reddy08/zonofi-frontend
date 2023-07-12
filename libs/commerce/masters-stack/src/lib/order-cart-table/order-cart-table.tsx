import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ErrorVariants,
  RowData,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { Text } from 'react-native';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  CartPOFileDisplayData,
  POLineData,
  PoFile,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import CartGroupHeader from '../cart-group-header/cart-group-header';
import { DeleteWarningModal } from '@zonofi/commerce-masters-stack';

type Row = Omit<RowData, 'original'> & {
  original: {
    id: string;
    name: string;
    split: string;
    subRows: CartPOFileDisplayData[];
  };
};

/* eslint-disable-next-line */
export interface OrderCartTableProps {
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  orderData: POLineData[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  poFileId: string;
  item: PoFile;
  skuCount: number;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
}

export const OrderCartTable: React.FC<OrderCartTableProps> = ({
  sort,
  setSort,
  orderData,
  columnConfig,
  getGroupedLineData,
  poFileId,
  skuCount,
  item,
}) => {
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [groupedData, setGroupedData] = useState<
    {
      id: string;
      name: string;
      split: string;
      subRows: CartPOFileDisplayData[];
    }[]
  >([]);
  const divisionGroup: POLineData[] = [],
    cfaGroup: POLineData[] = [],
    discardedGroup: POLineData[] = [];

  orderData.forEach((x) => {
    const isCFAValid =
      (!_.isNil(x.CFAId) && !_.isEmpty(x.CFAId)) ||
      (!_.isNil(x.CFA) && !_.isEmpty(x.CFA));

    const isDivisionValid =
      (!_.isNil(x.divisionId) && !_.isEmpty(x.divisionId)) ||
      (_.isNil(x.divisionName) && !_.isEmpty(x.divisionName));

    if (isCFAValid) {
      cfaGroup.push(x);
    } else if (isDivisionValid) {
      divisionGroup.push(x);
    } else {
      discardedGroup.push(x);
    }
  });
  useEffect(() => {
    const divisionGroupedData = getGroupedLineData(
      divisionGroup,
      'DIV',
      'unified',
      poFileId
    ).map((x) => {
      return { ...x, split: 'DIV' };
    });
    const cfaGroupedData = getGroupedLineData(
      cfaGroup,
      'CFA',
      'unified',
      poFileId
    ).map((x) => {
      return { ...x, split: 'CFA' };
    });

    const discardedGroupData = getGroupedLineData(
      discardedGroup,
      'TBD',
      'unified',
      poFileId
    ).map((x) => {
      return { ...x, split: 'TBD' };
    });

    setGroupedData([
      ...divisionGroupedData,
      ...cfaGroupedData,
      ...discardedGroupData,
    ]);
  }, [orderData]);

  const product = useMemo(() => {
    const selectedOrderIds =
      orderData.flatMap((x) => x.id) || orderData.flatMap((x) => x.product.sku);
    const orderLineIds = orderData.flatMap((x) => x.orderLineId);
    const filteredProduct = orderData?.find(
      (x: POLineData) =>
        selectedOrderIds.includes(x?.productVariantId?.toString()) &&
        orderLineIds?.includes(x?.orderLineId)
    );

    return {
      quantity: filteredProduct?.quantity || 0,
      importSource: filteredProduct?.modeOfOrder || 'manual',
    };
  }, [orderData]);

  const isProductDeleted = (response: any): boolean => {
    if (response?.originalArgs) {
      const deletedLines = !_.isEmpty(response?.originalArgs.body.lines)
        ? response?.originalArgs.body.lines
        : null;

      return deletedLines && deletedLines[0]?.quantity === 0 ? true : false;
    }
    return false;
  };

  const warningMessage = useMemo(
    () => (
      <Text>
        Are you sure you what to delete this ? {' '}
        <strong>PO#{`${item.number ?? '-'} `}</strong>
        Order, containing <strong>{`${skuCount}`} SKU’s.</strong>
      </Text>
    ),
    []
  );

  const onDeleteManualOrders = () => {
    post({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId || orderData[0]?.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        source: product.importSource,
        lines: orderData?.flatMap((x) => ({
          productVariantId: x.productVariantId,
          quantity: 0,
        })),
      },
    });
  };

  React.useEffect(() => {
    if (
      response?.isSuccess &&
      response?.data?.errors &&
      !_.isEmpty(response?.data?.errors)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${response?.data?.errors[0]?.msg}${response?.data?.errors[0]?.productVariantId}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (
      response?.isSuccess &&
      response?.data?.errors &&
      _.isEmpty(response?.data?.errors) &&
      isProductDeleted(response)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Products removed from the cart successfully!',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      setOpenWarningModal(false);
    } else if (response?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(response?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [response]);

  const CfaView = ({ row }: { row: Row }) => {
    return (
      <CartGroupHeader
        title={row.original.name}
        skuCount={row.original.subRows.length ?? 0}
        expanded={row.getIsExpanded()}
        onPress={() => row.toggleExpanded()}
        segment={row.original.split}
        item={orderData[0]}
        data={row.original.subRows}
        poFileId={poFileId}
      />
    );
  };

  const columns = useReactTableCell(
    {
      ...columnConfig,
      action: {
        ...columnConfig?.action,
        alignment: 'space-between',
        headerExtra: {
          type: 'kababMenu',
          title: '...',
          details: '',
          handleClick: setOpenWarningModal,
        },
      },
    },
    (val: string) => setSort({ ...sort, by: val }),
    sort.direction,
    (val: string) => setSort({ ...sort, direction: val }),
    SVGS.SortIcon,
    () => { },
    { checkboxIcon: '', handleCheckboxClick: () => { } },
    SVGS.Info,
    SVGS
  );
  console.log("groupedData", groupedData)
  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={groupedData}
        ExpandableComponent={CfaView}
        isExpandable={true}
      />
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={warningMessage}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={onDeleteManualOrders}
      />
    </>
  );
};

export default OrderCartTable;
