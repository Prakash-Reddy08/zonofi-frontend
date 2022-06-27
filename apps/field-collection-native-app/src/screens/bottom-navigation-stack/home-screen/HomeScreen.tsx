import React, { useRef } from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  CalendarCard,
  CalendarCarousel,
  colors,
  GradientBorderCard,
  IconInfoCard,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { fontConfig, ShimmerPlaceHolder } from '@zonofi/design-system';
import { Divider, List } from 'react-native-paper';
import {
  CalendarCarouselObject,
  PaymentMedium,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/helpers';
import Icon from 'react-native-easy-icon';
import Carousel from 'react-native-reanimated-carousel';
import moment from 'moment';
import Animated from 'react-native-reanimated';
import {
  GeneralInfoGradientCard,
  SummaryCard,
} from '@zonofi/field-collection-home-stack';
import { useLazyAggregatedInvoiceDetailsQuery } from '@zonofi/store';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeStack'>
> = () => {
  const API_MOCK_DATA = {
    seller_name: 'Maxima Electricals',
    outstanding_amount: '38,000',
    invoices: '140',
    customers: '60',
  };

  const [getInvoiceDetails, response] = useLazyAggregatedInvoiceDetailsQuery();
  const [loading, setLoading] = React.useState(true);

  setTimeout(() => {
    setLoading(false);
  }, 500);

  const AccordionListData = [
    {
      type: PaymentMedium.CASH,
      amount: '6,500',
    },
    {
      type: PaymentMedium.CHEQUE,
      amount: '5,900',
    },
  ];

  return (
    <LinearGradient
      colors={[
        colors.backgroundLinearGradient.firstcolor,
        colors.backgroundLinearGradient.secondcolor,
      ]}
      style={styles.container}
    >
      <ScrollView>
        <GeneralInfoGradientCard
          customers={response.data.customerCount}
          invoices={response.data.invoiceCount}
          outstandingAmount={response.data.total}
          isLoading={loading}
          sellerName={API_MOCK_DATA.seller_name}
        />
        <CalendarCard />
        <SummaryCard list={AccordionListData} type="cash" amount={12400} />
        <SummaryCard list={AccordionListData} type="check-in" shops={23} />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', paddingHorizontal: wp(3) },
  cardContainer: {
    flexDirection: 'column',
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderRadius: 10,
  },
  sellerName: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
    paddingBottom: hp(1.5),
  },
  divider: { backgroundColor: colors.slateGrey.color },
  middleContainer: {
    flexDirection: 'row',
    paddingVertical: hp(2),
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  flexColumn: { flexDirection: 'column' },
  outstandingAmount: {
    ...fontConfig.default.circularStdBold,
    fontSize: 40,
    color: colors.white.color,
  },
  totalOutStandingAmount: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  sideContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: wp(0.5),
  },
  viewAll: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 10,
    color: colors.white.color,
    paddingRight: wp(1),
  },
  infoContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  verticalDivider: {
    backgroundColor: colors.slateGrey.color,
    width: 0.4,
    height: hp(15),
  },
});
