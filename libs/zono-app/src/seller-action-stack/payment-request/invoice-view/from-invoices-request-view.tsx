import React from 'react';
import { View } from 'react-native';
import moment from 'moment';
import { PaymentInvoiceView } from './payment-invoice-view';
import {
  getAllSelectedItems,
  useAppSelector,
  Invoice,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { AnimatedSearchBar, GradientButton, Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';
import { isIos } from '@zonofi/common';

interface FromInvoicesRequestViewProps {
  handleContinuePress: (items: Invoice[]) => void;
}

export const FromInvoicesRequestView: React.FC<FromInvoicesRequestViewProps> = (
  props
) => {
  const { handleContinuePress } = props;

  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  return (
    <View style={[globalStyles.flex1]}>
      <View style={{ backgroundColor: colors['lightTheme'].white }}>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH}
          hideCancel
          showSearchIcon
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.height40,
            globalStyles.pL10,
            { color: colors['lightTheme'].textSecondaryGRey },
          ]}
          hideVerticalSpace
          needBottomSpace
        />
      </View>

      <View style={[globalStyles.pH12, globalStyles.pT24, globalStyles.mB8]}>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {Strings.SELECT_BELOW_PENDING_INVOICES}
        </Text>
      </View>
      <PaymentInvoiceView
        dateRange={dateRange}
        screen={'payment'}
        filterPending
      />
      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={() => handleContinuePress(allSelectedItems)}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(allSelectedItems)}
        />
      </View>
    </View>
  );
};
