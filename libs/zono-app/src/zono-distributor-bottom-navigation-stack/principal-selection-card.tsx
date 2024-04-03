import {
  Image,
  Linking,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { colors, fonts, globalStyles } from '../styles';
import { Colors, Divider } from 'react-native-paper';
import {
  getCalculatedAmount,
  getFormattedAmount,
  getFormattedName,
} from '../helpers';
import { Avatar } from '../common';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import {
  Principal,
  TeamMember,
  UserType,
  dispatch,
  getUserData,
  store,
  updatePrincipalDetailsModalOpen,
  useGetCustomerInvoicesMutation,
  useLazyFilterTeamMembersListQuery,
  useOrderSchemeSummaryMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import suruchi from '../../../../apps/zono-mobile-app/src/assets/pngs/SuruchiBg.png';
import waghmare from '../../../../apps/zono-mobile-app/src/assets/pngs/waghmareBg.png';

interface Props {
  isFirstItem: boolean;
  isLastItem: boolean;
  item: Principal;
  onSelectPrincipal: (principal: Principal) => void;
  toggleBottomSheetModal?: () => void;
  setSelectedPrincipal?: (principal: Principal | any) => void;
  updateSelectedTeamMember: (teamMember: TeamMember) => void;
}

const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

export const PrincipalSelectionCard: React.FC<Props> = ({
  isFirstItem,
  isLastItem,
  item,
  onSelectPrincipal,
  toggleBottomSheetModal,
  setSelectedPrincipal,
  updateSelectedTeamMember,
}) => {
  const [teamMember, setTeamMember] = React.useState<TeamMember>();
  const [fetchLedgerDetails, ledgerDetailsResponse] =
    useGetCustomerInvoicesMutation();
  const [fetchOrderSchemeSummary, orderSchemeSummaryResponse] =
    useOrderSchemeSummaryMutation();
  const userData = getUserData(store.getState());
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyFilterTeamMembersListQuery();

  const ledgerClosingBalance = React.useMemo(
    () => ledgerDetailsResponse.data?.customers?.[0]?.closingBalance ?? 0,
    [ledgerDetailsResponse]
  );

  const ledgerInfo = React.useMemo(
    () => [
      {
        text: 'Order Placed',
        value: orderSchemeSummaryResponse.data?.totalOrders ?? 0,
        valueColor: '#172B4D',
      },
      {
        text: ledgerClosingBalance < 0 ? 'To Receive' : 'Outstanding',
        value: getCalculatedAmount(String(Math.abs(ledgerClosingBalance))),
        valueColor: ledgerClosingBalance < 0 ? '#2ABB7F' : '#DE350B',
      },
      {
        text: 'Credit Limit',
        value: getCalculatedAmount(
          String(ledgerDetailsResponse.data?.customers?.[0]?.creditLimit ?? 0)
        ),
        valueColor: '#2ABB7F',
      },
    ],
    [ledgerClosingBalance, orderSchemeSummaryResponse, ledgerDetailsResponse]
  );

  React.useEffect(() => {
    fetchLedgerDetails({
      sellerWorkspaceId: item?.principalWorkspaceId,
      inviteId: item?.inviteId,
      startDate: moment(defaultDateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(defaultDateRange.endDate).format('YYYY-MM-DD'),
      includeOpeningBalance: true,
      includeCredit: true,
    });

    fetchOrderSchemeSummary({
      workspaceId: item?.principalWorkspaceId,
      customerId: item?.inviteId,
      body: {
        sellerWorkspaceId: item?.principalWorkspaceId,
        customerWorkspaceId: item?.clientWorkspaceId,
      },
    });

    fetchTeamMembers({
      workspaceId: item?.principalWorkspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  }, []);

  React.useEffect(() => {
    if (teamMemberResponse.isSuccess) {
      const foundTeamMember = teamMemberResponse.data?.find(
        (teamMember) => teamMember.userType === UserType.SALES
      );
      console.log('teamMember => ', teamMember);
      if (foundTeamMember) {
        setTeamMember(foundTeamMember);
      }
    }
  }, [teamMemberResponse]);

  return (
    <View
      style={[
        globalStyles.pV3,
        globalStyles.pH16,
        globalStyles.borderRd16,
        globalStyles.mH16,
        globalStyles.mB8,
        globalStyles.mT8,
        isFirstItem && globalStyles.mT16,
        isLastItem && globalStyles.mB16,
        {
          borderColor: '#F1F2F4',
          borderWidth: 1,
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View
        style={[
          globalStyles.pH6,
          globalStyles.pV2,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          //   globalStyles.borderSolidBottomWidth1,
          //   { borderColor: '#F1F2F4' },
        ]}
      >
        <View>
          <Text
            style={[fonts.ttHovesDemiBold, { fontSize: 16, color: '#091E42' }]}
          >
            {' '}
            {getFormattedName(item?.spaceName)}
          </Text>
          {item?.customerCode && (
            <View style={[globalStyles.flexRow]}>
              <Text
                style={[
                  fonts.ttHovesMedium,
                  { fontSize: 12, color: '#B3B9C4', paddingTop: 2 },
                ]}
              >
                {' '}
                ID:{' '}
              </Text>
              <Text
                style={[
                  fonts.ttHovesMedium,
                  {
                    fontSize: 12,
                    color: '#758195',
                    lineHeight: 14,
                    letterSpacing: -0.12,
                    paddingTop: 2,
                  },
                ]}
              >
                {item.customerCode}
              </Text>
            </View>
          )}
        </View>
        {item?.profilePic && (
          <Image
            source={{ uri: item.profilePic }}
            style={{
              width: 60,
              height: 60,
              resizeMode: 'contain',
            }}
          />
        )}
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mH4,
          { backgroundColor: '#F1F2F4' },
        ]}
      />
      <View
        style={[
          globalStyles.pV16,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH6,
        ]}
      >
        {ledgerInfo.map((item, index) => (
          <View key={index} style={globalStyles.gap2}>
            <Text
              style={[
                fonts.ttHovesDemiBold,
                { fontSize: 18, color: item.valueColor, lineHeight: 22 },
              ]}
            >
              {item.value}
            </Text>
            <Text
              style={[
                fonts.ttHovesMedium,
                {
                  fontSize: 14,
                  lineHeight: 14,
                  color: '#758195',
                  letterSpacing: -0.14,
                },
              ]}
            >
              {item.text}
            </Text>
          </View>
        ))}
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mH4,
          { backgroundColor: '#F1F2F4' },
        ]}
      />
      <View
        style={[
          globalStyles.pV16,
          teamMember
            ? globalStyles.flexRowAlCenterJcSpaceBetn
            : globalStyles.flexRowAlCenterJcFlexEnd,
          globalStyles.pH6,
        ]}
      >
        {teamMember && (
          <View style={[globalStyles.flexRow, globalStyles.gap12]}>
            <Avatar
              title={teamMember?.firstName}
              profileUrl={teamMember?.profilePic}
              styles={[{ marginHorizontal: 0 }]}
            />
            <View style={[globalStyles.gap2]}>
              <Text
                style={[
                  fonts.ttHovesMedium,
                  { fontSize: 16, color: '#2C3E5D', lineHeight: 18 },
                ]}
              >
                {getFormattedName(teamMember?.firstName || '')}
              </Text>
              <Pressable
                onPress={() => {
                  updateSelectedTeamMember(teamMember);
                  dispatch(updatePrincipalDetailsModalOpen(true));
                  setSelectedPrincipal?.(item);
                  toggleBottomSheetModal?.();
                }}
              >
                <Text
                  style={[
                    fonts.ttHovesMedium,
                    {
                      fontSize: 14,
                      color: '#33A7E8',
                      lineHeight: 14,
                      letterSpacing: -0.12,
                    },
                  ]}
                >
                  View Details
                </Text>
              </Pressable>
            </View>
          </View>
        )}
        <View style={[globalStyles.flexRow, globalStyles.gap12]}>
          {teamMember?.mobile && (
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  `whatsapp://send?phone=${teamMember?.mobile?.slice(
                    1
                  )}&text=Hi`
                )
              }
            >
              <SVGS.WhatsAppIcon />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              globalStyles.pH16,
              globalStyles.pV8,
              globalStyles.borderRd16,
              { backgroundColor: colors['lightTheme'].black },
              globalStyles.flexColAlCenterJcCenter,
            ]}
            onPress={() => onSelectPrincipal(item)}
          >
            <Text
              style={[
                fonts.ttHovesDemiBold,
                {
                  fontSize: 14,
                  //   lineHeight: 20,
                  color: colors['lightTheme'].white,
                },
              ]}
            >
              {Strings.ORDER}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
