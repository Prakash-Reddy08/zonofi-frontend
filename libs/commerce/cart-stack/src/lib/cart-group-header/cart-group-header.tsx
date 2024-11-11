import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  dispatch,
  OrderImportSourceEnum,
  getPrincipalWorkspaceDetails,
  ErrorVariants,
  showToast,
  useAppSelector,
  useDeletePoFileMutation,
  CartPOFileDisplayData,
  getSelectedCartTab,
  getSelectedCustomerDetails,
  useDeleteFromActiveOrderMutation,
} from '@zonofi/seller-rtk-store';
import { DeleteWarningModal } from '@zonofi/commerce-common';
import { useGetCurrentChannelData } from '@zonofi/chats-common';
import { hash } from '@zonofi/common';

/* eslint-disable-next-line */
export interface CartGroupHeaderProps {
  title: string;
  skuCount: number;
  expanded: boolean;
  onPress?: () => void;
  segment?: string;
  data: CartPOFileDisplayData[];
  poFileId: string;
  poFileImportSource: string;
  creditLimit?: number;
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
  data,
  poFileId,
  poFileImportSource,
  creditLimit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedChannel = useGetCurrentChannelData();

  const [deletePoFile, deletePoFileRes] = useDeletePoFileMutation();
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const labelColor = labelColors[hash(title, labelColors.length)];
  const [deleteOrderLines, deleteLinesRes] = useDeleteFromActiveOrderMutation();
  const selectedTab = useAppSelector(getSelectedCartTab);

  const dispatchToast = (
    message: string,
    status: string,
    type: ErrorVariants
  ) => {
    dispatch(
      showToast({
        canDisplay: true,
        message,
        responseStatus: status,
        type,
      })
    );
  };

  React.useEffect(() => {
    if (deletePoFileRes?.isSuccess && deletePoFileRes.data.success) {
      dispatchToast(
        'Po File removed from the cart successfully!',
        'SUCCESS',
        ErrorVariants.SUCCESS
      );
      setOpenWarningModal(false);
    } else if (
      deletePoFileRes?.isSuccess &&
      deletePoFileRes?.data?.success &&
      _.isEmpty(deletePoFileRes?.data?.success)
    ) {
      dispatchToast(
        `${deletePoFileRes?.data?.message}`,
        'WARNING',
        ErrorVariants.WARNING
      );
    }
  }, [deletePoFileRes]);

  React.useEffect(() => {
    if (deleteLinesRes?.isSuccess && deleteLinesRes?.data) {
      if (!_.isEmpty(deleteLinesRes?.data?.error)) {
        dispatchToast(
          `${deleteLinesRes?.data?.error[0]}`,
          'WARNING',
          ErrorVariants.WARNING
        );
      } else {
        dispatchToast(
          'Product removed from the cart successfully!',
          'SUCCESS',
          ErrorVariants.SUCCESS
        );
      }
    } else if (deleteLinesRes?.isError) {
      dispatchToast(
        `${(deleteLinesRes?.error as any)?.data?.message}`,
        'WARNING',
        ErrorVariants.WARNING
      );
    }
    setOpenWarningModal(false);
  }, [deleteLinesRes]);

  const warningMessage = useMemo(
    () => (
      <Text>
        Are you sure you want to delete this order, containing{' '}
        <strong>{`${skuCount} `}SKUs?</strong>
      </Text>
    ),
    [skuCount]
  );
  const onDeletePoFile = () => {
    deletePoFile({
      workspaceId: selectedPrincipal.sellerId,
      poFileLineIds: data?.map((x) => x.poFileLineId),
      poFileId: poFileId,
      customerId:
        selectedPrincipal?.inviteId ||
        selectedCustomer.id ||
        selectedChannel?.customerId,
      poFileImportSource,
    });
  };

  const onDeleteManualOrders = () => {
    deleteOrderLines({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      customerId:
        selectedPrincipal?.inviteId ||
        selectedCustomer?.id ||
        selectedChannel?.customerId,
      lines: data.map((x) => ({
        orderId: x?.orderId,
        orderLineId: x?.orderLineId,
      })),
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
        {segment === 'DIV' && !_.isUndefined(creditLimit) && (
          <Text
            style={{
              ...theme.fontConfig.bold,
              color: theme.text.primary,
              fontSize: 12,
            }}
          >
            {` | Credit Limit ${creditLimit}`}
          </Text>
        )}
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setOpenWarningModal(true)}
        style={{ width: 24, height: 24 }}
      >
        <CustomSvg
          svg={SVGS.DeleteIcon}
          colors={{ fill: theme.text.primary }}
        />
      </TouchableOpacity>
      <TouchableOpacity disabled={_.isUndefined(onPress)} onPress={onPress}>
        <View
          style={[
            { marginHorizontal: 16, width: 24, height: 24 },
            expanded && {
              transform: [{ rotate: '180deg' }],
            },
          ]}
        >
          <CustomSvg
            svg={SVGS.DownArrowComponent}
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
        deleteHandler={() => {
          setOpenWarningModal(false);
          selectedTab === OrderImportSourceEnum.MANUAL
            ? onDeleteManualOrders()
            : onDeletePoFile();
        }}
      />
    </View>
  );
};

export default CartGroupHeader;
