import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { ScrollView, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CalendarCard, colors } from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/zono-money-design-system';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/zono-money-helpers';
import {
  GeneralInfoGradientCard,
  SummaryCard,
} from '@zonofi/field-collection-home-stack';
import {
  getSelectedCustomerGroup,
  getTeamMember,
  updateSelectedPendingInvoicesDate,
  useAggregatedInvoiceDetailsMutation,
  useGetPaymentsByTeamMemberMutation,
  useGetVisitsMutation,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import moment from 'moment';
import { useDispatch } from 'react-redux';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation }) => {
  const teamMember = useAppSelector(getTeamMember);
  const customerGroup = useAppSelector(getSelectedCustomerGroup);
  const [getInvoiceDetails, response] = useAggregatedInvoiceDetailsMutation();
  const [selectedDate, setSelectedDate] = React.useState(
    moment().format('YYYY-MM-DD')
  );
  const dispatch = useDispatch();
  const [fetchVisits, visitResponse] = useGetVisitsMutation();
  const [fetchPayments, paymentsResponse] =
    useGetPaymentsByTeamMemberMutation();
  const navigate = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOKSTACK, {
      screen: FIELD_COLLECTION_ROUTES.DAYBOOK_PENDING_INVOICES_REPORT_SCREEN,
      params: { selectedDate: selectedDate },
    });
  };
  React.useEffect(() => {
    if (selectedDate) {
      dispatch(updateSelectedPendingInvoicesDate(selectedDate));
    }
  }, []);

  React.useEffect(() => {
    if (teamMember?.teamInviteId) {
      fetchVisits({
        userId: teamMember.teamInviteId,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });

      fetchPayments({
        teamMemberId: teamMember?.teamInviteId,
        sellerWorkspaceId: teamMember?.senderWorkspace?.id,
        startDate: `${selectedDate} 00:00:00`,
        endDate: `${selectedDate} 23:59:59`,
      });
    }
  }, [teamMember, selectedDate]);

  React.useEffect(() => {
    if (teamMember?.teamInviteId) {
      getInvoiceDetails({
        teamMemberId: teamMember.teamInviteId,
        workspaceId: teamMember.senderWorkspace.id,
        customerGroupId: customerGroup
          ? customerGroup.customerGroupId
          : undefined,
      });
    }
  }, [teamMember, customerGroup]);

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
            response.data?.unpaidCustomerCount
              ? response.data?.unpaidCustomerCount
              : 0
          }
          invoices={
            response.data?.unpaidInvoiceCount
              ? response?.data?.unpaidInvoiceCount
              : 0
          }
          outstandingAmount={response.data ? response?.data?.unpaid : 0}
          isLoading={response.isLoading}
          sellerName={teamMember.senderWorkspace.spaceName}
          navigate={navigate}
        />
        <CalendarCard
          getCurrentDate={(date) => {
            setSelectedDate(date);
          }}
        />
        <SummaryCard
          list={paymentsResponse?.data?.payments?.map((x) => ({
            type: x.paymentMode,
            amount: x.amount,
          }))}
          type="cash"
          amount={
            paymentsResponse?.data ? paymentsResponse?.data?.totalAmount : 0
          }
          cardStyle={styles.firstSummaryCard}
          isLoading={paymentsResponse.isLoading}
        />
        <SummaryCard
          type="check-in"
          shops={visitResponse?.data ? visitResponse?.data?.length : 0}
          cardStyle={styles.secondSummaryCard}
          isLoading={visitResponse.isLoading}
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
