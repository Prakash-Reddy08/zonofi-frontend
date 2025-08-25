import React, { Ref, useState } from 'react';
import { View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ChannelDetails,
  getAllSelectedItems,
  getCurrentChannel,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isIos } from '@zonofi/common';
import {
  BottomSheetModalWrapper,
  GradientButton,
  ScreenWrapper,
  Text,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { SearchableHeader } from '../../customer-stack';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { PaymentInvoiceView } from '../payment-request';
import { Strings } from '../../locales';

interface PendingInvoicesModalProps {
  onClose: () => void;
  handleContinuePress: () => void;
  customerId?: string;
}

export const PendingInvoicesModal = React.forwardRef(
  (props: PendingInvoicesModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose, customerId, handleContinuePress } = props;
    const channel = getCurrentChannel(store.getState()) as ChannelDetails;
    const { channelName } = channel || {};
    const allSelectedPendingInvoices = useAppSelector(getAllSelectedItems);

    const snapPoints = React.useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    const [showSearch, setShowSearch] = useState(false);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
        }}
        enablePanDownToClose={false}
        onBackdropPress={onClose}
        handleIndicatorStyle={{ width: 0 }}
        topInset={statusBarHeight}
        handleComponent={null}
      >
        <ScreenWrapper
          containerStyle={[
            globalStyles.justifyContentSpcbtwn,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <SearchableHeader
            headerText={Strings.SELECT_INVOICES}
            onCrossPress={onClose}
            subHeaderText={channelName}
            onSearchClick={() => setShowSearch(!showSearch)}
            placeholder={Strings.SEARCH_INVOICES}
            showSearch={showSearch}
            showCrossButton
          />
          <View
            style={[globalStyles.mT20, globalStyles.pH12, globalStyles.mB6]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].darkGrey },
              ]}
            >
              {Strings.SELECT_BELOW_INVOICES}
            </Text>
          </View>

          <PaymentInvoiceView
            screen="invoice"
            shimmerHeight={ACTUAL_HEIGHT * 0.2}
            shimmerWidth={ACTUAL_WIDTH * 0.9}
            filterPending
            customer_Id={customerId}
          />

          <View
            style={[
              globalStyles.posAbsolute,
              isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
              globalStyles.posLeft10,
              globalStyles.posRight10,
            ]}
          >
            <GradientButton
              onPress={handleContinuePress}
              text={Strings.CONTINUE}
              gradientColor={Object.values(
                colors['lightTheme'].secondaryGradient,
              )}
              disabled={isEmpty(allSelectedPendingInvoices)}
            />
          </View>
        </ScreenWrapper>
      </BottomSheetModalWrapper>
    );
  },
);
