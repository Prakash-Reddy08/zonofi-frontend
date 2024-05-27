import {
  Principal,
  dispatch,
  updatePrincipalDetailsModalOpen,
  useGetCustomerInvoicesMutation,
  useLazyGetDocumentsQuery,
  useOrderSchemeSummaryMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import {
  Image,
  Linking,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { Avatar } from '../common';
import { Strings } from '../constants';
import { getFormattedName } from '../helpers';
import { colors, fonts, globalStyles } from '../styles';
import { getCalculatedAmount } from '@zonofi/common';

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

  requireMidComp?: boolean;
  onViewDetailPress?: () => void;
  requireWhatsappComp?: boolean;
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
  requireMidComp = true,
  onViewDetailPress,
  requireWhatsappComp = true,
}) => {
  const [fetchLedgerDetails, ledgerDetailsResponse] =
    useGetCustomerInvoicesMutation();
  const [fetchOrderSchemeSummary, orderSchemeSummaryResponse] =
    useOrderSchemeSummaryMutation();

  const [getPrincipalProfile, principalProfileResponse] =
    useLazyGetDocumentsQuery();

  const ledgerClosingBalance = React.useMemo(
    () => ledgerDetailsResponse.data?.customers?.[0]?.closingBalance ?? 0,
    [ledgerDetailsResponse]
  );

  const ledgerInfo = React.useMemo(
    () => [
      {
        text: Strings.ORDER_PLACED,
        value: orderSchemeSummaryResponse.data?.totalOrders ?? 0,
        valueColor: '#172B4D',
      },
      {
        text:
          ledgerClosingBalance < 0 ? Strings.TO_RECEIVE : Strings.OUTSTANDING,
        value: getCalculatedAmount(String(Math.abs(ledgerClosingBalance))),
        valueColor: ledgerClosingBalance < 0 ? '#2ABB7F' : '#DE350B',
      },
      {
        text: Strings.CREDIT_LIMIT,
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

    getPrincipalProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: item?.principalWorkspaceId,
      workspaceId: item?.principalWorkspaceId,
      documentType: 'customer',
    });
  }, []);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd16,
        globalStyles.mH16,
        globalStyles.mB8,
        globalStyles.mT8,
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
          globalStyles.pV10,
          globalStyles.flexRowAlCenterJcSpaceBetn,
        ]}
      >
        <View style={[globalStyles.gap4]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {' '}
            {getFormattedName(item?.spaceName)}
          </Text>
          {item?.customerCode && (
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
                {item.customerCode}
              </Text>
            </View>
          )}
        </View>
        {principalProfileResponse?.data?.[0]?.url && (
          <Image
            source={{ uri: principalProfileResponse?.data?.[0]?.url }}
            style={{
              width: IMAGE_DIMENTION,
              height: IMAGE_DIMENTION,
              resizeMode: 'contain',
            }}
          />
        )}
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mH4,
          { backgroundColor: colors['lightTheme'].background },
        ]}
      />
      {requireMidComp && (
        <>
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
        </>
      )}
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
                  if (onViewDetailPress) {
                    onViewDetailPress();
                  } else {
                    updateSelectedTeamMember(item.teamMember);
                    dispatch(updatePrincipalDetailsModalOpen(true));
                    setSelectedPrincipal?.(item);
                    toggleBottomSheetModal?.();
                  }
                }}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    globalStyles.lineHeight14,
                    {
                      color: colors['lightTheme'].skyBlue,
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
          {requireWhatsappComp ? (
            <>
              {item?.teamMember?.mobile && (
                <TouchableOpacity
                  onPress={() =>
                    Linking.openURL(
                      `whatsapp://send?phone=${item?.teamMember?.mobile?.slice(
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
                    globalStyles.ttHovesDemiBold14,
                    {
                      color: colors['lightTheme'].white,
                    },
                  ]}
                >
                  {Strings.ORDER}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <View>
              {item?.selected ? (
                <View
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: colors['lightTheme'].checkGreen,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <SVGS.Verified />
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold14,
                      globalStyles.mL3,
                      {
                        color: colors['lightTheme'].checkGreen,
                      },
                    ]}
                  >
                    {'Connected'}
                  </Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    backgroundColor: colors['lightTheme'].black,
                    borderRadius: 16,
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold14,
                      {
                        color: colors['lightTheme'].white,
                      },
                    ]}
                  >
                    {Strings.CONNECT_NOW}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
