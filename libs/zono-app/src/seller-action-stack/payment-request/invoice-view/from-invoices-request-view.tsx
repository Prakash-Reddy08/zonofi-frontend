import React, { useEffect } from 'react';
import { View } from 'react-native';
import moment from 'moment';
import { PaymentInvoiceView } from '../payment-invoice-view';
import {
  dispatch,
  getAllSelectedItems,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { AnimatedSearchBar, GradientButton, Text } from '../../../common';
import { useNavigation } from '@react-navigation/native';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';

interface FromInvoicesRequestViewProps {}

export const FromInvoicesRequestView: React.FC<
  FromInvoicesRequestViewProps
> = () => {
  const navigation = useNavigation();
  useEffect(() => {
    dispatch(updateAllSelectedItem({}));
  }, []);

  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const handleContinuePress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.PAYMENT_FROM_INVOICES_SCREEN, {
      data: allSelectedItems,
    });
  };

  return (
    <View style={[globalStyles.flex1]}>
      <View style={{ backgroundColor: colors['lightTheme'].white }}>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH}
          hideCancel
          showSearchIcon
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.ttHovesMedium16,
            globalStyles.pL10,
            { color: colors['lightTheme'].textSecondaryGRey },
          ]}
        />
      </View>

      <View style={[globalStyles.pH12, globalStyles.pT24, globalStyles.mB8]}>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            {
              color: colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {Strings.SELECT_BELOW_PENDING_INVOICES}
        </Text>
      </View>
      <PaymentInvoiceView dateRange={dateRange} screen={'payment'} />
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={handleContinuePress}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(allSelectedItems)}
        />
      </View>
    </View>
  );
};
