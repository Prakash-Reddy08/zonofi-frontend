import React, { Ref, forwardRef, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  Divider,
  Text,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { ACTUAL_WIDTH } from '../../constants';
import { PaymentModeType } from '../../types';
import { FlatList } from 'react-native';
import { PaymentModeItemCard } from './payment-mode-item-card';

interface PaymentModeModalProps {
  onClose: () => void;
}

interface PaymentModeItem {
  key: number;
  label: string;
  value: PaymentModeType;
}

export const PaymentModeModal = forwardRef(
  (props: PaymentModeModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = useMemo(() => ['100%'], []);

    const paymentModeData: PaymentModeItem[] = [
      { key: 0, label: 'Cash', value: PaymentModeType.CASH },
      { key: 1, label: 'Cheque', value: PaymentModeType.CHQ },
      { key: 2, label: 'UPI', value: PaymentModeType.UPI },
      { key: 3, label: 'Demand Draft', value: PaymentModeType.DD },
      { key: 4, label: 'Bank Transfer', value: PaymentModeType.BNTR },
      { key: 5, label: 'Net Banking', value: PaymentModeType.NET_BANKING },
      { key: 6, label: 'Credit Card', value: PaymentModeType.CREDIT_CARD },
      { key: 7, label: 'Credit Note', value: PaymentModeType.CREDIT_NOTE },
      { key: 8, label: 'Wallet', value: PaymentModeType.WALLET },
      { key: 9, label: 'Online', value: PaymentModeType.ONLINE },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
          borderRadius: 0,
        }}
        onBackdropPress={onClose}
        handleIndicatorStyle={{ width: 0 }}
        enablePanDownToClose={false}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View>
            <View
              style={[
                globalStyles.pH16,
                globalStyles.pV12,
                globalStyles.flexRowAlCenter,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onClose}
                hitSlop={globalStyles.hitSlopStyle}
              >
                <SVGS.CrossBlack />
              </TouchableOpacity>
              <AnimatedSearchBar
                placeholder={'Search mode of payment'}
                hideCancel
                showSearchIcon
                iconColor={colors['lightTheme'].secondaryBlack}
                placeholderTextColor={colors['lightTheme'].black}
                placeHolderStyle={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.height40,
                  globalStyles.pV0,
                ]}
                ICON_SIZE={16}
                autoFocus={false}
                searchParentViewStyle={{
                  backgroundColor: colors['lightTheme'].white,
                }}
                maxWidth={ACTUAL_WIDTH * 0.83}
              />
            </View>
            <Divider
              style={[
                {
                  width: ACTUAL_WIDTH,
                  backgroundColor: colors['lightTheme'].mistGray,
                },
              ]}
            />

            <View style={[globalStyles.p16]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mB16,
                  { color: colors['lightTheme'].jetBlack },
                ]}
              >
                {'Modes of Payment'}
              </Text>
              <View
                style={[
                  globalStyles.pH16,
                  globalStyles.pV6,
                  globalStyles.borderRd12,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                <FlatList
                  data={paymentModeData}
                  keyExtractor={(item) => `list_${item?.key}`}
                  renderItem={({ item, index }) => (
                    <PaymentModeItemCard
                      item={item}
                      isLast={index === paymentModeData?.length - 1}
                    />
                  )}
                />
              </View>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
