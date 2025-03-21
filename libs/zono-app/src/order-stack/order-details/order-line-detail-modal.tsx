import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { ComOrderDataLine } from '@zonofi/seller-rtk-store';
import { BottomSheetModalWrapper, Tag, Text } from '../../common';
import React, { Ref } from 'react';
import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../../bottom-navigation-stack';
import { Strings } from '../../constants';
import { getFormattedAmount } from '@zonofi/common';
import { SVGS } from '../../assets';
import { isEmpty, uniq } from 'lodash';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LineDiscountDetails } from './line-discount-details';

interface Props {
  orderLine: ComOrderDataLine;
}

export const OrderLineDetailModal = React.forwardRef(
  (props: Props, ref: Ref<BottomSheetModal>) => {
    const { orderLine } = props;
    const bottomInset = useSafeAreaInsets().bottom;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], [bottomInset]);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const onClose = () => {
      ref?.current.close();
    };

    const isDiscountApplied = Boolean(orderLine?.lineDiscount?.discount);
    const isPercentDiscount =
      orderLine?.lineDiscount?.discountType === 'percent';

    const discount = isDiscountApplied
      ? isPercentDiscount
        ? orderLine?.price *
          orderLine?.newQty *
          0.01 *
          Number(orderLine?.lineDiscount?.discount)
        : Number(orderLine?.lineDiscount?.discount) * 0.01
      : 0;
    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        bottomInset={bottomInset}
        onBackdropPress={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <ThreeVerticalSectionsCard
            containerStyles={[
              globalStyles.gap12,
              globalStyles.mH16,
              globalStyles.borderWidth1,
              { borderColor: colors['lightTheme'].cloudedPearl },
            ]}
            firstSection={
              <View style={[globalStyles.gap12]}>
                <View style={globalStyles.gap4}>
                  {!isEmpty(orderLine?.promotionNames) && (
                    <View
                      style={[
                        globalStyles.flexRow,
                        globalStyles.flexWrap,
                        globalStyles.gap4,
                      ]}
                    >
                      {uniq(orderLine.promotionNames)?.map((promotionName) => (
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
                    </View>
                  )}
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {orderLine?.title}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].textSecondary },
                    ]}
                  >
                    {Strings.PACK_SIZE} {orderLine?.packSize}
                  </Text>
                </View>
                <View style={globalStyles.flexRowAlStartJcSpaceBetn}>
                  <HeaderWithSub
                    containerStyle={globalStyles.flex1}
                    header={Strings.PTS}
                    sub={getFormattedAmount(orderLine?.price)}
                  />
                  <HeaderWithSub
                    containerStyle={globalStyles.flex1}
                    header={Strings.QUANTITY}
                    sub={orderLine?.quantity?.toString() || '0'}
                  />
                  <HeaderWithSub
                    containerStyle={globalStyles.flex1}
                    header={Strings.GROSS_AMOUNT}
                    sub={getFormattedAmount(
                      Number(orderLine?.total || 0) -
                        Number(orderLine?.lineTax || 0)
                    )}
                  />
                </View>
              </View>
            }
            secondSection={
              <View style={globalStyles.flexRowAlStartJcSpaceBetn}>
                <HeaderWithSub
                  containerStyle={globalStyles.flex1}
                  header={Strings.SCHEMES.slice(0, -1)}
                  subColor={colors['lightTheme'].limeGreen}
                  sub={`- ${getFormattedAmount(discount)}`}
                />
                <HeaderWithSub
                  containerStyle={globalStyles.flex1}
                  header={Strings.TAX}
                  subColor={colors['lightTheme'].danger}
                  sub={`+ ${getFormattedAmount(
                    Number(orderLine?.lineTax || '0')
                  )}`}
                />
                <HeaderWithSub
                  containerStyle={globalStyles.flex1}
                  header={Strings.TOTAL_AMNT.slice(0, -2)}
                  sub={getFormattedAmount(
                    orderLine?.discountedTotal || orderLine?.total || 0
                  )}
                />
              </View>
            }
            thirdSection={
              isDiscountApplied && (
                <LineDiscountDetails
                  discount={orderLine.lineDiscount!}
                  price={orderLine?.price}
                  qnty={orderLine?.newQty}
                  isEdit={false}
                />
              )
            }
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
