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
  ConfigModule,
  OrderSplitBy,
  POLineData,
  PoFile,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  useAppSelector,
  useDeleteFromActiveOrderMutation,
  useGetCustomerDivisionCreditLimitMutation,
  useLazyGetConfigDetailsQuery,
} from '@zonofi/seller-rtk-store';
import CartGroupHeader from '../cart-group-header/cart-group-header';
import { DeleteWarningModal } from '@zonofi/commerce-masters-stack';

type Row = Omit<RowData, 'original'> & {
  original: {
    id: string;
    name: string;
    split: string;
    creditLimit?: number;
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
    poFileId: string,
    poFile: PoFile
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
  const [deleteLine, deleteResponse] = useDeleteFromActiveOrderMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const [getCustomerDivisionCreditLimit, customerDivisionCreditLimitRes] =
    useGetCustomerDivisionCreditLimitMutation();

  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);

  useEffect(() => {
    if (
      configDetailsRes?.data?.config?.orderSplitBy === OrderSplitBy.cfaDivision
    ) {
      const divisionIds__ = orderData
        ?.map((x) => x?.divisionId)
        ?.filter((x) => !_.isUndefined(x));
      const divisionIds_ = divisionIds__?.filter(
        (value, index) => divisionIds__.indexOf(value) === index
      );
      if (!_.isEmpty(divisionIds_)) {
        getCustomerDivisionCreditLimit({
          sellerWorkspaceId: workspaceId,
          inviteId:
            selectedCustomerDetails.id || principalWorkspaceDetails?.inviteId,
          divisionIds: divisionIds_,
        });
      }
    }
  }, [configDetailsRes, orderData]);

  useEffect(() => {
    getConfigDetails({
      workspaceId: principalWorkspaceDetails.sellerId,
      module: ConfigModule.ORDER,
      rollback: false,
    });
  }, []);

  const [groupedData, setGroupedData] = useState<
    {
      id: string;
      name: string;
      split: string;
      creditLimit?: number;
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

    if (
      configDetailsRes?.data?.config?.orderSplitBy === OrderSplitBy.cfa ||
      configDetailsRes?.data?.config?.orderSplitBy ===
        OrderSplitBy.cfaHeaderDivision
    ) {
      cfaGroup.push(x);
    } else if (
      configDetailsRes?.data?.config?.orderSplitBy === OrderSplitBy.cfaDivision
    ) {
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
      poFileId,
      item
    ).map((x) => {
      const creditLimit =
        customerDivisionCreditLimitRes?.data?.creditLimitData.find(
          (y) => y?.divisionId === x?.id
        )?.creditLimit ?? undefined;
      return { ...x, split: 'DIV', creditLimit };
    });
    const cfaGroupedData = getGroupedLineData(
      cfaGroup,
      'CFA',
      'unified',
      poFileId,
      item
    ).map((x) => {
      return { ...x, split: 'CFA' };
    });

    const discardedGroupData = getGroupedLineData(
      discardedGroup,
      'TBD',
      'unified',
      poFileId,
      item
    ).map((x) => {
      return { ...x, split: 'TBD' };
    });

    setGroupedData([
      ...divisionGroupedData,
      ...cfaGroupedData,
      ...discardedGroupData,
    ]);
  }, [orderData, configDetailsRes, customerDivisionCreditLimitRes]);

  const product = useMemo(() => {
    const selectedOrderIds =
      orderData.flatMap((x) => x.id) ||
      orderData.flatMap((x) => x?.product?.sku);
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

  const warningMessage = useMemo(
    () => (
      <Text>
        Are you sure you want to delete this order, containing{' '}
        <strong>{`${skuCount}`} SKU’s?.</strong>
      </Text>
    ),
    [skuCount]
  );

  const onDeleteManualOrders = () => {
    deleteLine({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
      lines: orderData?.map((x) => ({
        orderId: x?.orderId,
        orderLineId: x?.orderLineId,
      })),
    });
  };

  useEffect(() => {
    if (deleteResponse?.isSuccess && deleteResponse?.data) {
      if (!_.isEmpty(deleteResponse?.data?.error)) {
        dispatch(
          showToast({
            canDisplay: true,
            message: `${deleteResponse?.data?.error[0]}`,
            responseStatus: 'WARNING',
            type: ErrorVariants.WARNING,
          })
        );
      } else {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Products removed from the cart successfully!',
            responseStatus: 'SUCCESS',
            type: ErrorVariants.SUCCESS,
          })
        );
      }
    } else if (deleteResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(deleteResponse?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
    setOpenWarningModal(false);
  }, [deleteResponse]);

  const CfaView = ({ row }: { row: Row }) => {
    return (
      <CartGroupHeader
        title={row.original.name}
        skuCount={row.original.subRows.length ?? 0}
        expanded={row.getIsExpanded()}
        onPress={() => row.toggleExpanded()}
        segment={row.original.split}
        data={row.original.subRows}
        poFileId={poFileId}
        creditLimit={row.original?.creditLimit}
        poFileImportSource={item.importSource}
      />
    );
  };

  const columns = useReactTableCell(
    {
      ...columnConfig,
      // action: {
      //   ...columnConfig?.action,
      //   headerExtra: {
      //     type: 'kababMenu',
      //     title: '...',
      //     details: '',
      //     handleClick: setOpenWarningModal,
      //   },
      // },
    },
    (val: string) => setSort({ ...sort, by: val }),
    sort.direction,
    (val: string) => setSort({ ...sort, direction: val }),
    SVGS.SortIcon,
    () => {},
    { checkboxIcon: '', handleCheckboxClick: () => {} },
    SVGS.Info,
    SVGS
  );

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        wrapperClassName="fixActionColumn"
        data={groupedData}
        ExpandableComponent={CfaView}
        isExpandable={true}
        TableStyles={{
          borderCollapse: 'collapse',
        }}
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
