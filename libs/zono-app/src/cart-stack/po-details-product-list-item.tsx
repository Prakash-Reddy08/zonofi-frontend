import { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import _, { isEmpty, uniq } from 'lodash';
import {
  ComOrderData,
  ComOrderDataLine,
  extractOrderLineFromPO,
  getSelectedPrincipalAccount,
  useAppSelector,
  useDeleteFromActiveOrderMutation,
  useEditOrderMutation,
  useGetLoggedInUserType,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { DiscountType, ImportSourceEnum, OrderDiscountLevel } from '../types';
import { POCrossIcon } from './po-cross-icon';
import { POProductInfo } from './po-product-info';
import { POOrderSummary } from './po-order-summary';
import { AddOrderDiscountModal } from '../order-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Tag } from '../common';
import { SVGS } from '../assets';

interface PoDetailsProductListItemProps {
  code: string | number;
  promotionId?: number;
  name: string;
  promotionPrice?: number;
  pts: number;
  gstPercent: string;
  gstPrice: number;
  orderedAmt?: number;
  freshDeskTicketId?: number;
  lineStatus?: string;
  selectedOrder?: any;
  isLastItem?: boolean;
  uploadedProductName?: string;
  index?: number;
  discountAmount?: string;
  isPercentDiscount?: boolean;
  onInfoModalOpenPress?: () => void;
  lineDiscount?: any;
  promotionNames?: any[];
  item?: any;
  orderSummary?: ComOrderData;
}

export const PoDetailsProductListItem: React.FC<
  PoDetailsProductListItemProps
> = ({
  code,
  name,
  promotionPrice,
  pts,
  gstPercent,
  gstPrice,
  promotionId,
  orderedAmt,
  freshDeskTicketId,
  lineStatus,
  selectedOrder,
  isLastItem = false,
  uploadedProductName,
  index,
  discountAmount,
  isPercentDiscount,
  onInfoModalOpenPress,
  lineDiscount,
  promotionNames,
  item,
  orderSummary,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const customerId = selectedPrincipal?.inviteId;
  const [fetchScheme] = useLazyGetSchemeQuery();
  const [deleteLine, deleteLineResponse] = useDeleteFromActiveOrderMutation();
  const [loading, setLoading] = useState(false);
  const isMapped = isEmpty(_.startCase(_.camelCase(name)));
  const loggedInUserType = useGetLoggedInUserType();
  const orderDiscountModalRef = useRef<BottomSheetModal>(null);
  const [selectedLine, setSelectedLine] = useState<ComOrderDataLine>();
  const [editOrder, editOrderResponse] = useEditOrderMutation();

  useEffect(() => {
    if (promotionId && !_.isNil(promotionId)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: promotionId,
      });
    }
  }, [promotionId, sellerWorkspaceId]);

  useEffect(() => {
    if (deleteLineResponse.isSuccess || deleteLineResponse.isError) {
      setLoading(false);
    }
  }, [deleteLineResponse]);

  const deleteRequest = useCallback(() => {
    setLoading(true);
    deleteLine({
      sellerWorkspaceId: sellerWorkspaceId,
      customerId: customerId,
      importSource: selectedOrder?.modeOfOrder,
      lines: [
        {
          orderId: selectedOrder?.orderId,
          orderLineId: selectedOrder?.orderLineId,
        },
      ],
      ...(selectedOrder?.modeOfOrder !== ImportSourceEnum.MANUAL && {
        poFileId: selectedOrder?.poFileId,
      }),
    });
  }, [selectedOrder, deleteLine]);

  const onOpenDiscountModal = () => {
    let selectedLineData = extractOrderLineFromPO(item);
    setSelectedLine(selectedLineData);
    orderDiscountModalRef?.current.present();
  };

  const onRemoveCoupon = () => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: String(selectedOrder?.quantity),
            productVariantId: selectedOrder?.id,
            discount: 0,
            discountType: lineDiscount?.discountType,
          },
        ],
        orderId: String(selectedOrder?.orderId),
      },
    });
  };

  const onApplyDiscount = (
    line: ComOrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: String(line?.newQty),
            productVariantId: line?.productVariantId,
            discount: Number(discount),
            discountType: discountType,
          },
        ],
        orderId: String(line?.orderId),
      },
    });
  };

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.pV2,
        globalStyles.mV6,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.p12]}>
        {/* Component 1 */}
        <View
          style={[
            promotionNames?.length > 0 &&
              globalStyles.flexRowAlCenterJcSpaceBetn,
            !isMapped && globalStyles.height20,
          ]}
        >
          {uniq(promotionNames)?.map((promotionName) => (
            <Tag
              containerStyle={[
                globalStyles.alignSelfFlexStart,
                globalStyles.gap2,
              ]}
              variant="small"
              iconLeft={<SVGS.PromotionPurple />}
              backgroundColor={colors['lightTheme'].classicPurple}
              text={promotionName}
              textColor={colors['lightTheme'].lightPurple}
            />
          ))}
          {!isMapped && (
            <View style={[globalStyles.alignSelfFlexEnd]}>
              <POCrossIcon loading={loading} onDeleteRequest={deleteRequest} />
            </View>
          )}
        </View>

        {/* Component 2 */}
        <POProductInfo
          name={name}
          uploadedProductName={uploadedProductName}
          lineDiscount={lineDiscount}
          discountAmount={discountAmount}
          isPercentDiscount={isPercentDiscount}
          showAddDiscount={isEmpty(lineDiscount)}
          onRemove={onRemoveCoupon}
          selectedOrder={selectedOrder}
          showLoader={editOrderResponse.isLoading}
          isMapped={isMapped}
          loggedInUserType={loggedInUserType}
        />

        {/* Component 3 */}
        <POOrderSummary
          orderedAmt={orderedAmt}
          pts={pts}
          lineStatus={lineStatus}
          selectedOrder={selectedOrder}
          freshDeskTicketId={freshDeskTicketId}
          onInfoModalOpenPress={onInfoModalOpenPress}
          onOpenDiscountModal={onOpenDiscountModal}
          showAddDiscount={isEmpty(lineDiscount)}
          isMapped={isMapped}
          loggedInUserType={loggedInUserType}
        />

        <AddOrderDiscountModal
          ref={orderDiscountModalRef}
          onApply={onApplyDiscount}
          data={selectedLine}
          orderDiscountType={OrderDiscountLevel.ITEM}
          orderSummary={orderSummary}
        />
      </View>
    </View>
  );
};
