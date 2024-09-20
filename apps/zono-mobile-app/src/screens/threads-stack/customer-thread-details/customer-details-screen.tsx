import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import { ThreadsStackNavProps } from '../../../navigation';
import {
  SVGS,
  Strings,
  colors,
  globalStyles,
  Text,
  LedgerInfoScroll,
  ZONOAPPROUTES,
  ThreadDetailSection,
  createCustomerMemberList,
  generateCustomerMemeberDetails,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  getCartSummary,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

export const CustomerDetailsScreen: React.FC<
  ThreadsStackNavProps<'CustomerDetailsScreen'>
> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;

  const channel = useAppSelector(getCurrentChannel);
  const [showAll, setShowAll] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const {
    id: channelId,
    sellerWorkspaceId: sId,
    isActive,
    type,
    ownerId,
    customerId,
    customerName,
    channelName,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
    channelRole,
  } = channel || {};

  const onBackPress = () => {};

  const onCartPress = () => {};

  const onCallPress = () => {};

  const FirmDetailsAction = [
    {
      leftIcon: <SVGS.FirmName />,
      descText: Strings.FIRM_DETAILS,
      onPress: () => {},
      showRightIcon: true,
    },
  ];

  const CustomerActionList = [
    {
      leftIcon: <SVGS.CustomerOrders />,
      descText: Strings.ORDERS,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerInvoice />,
      descText: Strings.INVOICES,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerPayments />,
      descText: Strings.PAYMENTS,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerLedger />,
      descText: Strings.LEDGER,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerCheckin />,
      descText: 'Check-in List',
      onPress: () => {},
      showRightIcon: true,
    },
  ];

  const MediaAction = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: () => {},
      showRightIcon: true,
    },
  ];

  const handlePress = () => {};

  const customerList = !isEmpty(customers)
    ? createCustomerMemberList(
        customers,
        'name',
        'name',
        'companyName',
        handlePress,
        'customer'
      )
    : [];

  const customerTeamList = !isEmpty(customers)
    ? customers.flatMap((customer) => {
        const teamWithCompanyName = customer?.team
          ? customer.team.map((teamMember) => ({
              ...teamMember,
              companyName: customer.companyName,
            }))
          : [];
        return createCustomerMemberList(
          teamWithCompanyName,
          'employeeName',
          'employeeName',
          'companyName',
          handlePress,
          'customer',
          'role'
        );
      })
    : [];

  const teamMemberList = !isEmpty(teamMembers)
    ? createCustomerMemberList(
        teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember'
      )
    : [];

  const companyTeamMembersList = !isEmpty(companyTeamMembers)
    ? createCustomerMemberList(
        companyTeamMembers,
        'employeeName',
        'employeeName',
        'companyName',
        handlePress,
        'teamMember'
      )
    : [];

  const onAddMembers = () => {};
  const onInviteMembers = () => {};

  const AllCustomerMemberList = generateCustomerMemeberDetails({
    channelRole: channelRole ?? '',
    onAddMembers,
    customerList,
    customerTeamList,
    teamMemberList,
    companyTeamMembersList,
    onInviteMembers,
  });

  const LockCustomerAction = [
    {
      leftIcon: <SVGS.CustomerLock />,
      descText: Strings.LOCK_USER,
      onPress: () => {},
      showRightIcon: false,
      showRightSwiper: true,
      isEnabled: isEnabled,
      onSwitchChange: () => {
        setIsEnabled(!isEnabled);
      },
    },
  ];

  return (
    <>
      <StatusBar backgroundColor={colors['lightTheme'].grayishblue} />
      <SafeAreaView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
        {/* HeaderComponent */}
        <View>
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pL10,
              globalStyles.pR16,
              globalStyles.pV16,
              {
                marginTop: insets.top,
                backgroundColor: colors['lightTheme'].grayishblue,
              },
            ]}
          >
            <TouchableOpacity activeOpacity={0.7} onPress={onBackPress}>
              <SVGS.BackIcon />
            </TouchableOpacity>

            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.pL24,
                { color: colors['lightTheme'].richBlack },
              ]}
            >
              {'Customer Profile'}
            </Text>

            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onCartPress}
                style={[globalStyles.mR12]}
              >
                <SVGS.DarkBlueCartIcon />
                {cartCount > 0 && (
                  <View
                    style={[
                      globalStyles.borderRd100,
                      globalStyles.alCentJcCenter,
                      globalStyles.posAbsolute,
                      globalStyles.posLeft15,
                      {
                        width: 16,
                        height: 16,
                        top: -4,
                        flexWrap: 'nowrap',
                      },
                      { backgroundColor: colors['lightTheme'].cherryRed },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.textAlignCenter,
                        globalStyles.ttHovesMedium10,
                        { color: colors['lightTheme'].white },
                      ]}
                    >
                      {cartCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onCallPress}
                style={[
                  globalStyles.WH32,
                  globalStyles.borderRd100,
                  globalStyles.alCentJcCenter,
                  { backgroundColor: colors['lightTheme'].grey75Opacity },
                ]}
              >
                <SVGS.PhoneBlack />
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={[
              globalStyles.pR16,
              globalStyles.pL16,
              globalStyles.pB16,
              globalStyles.borderRdBottom16,
              { backgroundColor: colors['lightTheme'].grayishblue },
            ]}
          >
            <View
              style={[
                globalStyles.p16,
                globalStyles.borderRd20,
                { backgroundColor: colors['lightTheme'].white, elevation: 3 },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {customerName}
              </Text>
            </View>
          </View>
        </View>

        {/* Body Component */}
        <ScrollView
          contentContainerStyle={[globalStyles.pB50]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[globalStyles.mT6]}>
            <LedgerInfoScroll />
            <View style={[globalStyles.pH16]}>
              <ThreadDetailSection items={FirmDetailsAction} />
              <ThreadDetailSection items={CustomerActionList} />
              <ThreadDetailSection items={MediaAction} />

              {!isEmpty(AllCustomerMemberList) && (
                <ThreadDetailSection
                  //@ts-ignore
                  items={AllCustomerMemberList}
                  showAll={showAll}
                  onShowAllToggle={() =>
                    setShowAll((prevShowAll) => !prevShowAll)
                  }
                  showRemainingText={Strings.MEMBERS}
                />
              )}

              <ThreadDetailSection items={LockCustomerAction} />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};
