import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { ScrollView, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CalendarCard, colors } from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/design-system';
import { PaymentMedium, useAppSelector } from '@zonofi/helpers';
import {
  GeneralInfoGradientCard,
  SummaryCard,
} from '@zonofi/field-collection-home-stack';
import {
  FCUserInvoiceDetailsResponse,
  getTeamMember,
  useLazyAggregatedInvoiceDetailsQuery,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = () => {
  const teamMember = useAppSelector((state) => getTeamMember(state));
  const [getInvoiceDetails, response] = useLazyAggregatedInvoiceDetailsQuery();
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );

  React.useEffect(() => {
    if (teamMember.teamInviteId) {
      getInvoiceDetails({
        teamMemberId: teamMember.teamInviteId,
        endDate: selectedDate,
        startDate: selectedDate,
        workspaceId: teamMember.senderWorkspace.id,
      });
    }
  }, [teamMember, selectedDate]);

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

  const checkUndefined = (data: FCUserInvoiceDetailsResponse) => {
    if (!_.isUndefined(data)) {
      return true;
    } else {
      return false;
    }
  };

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
          customers={
            checkUndefined(response.data) ? response.data.customerCount : 0
          }
          invoices={
            checkUndefined(response.data) ? response.data.invoiceCount : 0
          }
          outstandingAmount={
            checkUndefined(response.data) ? response.data.total : 0
          }
          isLoading={response.isFetching}
          sellerName={teamMember.senderWorkspace.spaceName}
        />
        <CalendarCard
          getCurrentDate={(date) => {
            setSelectedDate(date);
          }}
        />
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
