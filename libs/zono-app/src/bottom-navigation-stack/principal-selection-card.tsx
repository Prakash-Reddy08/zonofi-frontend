import {
  Principal,
  dispatch,
  updatePrincipalDetailsModalOpen,
  useGetCustomerInvoicesMutation,
  useOrderSchemeSummaryMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import {
  Image,
  Linking,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { Avatar, Text } from '../common';
import { ACTUAL_WIDTH } from '../constants';
import { getFormattedName } from '../helpers';
import { colors, fonts, globalStyles } from '../styles';
import { getCalculatedAmount } from '@zonofi/common';
import { Strings } from '../locales';

const IMAGE_DIMENTION = 60;
interface Props {
  item: Principal;
  onSelectPrincipal?: (principal: Principal) => void;
  toggleBottomSheetModal?: () => void;
  setSelectedPrincipal?: (principal: Principal | any) => void;
  updateSelectedTeamMember?: (teamMember: {
    name: string;
    mobile: string;
    profilePic: string;
  }) => void;
}

const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

export const PrincipalSelectionCard: React.FC<Props> = ({
  item,
  onSelectPrincipal,
  toggleBottomSheetModal,
  setSelectedPrincipal,
  updateSelectedTeamMember,
}) => {
  const [fetchLedgerDetails, ledgerDetailsResponse] =
    useGetCustomerInvoicesMutation();
  const [fetchOrderSchemeSummary, orderSchemeSummaryResponse] =
    useOrderSchemeSummaryMutation();

  const ledgerOutStandingBalance = React.useMemo(
    () => ledgerDetailsResponse.data?.customers?.[0]?.outStandingBalance ?? 0,
    [ledgerDetailsResponse],
  );

  const customerCode = React.useMemo(
    () => ledgerDetailsResponse.data?.customers?.[0]?.customerCode ?? '-',
    [ledgerDetailsResponse],
  );

  const ledgerInfo = React.useMemo(
    () => [
      {
        text: Strings.ORDER_PLACED,
        value: orderSchemeSummaryResponse.data?.totalOrders ?? 0,
        valueColor: colors['lightTheme'].textPrimary,
      },
      {
        text:
          ledgerOutStandingBalance < 0
            ? Strings.OUTSTANDING
            : Strings.TO_RECEIVE,
        value: getCalculatedAmount(String(Math.abs(ledgerOutStandingBalance))),
        valueColor:
          ledgerOutStandingBalance < 0
            ? colors['lightTheme'].danger
            : colors['lightTheme'].limeGreen,
      },
      {
        text: Strings.CREDIT_LIMIT,
        value: getCalculatedAmount(
          String(ledgerDetailsResponse.data?.customers?.[0]?.creditLimit ?? 0),
        ),
        valueColor: colors['lightTheme'].limeGreen,
      },
    ],
    [
      ledgerOutStandingBalance,
      orderSchemeSummaryResponse,
      ledgerDetailsResponse,
    ],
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
  }, []);

  return (
    <TouchableOpacity
      onPress={() => onSelectPrincipal?.(item)}
      style={[
        globalStyles.borderRd16,
        globalStyles.pH12,
        globalStyles.pB16,
        globalStyles.mH16,
        globalStyles.mB10,
        {
          borderColor: colors['lightTheme'].background,
          borderWidth: 1,
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View
        style={[
          globalStyles.pH6,
          globalStyles.pV8,
          globalStyles.mT4,
          globalStyles.flexRowAlCenterJcSpaceBetn,
        ]}
      >
        <View style={[globalStyles.gap4, { width: ACTUAL_WIDTH * 0.6 }]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {getFormattedName(item?.spaceName)}
          </Text>
          {customerCode && (
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.pT2,
                  { color: colors['lightTheme'].textSecondaryGRey },
                ]}
              >
                {' '}
                {Strings.ID}{' '}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.lineHeight14,
                  globalStyles.pT2,
                  {
                    color: colors['lightTheme'].textSecondary,
                    letterSpacing: -0.12,
                  },
                ]}
              >
                {customerCode}
              </Text>
            </View>
          )}
        </View>
        <View style={{ width: IMAGE_DIMENTION, height: IMAGE_DIMENTION }}>
          {item?.profilePic && (
            <Image
              source={{ uri: item?.profilePic }}
              style={{
                width: IMAGE_DIMENTION,
                height: IMAGE_DIMENTION,
                resizeMode: 'contain',
              }}
            />
          )}
        </View>
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mH4,
          { backgroundColor: colors['lightTheme'].background },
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
                globalStyles.ttHovesDemiBold18,
                globalStyles.lineHeight22,
                { color: item.valueColor },
              ]}
            >
              {item.value}
            </Text>
            <Text
              style={[
                fonts.ttHovesMedium,
                globalStyles.ttHovesMedium14,
                globalStyles.lineHeight14,
                {
                  color: colors['lightTheme'].textSecondary,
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
          { backgroundColor: colors['lightTheme'].background },
        ]}
      />
      <View
        style={[
          globalStyles.pT16,
          item?.teamMember
            ? globalStyles.flexRowAlCenterJcSpaceBetn
            : globalStyles.flexRowAlCenterJcFlexEnd,
          globalStyles.pH6,
        ]}
      >
        {item?.teamMember && (
          <View
            style={[
              globalStyles.flexRow,
              globalStyles.gap12,
              globalStyles.flex70Percent,
            ]}
          >
            <Avatar
              title={item?.teamMember?.name}
              profileUrl={item?.teamMember?.profilePic}
              styles={[{ marginHorizontal: 0 }]}
            />
            <View style={[globalStyles.gap2]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.lineHeight18,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                {getFormattedName(item?.teamMember?.name || '')}
              </Text>
              <Pressable
                onPress={() => {
                  updateSelectedTeamMember(item.teamMember);
                  dispatch(updatePrincipalDetailsModalOpen(true));
                  setSelectedPrincipal?.(item);
                  toggleBottomSheetModal?.();
                }}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.lineHeight14,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                      letterSpacing: -0.12,
                    },
                  ]}
                >
                  {Strings.VIEW_DETS}
                </Text>
              </Pressable>
            </View>
          </View>
        )}
        <View style={[globalStyles.flexRow, globalStyles.gap12]}>
          {item?.teamMember?.mobile && (
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  `whatsapp://send?phone=${item?.teamMember?.mobile?.slice(
                    1,
                  )}&text=Hi`,
                )
              }
            >
              <SVGS.WhatsAppIcon width={30} height={30} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              globalStyles.pH18,
              globalStyles.pV8,
              globalStyles.borderRd16,
              { backgroundColor: colors['lightTheme'].black },
              globalStyles.flexColAlCenterJcCenter,
            ]}
            onPress={() => onSelectPrincipal?.(item)}
          >
            <Text
              style={[
                fonts.ttHovesDemiBold,
                globalStyles.ttHovesDemiBold14,
                {
                  color: colors['lightTheme'].white,
                },
              ]}
            >
              {Strings.ORDER}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
