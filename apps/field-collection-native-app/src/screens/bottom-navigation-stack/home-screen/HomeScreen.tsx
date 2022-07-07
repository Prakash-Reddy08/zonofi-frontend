import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CalendarCard, colors } from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { fontConfig } from '@zonofi/design-system';
import {
  FIELD_COLLECTION_ROUTES,
  PaymentMedium,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import {
  GeneralInfoGradientCard,
  SummaryCard,
} from '@zonofi/field-collection-home-stack';
import BottomSheet from '@gorhom/bottom-sheet';
import { Header } from '@zonofi/field-collection-home-stack';
import {
  AggregatedInvoiceDetailsResponse,
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerGroup,
  useLazyAggregatedInvoiceDetailsQuery,
  useLazyGetPaymentsByTeamMemberQuery,
  useLazyGetVisitsQuery,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import { RouteList } from '@zonofi/field-collection-collection-stack';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useDispatch } from 'react-redux';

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
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const snapPoints = React.useMemo(() => ['1%', '60%'], []);
  const dispatch = useDispatch();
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
    console.log(paymentsResponse?.data?.totalAmount, 'paymentsResponse')
    console.log(visitResponse?.data?.length, 'visits')
  },[paymentsResponse, visitResponse])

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

  React.useLayoutEffect(() => {
    navigation.setOptions({
      header: ({ navigation }) => (
        <Header
          user="Mahesh"
          navigation={navigation}
          onPress={() => {
            bottomSheetRef.current.expand();
          }}
        />
      ),
    });
  }, [navigation]);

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

  const checkUndefined = (data: AggregatedInvoiceDetailsResponse) => {
    if (!_.isUndefined(data)) {
      return true;
    } else {
      return false;
    }
  };

  const unselectRoute = () => {
    dispatch(
      selectCustomerGroup({
        customerGroupId: '',
        customerGroupName: '',
      })
    );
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
        {/* TODO 
           Need to change the AccordinData - wioll do once we get for checkins
           
        */}
        <SummaryCard list={AccordionListData} type="cash" amount={paymentsResponse?.data?.totalAmount} />
        <SummaryCard list={AccordionListData} type="check-in" shops={visitResponse?.data?.length} />
      </ScrollView>
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
        index={0}
      >
        <View style={styles.bottomSheetContainer}>
          <View style={styles.flexRowEnd}>
            <Text style={styles.text}>{Strings.ROUTES}</Text>
            <TouchableOpacity style={styles.unselect} onPress={unselectRoute}>
              <Text style={styles.changes}>{Strings.UNSELECT_ROUTE}</Text>
            </TouchableOpacity>
          </View>
          <RouteList
            isBottomSheet={true}
            onPress={() => {
              bottomSheetRef.current.close();
            }}
          />
        </View>
      </BottomSheet>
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
});
