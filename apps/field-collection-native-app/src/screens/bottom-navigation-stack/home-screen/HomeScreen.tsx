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
  AggregatedInvoiceDetailsResponse,
  getSelectedCustomerGroup,
  getTeamMember,
  useLazyAggregatedInvoiceDetailsQuery,
  useLazyGetPaymentsByTeamMemberQuery,
  useLazyGetVisitsQuery,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation }) => {
  const teamMember = useAppSelector((state) => getTeamMember(state));
  const customerGroup = useAppSelector((state) =>
    getSelectedCustomerGroup(state)
  );
  const [getInvoiceDetails, response] = useLazyAggregatedInvoiceDetailsQuery();
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );
  const [fetchVisits, visitResponse] = useLazyGetVisitsQuery();
  const [fetchPayments, paymentsResponse] =
    useLazyGetPaymentsByTeamMemberQuery();

  React.useEffect(() => {
    if (teamMember.teamInviteId) {
      fetchVisits({
        userId: teamMember.teamInviteId,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });

      fetchPayments({
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });
    }
  }, [teamMember, selectedDate]);

  React.useEffect(() => {
    if (teamMember.teamInviteId) {
      getInvoiceDetails({
        teamMemberId: teamMember.teamInviteId,
        workspaceId: teamMember.senderWorkspace.id,
        customerGroupId: customerGroup
          ? customerGroup.customerGroupId
          : undefined,
      });
    }
  }, [teamMember, customerGroup]);

  const AccordionListData = [
    {
      type: PaymentMedium.CASH,
      amount: 6500,
    },
    {
      type: PaymentMedium.CHEQUE,
      amount: 5900,
    },
  ];

  const checkUndefined = (data: AggregatedInvoiceDetailsResponse) => {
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <GeneralInfoGradientCard
          customers={
            checkUndefined(response.data) ? response.data.customerCount : 0
          }
          invoices={
            checkUndefined(response.data) ? response.data.invoiceCount : 0
          }
          outstandingAmount={
            checkUndefined(response.data) ? response.data.unpaid : 0
          }
          isLoading={response.isFetching}
          sellerName={teamMember.senderWorkspace.spaceName}
        />
        <CalendarCard
          getCurrentDate={(date) => {
            setSelectedDate(date);
          }}
        />
        <SummaryCard
          list={AccordionListData}
          type="cash"
          amount={paymentsResponse?.data?.totalAmount}
          cardStyle={styles.firstSummaryCard}
          isLoading={visitResponse.isFetching}
        />
        <SummaryCard
          list={AccordionListData}
          type="check-in"
          shops={visitResponse?.data?.length}
          cardStyle={styles.secondSummaryCard}
          isLoading={visitResponse.isFetching}
        />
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
  bottomSheetContainer: {
    backgroundColor: colors.darkTintedGrey.color,
    flex: 1,
    paddingHorizontal: wp(5),
  },
  handleIndicator: { backgroundColor: colors.white.color },
  bottomSheetBackground: {
    backgroundColor: colors.darkTintedGrey.color,
    borderRadius: 0,
  },
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
  changes: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.mediumAquamarine.color,
  },
  unselect: { marginBottom: hp(0.4), marginLeft: wp(1) },
  flexRowEnd: { flexDirection: 'row', alignItems: 'flex-end' },
  firstSummaryCard: { marginTop: hp(1.5), marginBottom: 0 },
  secondSummaryCard: { marginTop: hp(1.5), marginBottom: hp(2) },
});
