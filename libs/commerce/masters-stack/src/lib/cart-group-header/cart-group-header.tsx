import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomSvg,
  ErrorVariants,
  OrderImportSourceEnum,
  ThemeContext,
  colors,
  hash,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  POLineData,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useDeletePoFileMutation,
  useUpdateActiveOrderItemMutation,
  CartPOFileDisplayData,
  getSelectedCartTab,
} from '@zonofi/seller-rtk-store';
import DeleteWarningModal from '../delete-warning-modal/delete-warning-modal';

/* eslint-disable-next-line */
export interface CartGroupHeaderProps {
  title: string;
  skuCount: number;
  expanded: boolean;
  onPress?: () => void;
  segment?: string;
  item: POLineData;
  data: CartPOFileDisplayData[];
  poFileId: string;
}

const labelColors = [
  { background: '#DBD1F5', tagColor: '#24118A1A', text: '#24118A' },
  { background: '#EFFBDA', tagColor: '#7AA0491A', text: '#7AA049' },
  { background: '#F6DDD4', tagColor: '#A38E4E1A', text: '#A38E4E' },
  { background: '#DEF0FC', tagColor: '#862E291A', text: '#862E29' },
  { background: '#FDF6D6', tagColor: '#5E9A751A', text: '#5E9A75' },
  { background: '#F9E9D4', tagColor: '#8D532F1A', text: '#8D532F' },
  { background: '#F1D5D6', tagColor: '#862E291A', text: '#862E29' },
  { background: '#F1EFE6', tagColor: '#A38E4E1A', text: '#A38E4E' },
  { background: '#DFFBEF', tagColor: '#5E9A751A', text: '#5E9A75' },
];

export const CartGroupHeader: React.FC<CartGroupHeaderProps> = ({
  title,
  skuCount,
  expanded,
  onPress,
  segment = 'CFA',
  item,
  data,
  poFileId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [deletePoFile, deletePoFileRes] = useDeletePoFileMutation();
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const labelColor = labelColors[hash(title, labelColors.length)];
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedTab = useAppSelector(getSelectedCartTab);

  const isProductDeleted = (response: any): boolean => {
    if (response?.originalArgs) {
      const deletedLines = !_.isEmpty(response?.originalArgs.body.lines)
        ? response?.originalArgs.body.lines
        : null;

      return deletedLines && deletedLines[0]?.quantity === 0 ? true : false;
    }
    return false;
  };

  React.useEffect(() => {
    if (deletePoFileRes?.isSuccess && deletePoFileRes.data.success) {
      setOpenWarningModal(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Po File removed from the cart successfully!',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (
      deletePoFileRes?.isSuccess &&
      deletePoFileRes?.data?.success &&
      _.isEmpty(deletePoFileRes?.data?.success)
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${deletePoFileRes?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [deletePoFileRes]);

  React.useEffect(() => {
    if (
      response?.isSuccess &&
      response?.data?.errors &&
      !_.isEmpty(response?.data?.errors)
    ) {
      setOpenWarningModal(false);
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
      setOpenWarningModal(false);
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

  const product = useMemo(() => {
    const selectedOrderIds = data.map((x) => x.productId);
    const orderLineIds = data.map((x) => x.orderLineId);
    const filteredProduct = data?.find(
      (x: CartPOFileDisplayData) =>
        selectedOrderIds.includes(x?.productId) &&
        orderLineIds.includes(x.orderLineId)
    );

    return {
      quantity: filteredProduct?.quantity || 0,
      importSource: filteredProduct?.importSource || 'manual',
    };
  }, [data]);

  const warningMessage = useMemo(
    () => (
      <Text>
        Are you sure you what to delete this ?{' '}
        <strong>PO#{`${item?.orderId ?? '-'} `}</strong>
        Order, containing <strong>{`${skuCount}`} SKUs.</strong>
      </Text>
    ),
    [item, skuCount]
  );
  const onDeletePoFile = () => {
    deletePoFile({
      workspaceId: selectedPrincipal.sellerId,
      poFileLineIds: data?.map((x) => x.poFileLineId),
      poFileId: poFileId,
      customerId: selectedPrincipal?.inviteId || item?.id,
    });
  };

  const onDeleteManualOrders = () => {
    post({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId || item?.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        source: product.importSource,
        lines: data?.flatMap((x) => ({
          productVariantId: x?.productId,
          quantity: 0,
        })),
      },
    });
  };

  return (
    <View
      style={[
        {
          backgroundColor: labelColor.background,
          height: 32,
          flexDirection: 'row',
          alignItems: 'center',
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          width: 'fit-content',
          marginTop: 5,
        },
        !expanded && { borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
      ]}
    >
      <TouchableOpacity
        disabled={_.isUndefined(onPress)}
        onPress={onPress}
        style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}
      >
        <View
          style={{
            backgroundColor: labelColor.tagColor,
            alignItems: 'center',
            justifyContent: 'center',
            height: 32,
            borderTopLeftRadius: 4,
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 8,
              color: labelColor.text,
              transform: [{ rotate: '-90deg' }],
            }}
          >
            {segment}
          </Text>
        </View>
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 12,
            color: colors.steelBlue.color,
            textDecorationLine: 'underline',
            marginLeft: 4,
            marginRight: 8,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            ...theme.fontConfig.bold,
            color: theme.text.primary,
            fontSize: 12,
          }}
        >
          {`| ${skuCount} SKU’s`}
        </Text>
      </TouchableOpacity>
      {selectedTab !== OrderImportSourceEnum.MANUAL ? (
        <TouchableOpacity onPress={() => setOpenWarningModal(true)}>
          <CustomSvg
            svg={SVGS.DeleteIcon}
            colors={{ fill: theme.text.primary }}
          />
        </TouchableOpacity>
      ) : null}
      <TouchableOpacity disabled={_.isUndefined(onPress)} onPress={onPress}>
        <View
          style={[
            { marginHorizontal: 16 },
            expanded && {
              transform: [{ rotate: '180deg' }],
            },
          ]}
        >
          <CustomSvg
            svg={SVGS.DownArrow}
            colors={{
              fill: theme.text.primary,
              stroke: theme.text.primary,
            }}
          />
        </View>
      </TouchableOpacity>
      <DeleteWarningModal
        open={openWarningModal}
        warningMessage={warningMessage}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() =>
          selectedTab === OrderImportSourceEnum.MANUAL
            ? onDeleteManualOrders()
            : onDeletePoFile()
        }
      />
    </View>
  );
};

export default CartGroupHeader;
