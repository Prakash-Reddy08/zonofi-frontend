import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { ComOrderData } from '@zonofi/seller-rtk-store';
import React, { Ref } from 'react';
import { BottomSheetModalWrapper, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { OrderLedgerDetails } from '../order-ledger-details';
import { View } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { ACTUAL_WIDTH } from '../../constants';
import { camelCase, startCase } from 'lodash';
import { Strings } from '../../locales';

interface Props {
  data: ComOrderData;
}

export const OrderSummaryModal = React.forwardRef(
  (props: Props, ref: Ref<BottomSheetModal>) => {
    const { data } = props;
    const onClose = () => {
      ref?.current.close();
    };
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            // globalStyles.p16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.flex1,
              globalStyles.pH20,
            ]}
          >
            <TouchableOpacity onPress={onClose}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.posAbsolute,
                globalStyles.ttHovesDemiBold18,
                globalStyles.textAlignCenter,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  left: ACTUAL_WIDTH / 2 - 65,
                },
              ]}
            >
              {startCase(camelCase(Strings.ORDER_SUMMARY))}
            </Text>
            <View />
          </View>
          <View
            style={[
              globalStyles.p16,
              globalStyles.m16,
              globalStyles.borderRd12,
              globalStyles.borderWidth1,
              { borderColor: colors['lightTheme'].cloudedPearl },
            ]}
          >
            <OrderLedgerDetails
              legderData={{
                totalOrderValue: Number(data?.total),
                schemeSavings: Number(data?.discount),
                grossOrderValue: Number(data?.total) - Number(data?.discount),
                netOrderValue: Number(data?.totalWithTax),
                tax: Number(data?.tax),
              }}
              isShowOrderSummaryText={false}
              isShowDivider={false}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
